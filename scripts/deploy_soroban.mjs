import { Keypair, rpc, Networks, TransactionBuilder, Operation, xdr, Address } from '@stellar/stellar-sdk';
import fs from 'fs';
import path from 'path';

const SOROBAN_RPC_URL = 'https://soroban-testnet.stellar.org';
const NETWORK_PASSPHRASE = Networks.TESTNET;
const WASM_PATH = path.resolve('contracts/tontine_pool/target/wasm32-unknown-unknown/release/kweze_tontine_pool.wasm');

async function main() {
  console.log('🚀 Starting Kweze Soroban Deployment to Stellar Testnet...');

  // 1. Generate Deployer Keypair
  const deployer = Keypair.random();
  console.log(`🔑 Generated Deployer Account: ${deployer.publicKey()}`);

  // 2. Fund with Friendbot
  console.log('💧 Requesting 10,000 testnet XLM from Friendbot...');
  const friendbotRes = await fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(deployer.publicKey())}`);
  if (!friendbotRes.ok) {
    throw new Error(`Friendbot failed with status ${friendbotRes.status}`);
  }
  console.log('✅ Deployer Account funded on Stellar Testnet!');

  // 3. Connect to Soroban RPC server
  const server = new rpc.Server(SOROBAN_RPC_URL);
  const account = await server.getAccount(deployer.publicKey());
  console.log(`📦 Deployer Sequence Number: ${account.sequenceNumber()}`);

  // 4. Verify WASM binary
  if (!fs.existsSync(WASM_PATH)) {
    throw new Error(`WASM binary not found at ${WASM_PATH}. Run cargo build first.`);
  }
  const wasmBytecode = fs.readFileSync(WASM_PATH);
  console.log(`📄 Read Soroban WASM binary: ${wasmBytecode.length} bytes`);

  // Compute WASM SHA-256 hash
  const crypto = await import('crypto');
  const wasmHash = crypto.createHash('sha256').update(wasmBytecode).digest('hex');
  console.log(`🔒 WASM Hash: ${wasmHash}`);

  // 5. Build Upload WASM Transaction
  console.log('⚡ Uploading WASM contract code to Stellar Testnet...');
  const uploadOp = Operation.uploadContractWasm({ wasm: wasmBytecode });

  let tx = new TransactionBuilder(account, {
    fee: '100000',
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(uploadOp)
    .setTimeout(60)
    .build();

  // Simulate transaction to get footprint and resource fee
  const simRes = await server.simulateTransaction(tx);
  if (rpc.Api.isSimulationError(simRes)) {
    throw new Error(`Upload simulation failed: ${simRes.error}`);
  }
  console.log(`📊 Simulation successful! Resource fee: ${simRes.minResourceFee} stroops`);

  // Assemble and sign transaction with simulation results
  tx = rpc.assembleTransaction(tx, simRes).build();
  tx.sign(deployer);

  // Send transaction to network
  const sendRes = await server.sendTransaction(tx);
  if (sendRes.status === 'ERROR') {
    throw new Error(`Send transaction failed: ${JSON.stringify(sendRes)}`);
  }
  console.log(`📨 Upload Tx Submitted! Hash: ${sendRes.hash}`);

  // Poll for completion
  let getTxRes = await server.getTransaction(sendRes.hash);
  let attempts = 0;
  while (getTxRes.status === 'NOT_FOUND' && attempts < 15) {
    attempts++;
    await new Promise((r) => setTimeout(r, 2000));
    getTxRes = await server.getTransaction(sendRes.hash);
  }

  if (getTxRes.status !== 'SUCCESS') {
    throw new Error(`Upload transaction failed with status: ${getTxRes.status}`);
  }
  console.log('✅ WASM Contract Code successfully installed on Stellar Testnet!');

  // 6. Create Contract Instance
  console.log('🏗️ Instantiating Kweze Tontine Pool Contract on-chain...');
  const updatedAccount = await server.getAccount(deployer.publicKey());
  const createOp = Operation.createCustomContract({
    address: Address.fromString(deployer.publicKey()),
    wasmHash: Buffer.from(wasmHash, 'hex'),
  });

  let createTx = new TransactionBuilder(updatedAccount, {
    fee: '100000',
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(createOp)
    .setTimeout(60)
    .build();

  const createSim = await server.simulateTransaction(createTx);
  if (rpc.Api.isSimulationError(createSim)) {
    throw new Error(`Create contract simulation failed: ${createSim.error}`);
  }

  createTx = rpc.assembleTransaction(createTx, createSim).build();
  createTx.sign(deployer);

  const createSend = await server.sendTransaction(createTx);
  console.log(`📨 Create Contract Tx Submitted! Hash: ${createSend.hash}`);

  let createGet = await server.getTransaction(createSend.hash);
  attempts = 0;
  while (createGet.status === 'NOT_FOUND' && attempts < 15) {
    attempts++;
    await new Promise((r) => setTimeout(r, 2000));
    createGet = await server.getTransaction(createSend.hash);
  }

  if (createGet.status !== 'SUCCESS') {
    throw new Error(`Create contract transaction failed with status: ${createGet.status}`);
  }

  // Extract Contract ID from result
  const contractId = Address.fromScAddress(
    createGet.returnValue.address()
  ).toString();

  console.log('\n🎉 SUCCESS! KWEZE TONTINE POOL CONTRACT DEPLOYED TO STELLAR TESTNET!');
  console.log(`⭐ Contract ID: ${contractId}`);
  console.log(`🔗 Transaction Hash: ${createSend.hash}`);
  console.log(`🌐 Stellar Explorer: https://stellar.expert/explorer/testnet/contract/${contractId}`);

  // Write deployment record
  const deploymentInfo = {
    network: 'testnet',
    contractId,
    wasmHash,
    deployerPublicKey: deployer.publicKey(),
    uploadTxHash: sendRes.hash,
    createTxHash: createSend.hash,
    deployedAt: new Date().toISOString(),
    explorerUrl: `https://stellar.expert/explorer/testnet/contract/${contractId}`,
  };

  fs.writeFileSync('contracts/deployment.json', JSON.stringify(deploymentInfo, null, 2));
  console.log('📝 Saved deployment details to contracts/deployment.json');
}

main().catch((err) => {
  console.error('❌ Deployment error:', err);
  process.exit(1);
});
