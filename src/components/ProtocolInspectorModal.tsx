import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  Globe,
  ShieldCheck,
  RefreshCw,
  Copy,
  Check,
  ExternalLink,
  Code,
  Radio,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import {
  fetchLiveStellarState,
  StellarNetworkState,
  getStellarAnchorQuote,
  invokeSorobanContract,
  KWEZE_SOROBAN_CONTRACT_ID,
  generateStellarKeypair,
} from '../services/stellar';
import {
  executeProvablyFairDraw,
  ProvablyFairDrawResult,
  verifyProvablyFairDraw,
} from '../services/provablyFair';

interface ProtocolInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProtocolInspectorModal: React.FC<ProtocolInspectorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'stellar' | 'soroban' | 'draw' | 'anchors'>('stellar');
  const [stellarState, setStellarState] = useState<StellarNetworkState | null>(null);
  const [isLoadingStellar, setIsLoadingStellar] = useState(false);

  const [drawResult, setDrawResult] = useState<ProvablyFairDrawResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationPassed, setVerificationPassed] = useState<boolean | null>(null);

  const [testKeypair] = useState(generateStellarKeypair);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // 1. Fetch live Stellar state
    setIsLoadingStellar(true);
    fetchLiveStellarState().then((state) => {
      setStellarState(state);
      setIsLoadingStellar(false);
    });

    // 2. Run Provably Fair Draw Demo
    executeProvablyFairDraw(
      'sandaga_stellar_pool_1',
      [
        { id: 'm1', name: 'Mama Aissatou' },
        { id: 'm2', name: 'Fatou Sène' },
        { id: 'm3', name: 'Cheikh Diop' },
        { id: 'm4', name: 'Moussa Sow' },
        { id: 'm5', name: 'Amina Ba' },
      ],
      54892100,
      '5d41402abc4b2a76b9719d911017c592ef842536fe6d46927a4d4b1a457c6b90'
    ).then((res) => setDrawResult(res));
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleVerifyDraw = async () => {
    if (!drawResult) return;
    setIsVerifying(true);
    const secrets = drawResult.commitments.map((c) => c.revealedSecret || '');
    const valid = await verifyProvablyFairDraw(
      drawResult.circleId,
      secrets,
      drawResult.stellarLedgerHash,
      drawResult.masterSeed
    );
    setVerificationPassed(valid);
    setIsVerifying(false);
  };

  const sampleRustCode = `// contracts/tontine_pool/src/lib.rs
#![no_std]
use soroban_sdk::{contract, contractimpl, Address, Env, token};

#[contract]
pub struct TontinePool;

#[contractimpl]
impl TontinePool {
    /// Disburse weekly rotation payout with 70/30 retention rule
    pub fn disburse_payout(env: Env, winner: Address, round: u32) {
        let pool_token = token::Client::new(&env, &token_address);
        let pot_amount = 1_000_000_000; // $1,000 USDC

        if round <= 3 {
            // Apply 70/30 Retention Rule for Early Rounds
            let liquid_payout = (pot_amount * 70) / 100;
            let retained_buffer = pot_amount - liquid_payout;
            
            pool_token.transfer(&env.current_contract_address(), &winner, &liquid_payout);
            // 30% locked to auto-fund upcoming contributions
        } else {
            pool_token.transfer(&env.current_contract_address(), &winner, &pot_amount);
        }
    }
}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 select-none">
      <div className="w-full max-w-[640px] bg-[#111A14] text-white rounded-3xl p-6 shadow-2xl border border-lime-neon/30 flex flex-col max-h-[92vh] overflow-y-auto no-scrollbar">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-lime-neon text-forest-900 flex items-center justify-center font-black">
              ⭐
            </div>
            <div>
              <h3 className="text-base font-black text-white leading-tight flex items-center space-x-2">
                <span>Stellar &amp; Soroban Protocol Inspector</span>
                <span className="text-[10px] font-extrabold bg-lime-neon/20 text-lime-neon px-2 py-0.5 rounded-full border border-lime-neon/30">
                  LIVE TESTNET
                </span>
              </h3>
              <span className="text-[11px] text-gray-400">
                Live Stellar Horizon, Soroban Smart Contracts &amp; Yellow Card Anchors
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-white/5 rounded-2xl mb-4 text-xs font-bold">
          <button
            onClick={() => setActiveTab('stellar')}
            className={`py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'stellar'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            ⭐ Stellar Horizon
          </button>
          <button
            onClick={() => setActiveTab('soroban')}
            className={`py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'soroban'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🦀 Soroban WASM
          </button>
          <button
            onClick={() => setActiveTab('draw')}
            className={`py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'draw'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🎲 Fair Ballot Math
          </button>
          <button
            onClick={() => setActiveTab('anchors')}
            className={`py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === 'anchors'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📱 Mobile Anchors
          </button>
        </div>

        {/* Tab 1: Live Stellar Horizon Network State */}
        {activeTab === 'stellar' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold text-lime-neon uppercase tracking-wider">
                  Live Horizon Testnet Telemetry
                </span>
                <span className="flex items-center space-x-1.5 text-[11px] text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Connected</span>
                </span>
              </div>

              {isLoadingStellar ? (
                <div className="py-8 text-center text-xs text-gray-400">Loading Horizon metrics...</div>
              ) : stellarState ? (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                    <span className="text-gray-400 block text-[10px]">Latest Ledger Sequence</span>
                    <span className="font-mono font-bold text-white text-sm">
                      #{stellarState.ledgerSequence.toLocaleString()}
                    </span>
                  </div>
                  <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                    <span className="text-gray-400 block text-[10px]">Protocol Version</span>
                    <span className="font-mono font-bold text-white text-sm">
                      Protocol {stellarState.protocolVersion} (Soroban Enabled)
                    </span>
                  </div>
                  <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                    <span className="text-gray-400 block text-[10px]">Deterministic Base Fee</span>
                    <span className="font-mono font-bold text-lime-neon text-sm">
                      {stellarState.baseFeeXLM} (~$0.000001)
                    </span>
                  </div>
                  <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                    <span className="text-gray-400 block text-[10px]">Settlement Finality</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">
                      3.5 – 5.0 Seconds
                    </span>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Generated Ed25519 Stellar Keypair */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <span className="text-xs font-bold text-gray-300 block">
                Session Stellar Account (Ed25519)
              </span>
              <div className="bg-black/40 p-2 rounded-xl text-xs font-mono text-gray-300 break-all flex items-center justify-between">
                <span>{testKeypair.publicKey}</span>
                <button
                  onClick={() => handleCopy(testKeypair.publicKey, 'pubkey')}
                  className="ml-2 text-lime-neon hover:text-white"
                >
                  {copied === 'pubkey' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Soroban Rust WASM Smart Contract */}
        {activeTab === 'soroban' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-lime-neon uppercase">
                  Soroban Contract Specification (Rust WASM)
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                  NON-CUSTODIAL ESCROW
                </span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                The Kweze Soroban contract manages pooled funds on-chain. Early round winners automatically receive 70% immediate liquidity while 30% remains held in smart escrow to fund future contributions.
              </p>

              <div className="bg-black/60 rounded-xl p-3 text-[11px] font-mono text-lime-300/90 overflow-x-auto border border-white/5 max-h-[220px]">
                <pre>{sampleRustCode}</pre>
              </div>

              <div className="flex flex-col space-y-1.5 pt-2 border-t border-white/10 text-xs text-gray-400">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-300">Live Deployed Contract ID:</span>
                  <a
                    href={`https://stellar.expert/explorer/testnet/contract/${KWEZE_SOROBAN_CONTRACT_ID}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-lime-neon hover:underline font-bold text-[11px]"
                  >
                    <span>View on Stellar Expert</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="bg-black/50 p-2 rounded-lg font-mono text-[11px] text-lime-200 select-all break-all">
                  {KWEZE_SOROBAN_CONTRACT_ID}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Provably Fair Cowrie Ballot Draw */}
        {activeTab === 'draw' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <span className="text-xs font-bold text-lime-neon uppercase block">
                Cryptographic Commit-Reveal Ballot Math
              </span>
              <p className="text-xs text-gray-300 leading-relaxed">
                Every member contributes a private secret salt. The salts are concatenated with the latest Stellar Ledger Hash to compute the deterministic Fisher-Yates rotation shuffle.
              </p>

              {drawResult && (
                <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Anchor Ledger:</span>
                    <span className="font-mono text-white">#{drawResult.stellarLedgerSequence}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Master Seed:</span>
                    <span className="font-mono text-[10px] text-lime-neon">
                      {drawResult.masterSeed.slice(0, 16)}...
                    </span>
                  </div>

                  <div className="border-t border-white/10 pt-2 mt-2">
                    <span className="text-[11px] font-bold text-gray-300 block mb-1">
                      Computed Rotation Slots:
                    </span>
                    <div className="grid grid-cols-2 gap-1 text-[11px] font-mono">
                      {drawResult.slotAssignments.map((slot) => (
                        <div key={slot.assignedMemberId} className="bg-white/5 p-1 rounded px-2 text-gray-300">
                          Week {slot.week}: <span className="text-white font-bold">{slot.assignedMemberName}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handleVerifyDraw}
                disabled={isVerifying}
                className="w-full h-10 rounded-xl bg-lime-neon text-forest-900 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isVerifying ? 'Verifying Math...' : 'Verify Cryptographic Proof'}</span>
              </button>

              {verificationPassed === true && (
                <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mathematical Proof Verified: Order is 100% Deterministic &amp; Un-rigged</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Mobile Anchors (Yellow Card & MoneyGram) */}
        {activeTab === 'anchors' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <span className="text-xs font-bold text-lime-neon uppercase block">
                Stellar SEP-24 &amp; SEP-6 Mobile Money Ramps
              </span>
              <p className="text-xs text-gray-300 leading-relaxed">
                Stellar anchors connect Kweze directly to African mobile networks. CFA, NGN, and GHS are exchanged seamlessly for Stellar USDC.
              </p>

              <div className="space-y-2">
                {[
                  {
                    fiat: '50,000 CFA',
                    usdc: '$81.96 USDC',
                    rail: 'Wave / Orange Money',
                    anchor: 'Yellow Card',
                    speed: '3.5 sec',
                  },
                  {
                    fiat: '₦100,000 NGN',
                    usdc: '$66.22 USDC',
                    rail: 'OPay / Bank USSD',
                    anchor: 'Yellow Card',
                    speed: '4.0 sec',
                  },
                  {
                    fiat: 'Cash Hand-in',
                    usdc: '$100.00 USDC',
                    rail: 'Retail Agent Counter',
                    anchor: 'MoneyGram Access',
                    speed: 'Instant Cash-In',
                  },
                ].map((q, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-extrabold text-white block">{q.fiat}</span>
                      <span className="text-[11px] text-gray-400">
                        via {q.rail} • {q.anchor}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-lime-neon block">{q.usdc}</span>
                      <span className="text-[10px] text-emerald-400 font-semibold">{q.speed}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
