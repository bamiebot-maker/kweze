import {
  Keypair,
  rpc,
  Networks,
  TransactionBuilder,
  Contract,
  Address,
  nativeToScVal,
  xdr,
} from '@stellar/stellar-sdk';
import fs from 'fs';

const SOROBAN_RPC_URL = 'https://soroban-testnet.stellar.org';
const NETWORK_PASSPHRASE = Networks.TESTNET;
const CONTRACT_ID = 'CD6CJ5DFFYA6BZ4P4437IUKP3R2EETBQX3GURPLJAVU2GEVFH2ND6GAT';
const NATIVE_XLM_SAC = 'CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC';

async function sendAndConfirm(server, signer, operation, label) {
  const account = await server.getAccount(signer.publicKey());
  let tx = new TransactionBuilder(account, {
    fee: '100000',
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(operation)
    .setTimeout(60)
    .build();

  const sim = await server.simulateTransaction(tx);
  if (rpc.Api.isSimulationError(sim)) {
    throw new Error(`[${label}] Simulation error: ${sim.error}`);
  }

  tx = rpc.assembleTransaction(tx, sim).build();
  tx.sign(signer);

  const sendRes = await server.sendTransaction(tx);
  if (sendRes.status === 'ERROR') {
    throw new Error(`[${label}] Send failed: ${JSON.stringify(sendRes)}`);
  }

  let getRes = await server.getTransaction(sendRes.hash);
  let tries = 0;
  while (getRes.status === 'NOT_FOUND' && tries < 20) {
    tries++;
    await new Promise((r) => setTimeout(r, 1500));
    getRes = await server.getTransaction(sendRes.hash);
  }

  if (getRes.status !== 'SUCCESS') {
    throw new Error(`[${label}] Tx failed: ${getRes.status}`);
  }

  console.log(`✅ [${label}] Confirmed! Hash: ${sendRes.hash}`);
  return sendRes.hash;
}

async function main() {
  console.log(`🚀 Initializing live Soroban pool on ${CONTRACT_ID}...`);
  const server = new rpc.Server(SOROBAN_RPC_URL);
  const contract = new Contract(CONTRACT_ID);

  // Create & fund Guild Admin + Member 1 (Mama Aissatou)
  const admin = Keypair.random();
  const member1 = Keypair.random();

  console.log('💧 Funding Admin & Mama Aissatou accounts via Friendbot...');
  const [f1, f2] = await Promise.all([
    fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(admin.publicKey())}`),
    fetch(`https://friendbot.stellar.org?addr=${encodeURIComponent(member1.publicKey())}`),
  ]);
  if (!f1.ok || !f2.ok) throw new Error('Friendbot funding failed');

  // Check if already initialized first
  const txHashes = {};

  // 1. Initialize pool (10 XLM / round = 100_000_000 stroops, 4 rounds, 7-day cadence)
  const initOp = contract.call(
    'initialize',
    Address.fromString(admin.publicKey()).toScVal(),
    Address.fromString(NATIVE_XLM_SAC).toScVal(),
    nativeToScVal(10_000_000n, { type: 'i128' }), // 1 XLM per round for testnet showcase
    nativeToScVal(4, { type: 'u32' }),
    nativeToScVal(604800n, { type: 'u64' })
  );
  txHashes.initialize = await sendAndConfirm(server, admin, initOp, 'initialize');

  // 2. Register Member 1 (Mama Aissatou)
  const regOp = contract.call(
    'register_member',
    Address.fromString(member1.publicKey()).toScVal(),
    xdr.ScVal.scvVoid() // Option::None guarantor
  );
  txHashes.register_member = await sendAndConfirm(server, member1, regOp, 'register_member');

  // 3. Assign Slot Week 1 to Member 1
  const slotOp = contract.call(
    'assign_slot',
    Address.fromString(admin.publicKey()).toScVal(),
    nativeToScVal(1, { type: 'u32' }),
    Address.fromString(member1.publicKey()).toScVal()
  );
  txHashes.assign_slot = await sendAndConfirm(server, admin, slotOp, 'assign_slot');

  // 4. Deposit Upfront Security Bond (1 XLM)
  const bondOp = contract.call(
    'deposit_security_bond',
    Address.fromString(member1.publicKey()).toScVal()
  );
  txHashes.deposit_security_bond = await sendAndConfirm(server, member1, bondOp, 'deposit_security_bond');

  // 5. Contribute Round 1 (1 XLM)
  const contribOp = contract.call(
    'contribute_round',
    Address.fromString(member1.publicKey()).toScVal(),
    nativeToScVal(1, { type: 'u32' })
  );
  txHashes.contribute_round = await sendAndConfirm(server, member1, contribOp, 'contribute_round');

  // Update contracts/deployment.json with live verified on-chain transactions
  const existing = JSON.parse(fs.readFileSync('contracts/deployment.json', 'utf-8'));
  existing.initializedPool = {
    adminPublicKey: admin.publicKey(),
    sampleMemberPublicKey: member1.publicKey(),
    tokenContract: NATIVE_XLM_SAC,
    transactions: txHashes,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync('contracts/deployment.json', JSON.stringify(existing, null, 2));
  console.log('🎉 Live Soroban contract initialized & verified on Stellar Testnet!');
}

main().catch((err) => {
  console.error('❌ Init error:', err);
  process.exit(1);
});
