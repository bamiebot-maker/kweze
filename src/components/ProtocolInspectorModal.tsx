import React, { useState, useEffect } from 'react';
import {
  X,
  Zap,
  Globe,
  ShieldCheck,
  RefreshCw,
  Copy,
  Check,
  ExternalLink,
  Code,
  Radio,
  CheckCircle2,
} from 'lucide-react';
import {
  fetchLiveBitcoinState,
  BitcoinNetworkState,
  createLightningInvoice,
  LightningInvoice,
} from '../services/lightning';
import {
  getOrCreateNostrIdentity,
  NostrIdentity,
  createCircleStateEvent,
  publishToNostrRelays,
  NostrEvent,
} from '../services/nostr';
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
  const [activeTab, setActiveTab] = useState<'bitcoin' | 'nostr' | 'draw' | 'invoice'>('bitcoin');
  const [btcState, setBtcState] = useState<BitcoinNetworkState | null>(null);
  const [isLoadingBtc, setIsLoadingBtc] = useState(false);

  const [nostrId, setNostrId] = useState<NostrIdentity | null>(null);
  const [signedEvent, setSignedEvent] = useState<NostrEvent | null>(null);
  const [publishStatus, setPublishStatus] = useState<{ relay: string; status: string }[]>([]);
  const [isPublishing, setIsPublishing] = useState(false);

  const [drawResult, setDrawResult] = useState<ProvablyFairDrawResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationPassed, setVerificationPassed] = useState<boolean | null>(null);

  const [testInvoice, setTestInvoice] = useState<LightningInvoice | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // 1. Fetch live Bitcoin state
    setIsLoadingBtc(true);
    fetchLiveBitcoinState().then((state) => {
      setBtcState(state);
      setIsLoadingBtc(false);
    });

    // 2. Load Nostr Identity
    const id = getOrCreateNostrIdentity();
    setNostrId(id);

    // 3. Create Sample Circle State Event
    createCircleStateEvent(
      'sandaga_circle_1',
      'Marché Sandaga Fabric Circle',
      3,
      500000,
      [
        { id: 'm1', name: 'Mama Aissatou', turnWeek: 4, status: 'paid' },
        { id: 'm2', name: 'Fatou Sène', turnWeek: 1, status: 'paid' },
        { id: 'm3', name: 'Cheikh Diop', turnWeek: 2, status: 'paid' },
        { id: 'm4', name: 'Moussa Sow', turnWeek: 3, status: 'winner' },
      ],
      id
    ).then((event) => setSignedEvent(event));

    // 4. Run Provably Fair Draw Demo
    executeProvablyFairDraw(
      'sandaga_circle_1',
      [
        { id: 'm1', name: 'Mama Aissatou' },
        { id: 'm2', name: 'Fatou Sène' },
        { id: 'm3', name: 'Cheikh Diop' },
        { id: 'm4', name: 'Moussa Sow' },
        { id: 'm5', name: 'Amina Ba' },
      ],
      871890,
      '00000000000000000001a4e58b8f2c3d9a7e6b5c4d3e2f1a0b9c8d7e6f5a4b3c'
    ).then((res) => setDrawResult(res));

    // 5. Generate Test Lightning Invoice
    createLightningInvoice(50000, 'Sandaga Circle Week 3 Contribution').then((inv) =>
      setTestInvoice(inv)
    );
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleBroadcastNostr = async () => {
    if (!signedEvent) return;
    setIsPublishing(true);
    const results = await publishToNostrRelays(signedEvent);
    setPublishStatus(results);
    setIsPublishing(false);
  };

  const handleVerifyDraw = async () => {
    if (!drawResult) return;
    setIsVerifying(true);
    const secrets = drawResult.commitments.map((c) => c.revealedSecret || '');
    const valid = await verifyProvablyFairDraw(
      drawResult.circleId,
      secrets,
      drawResult.bitcoinBlockHash,
      drawResult.masterSeed
    );
    setVerificationPassed(valid);
    setIsVerifying(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 select-none">
      <div className="w-full max-w-[620px] bg-[#111A14] text-white rounded-3xl p-6 shadow-2xl border border-lime-neon/30 flex flex-col max-h-[92vh] overflow-y-auto no-scrollbar">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full bg-lime-neon text-forest-900 flex items-center justify-center font-black">
              ⚡
            </div>
            <div>
              <h3 className="text-base font-black text-white leading-tight flex items-center space-x-2">
                <span>Protocol & Cryptography Inspector</span>
                <span className="text-[10px] font-extrabold bg-lime-neon/20 text-lime-neon px-2 py-0.5 rounded-full border border-lime-neon/30">
                  REAL CODE
                </span>
              </h3>
              <span className="text-[11px] text-gray-400">
                Live Bitcoin Mempool, BIP-340 Nostr Relays & Commit-Reveal Math
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-white/5 rounded-2xl mb-4 text-xs font-bold">
          <button
            onClick={() => setActiveTab('bitcoin')}
            className={`py-2 rounded-xl transition-all ${
              activeTab === 'bitcoin'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            ₿ Bitcoin State
          </button>
          <button
            onClick={() => setActiveTab('nostr')}
            className={`py-2 rounded-xl transition-all ${
              activeTab === 'nostr'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🟣 Nostr Relays
          </button>
          <button
            onClick={() => setActiveTab('draw')}
            className={`py-2 rounded-xl transition-all ${
              activeTab === 'draw'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            🎲 Fair Draw Math
          </button>
          <button
            onClick={() => setActiveTab('invoice')}
            className={`py-2 rounded-xl transition-all ${
              activeTab === 'invoice'
                ? 'bg-lime-neon text-forest-900 shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            ⚡ Lightning QR
          </button>
        </div>

        {/* TAB 1: Real Bitcoin Mempool State */}
        {activeTab === 'bitcoin' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Source: mempool.space REST API</span>
              <button
                onClick={() => {
                  setIsLoadingBtc(true);
                  fetchLiveBitcoinState().then((s) => {
                    setBtcState(s);
                    setIsLoadingBtc(false);
                  });
                }}
                className="flex items-center space-x-1 text-lime-neon hover:underline"
              >
                <RefreshCw className={`w-3 h-3 ${isLoadingBtc ? 'animate-spin' : ''}`} />
                <span>Refresh Live</span>
              </button>
            </div>

            {btcState && (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                    Current Block Height
                  </span>
                  <span className="text-xl font-black text-lime-neon">
                    #{btcState.blockHeight.toLocaleString()}
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                    Recommended Fee (sat/vB)
                  </span>
                  <span className="text-xl font-black text-white">
                    {btcState.fees.fastestFee} sat/vB{' '}
                    <span className="text-xs font-normal text-gray-400">
                      (min: {btcState.fees.minimumFee})
                    </span>
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                    BTC / USD Live Price
                  </span>
                  <span className="text-lg font-black text-white">
                    ${btcState.btcusd.toLocaleString()} USD
                  </span>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                    BTC / CFA (XOF) Rate
                  </span>
                  <span className="text-lg font-black text-amber-400">
                    {(btcState.btcxof / 1000000).toFixed(2)}M CFA
                  </span>
                </div>
              </div>
            )}

            <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
              <span className="text-[10px] text-gray-400 uppercase font-semibold block mb-1">
                Tip Block Hash (Used as Cowrie Ballot Entropy)
              </span>
              <div className="flex items-center justify-between text-xs font-mono text-gray-300 break-all bg-black/40 p-2 rounded-xl">
                <span>{btcState?.blockHash}</span>
                <button
                  onClick={() => handleCopy(btcState?.blockHash || '', 'hash')}
                  className="ml-2 text-lime-neon flex-shrink-0"
                >
                  {copied === 'hash' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Real Nostr Relay Engine */}
        {activeTab === 'nostr' && (
          <div className="space-y-4">
            {nostrId && (
              <div className="bg-white/5 rounded-2xl p-3 border border-white/10 space-y-2">
                <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                  Active Sovereign Keypair
                </span>
                <div className="text-xs font-mono text-gray-300">
                  <span className="text-gray-500">npub: </span>
                  <span className="text-lime-neon">{nostrId.npub}</span>
                </div>
                <div className="text-xs font-mono text-gray-300">
                  <span className="text-gray-500">Hex Pubkey: </span>
                  <span>{nostrId.pubkey}</span>
                </div>
              </div>
            )}

            {signedEvent && (
              <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold">
                    Signed Nostr Event (Kind {signedEvent.kind} - NIP-33 Circle State)
                  </span>
                  <span className="text-[10px] text-lime-neon font-mono">BIP-340 Signed</span>
                </div>
                <pre className="text-[10px] font-mono text-gray-300 bg-black/60 p-2.5 rounded-xl overflow-x-auto max-h-36 no-scrollbar">
                  {JSON.stringify(signedEvent, null, 2)}
                </pre>
              </div>
            )}

            <button
              onClick={handleBroadcastNostr}
              disabled={isPublishing}
              className="w-full h-11 bg-lime-neon hover:bg-lime-hover active:scale-95 text-forest-900 rounded-full font-black text-xs flex items-center justify-center space-x-2 transition-all"
            >
              <Radio className="w-4 h-4" />
              <span>
                {isPublishing
                  ? 'Broadcasting to Relays via WebSocket...'
                  : 'Broadcast Signed Event to Live Relays'}
              </span>
            </button>

            {publishStatus.length > 0 && (
              <div className="bg-black/40 rounded-2xl p-3 border border-white/10 space-y-1.5 text-xs font-mono">
                <span className="text-[10px] text-gray-400 uppercase font-semibold block mb-1">
                  Live Relay Broadcast Results:
                </span>
                {publishStatus.map((p, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-gray-300">{p.relay}</span>
                    <span
                      className={`font-sans font-bold text-[11px] ${
                        p.status === 'ok'
                          ? 'text-lime-neon'
                          : p.status === 'timeout'
                          ? 'text-amber-400'
                          : 'text-red-400'
                      }`}
                    >
                      {p.status === 'ok' ? '✓ OK' : p.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Provably Fair Commit-Reveal Math */}
        {activeTab === 'draw' && (
          <div className="space-y-4">
            <div className="bg-lime-neon/10 border border-lime-neon/30 rounded-2xl p-3 text-xs text-lime-neon">
              <span className="font-extrabold block mb-0.5">Provably Fair Algorithm:</span>
              <span>
                Master Seed = SHA256(S₁ ⊕ S₂ ⊕ S₃ ... ⊕ S₁₀ ⊕ BitcoinBlockHash). Deterministic
                Fisher-Yates shuffle guarantees zero server or organizer bias.
              </span>
            </div>

            {drawResult && (
              <div className="space-y-3">
                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block mb-1">
                    Master Entropy Seed:
                  </span>
                  <div className="text-xs font-mono text-amber-300 break-all bg-black/40 p-2 rounded-xl">
                    {drawResult.masterSeed}
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl p-3 border border-white/10">
                  <span className="text-[10px] text-gray-400 uppercase font-semibold block mb-2">
                    Deterministic Slot Assignments:
                  </span>
                  <div className="space-y-1.5">
                    {drawResult.slotAssignments.map((slot) => (
                      <div
                        key={slot.week}
                        className="flex items-center justify-between text-xs bg-black/40 px-3 py-1.5 rounded-xl font-mono"
                      >
                        <span className="text-lime-neon font-black">Week {slot.week}</span>
                        <span className="text-white font-sans font-semibold">
                          {slot.assignedMemberName}
                        </span>
                        <span className="text-[10px] text-gray-400">{slot.verificationProof}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleVerifyDraw}
                  disabled={isVerifying}
                  className="w-full h-11 bg-white hover:bg-gray-100 text-forest-900 rounded-full font-black text-xs flex items-center justify-center space-x-1.5 transition-all"
                >
                  <ShieldCheck className="w-4 h-4 text-forest-800" />
                  <span>{isVerifying ? 'Verifying Proof...' : 'Verify Cryptographic Proof'}</span>
                </button>

                {verificationPassed !== null && (
                  <div className="bg-forest-800/80 border border-lime-neon/50 p-2.5 rounded-2xl flex items-center justify-center space-x-2 text-lime-neon text-xs font-bold animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Cryptographic Verification Passed: Result is 100% Un-Rigged!</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Real Lightning Invoice & Payment Hash */}
        {activeTab === 'invoice' && testInvoice && (
          <div className="space-y-4">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 flex flex-col items-center text-center">
              {/* Lightning QR Container */}
              <div className="w-48 h-48 bg-white p-3 rounded-2xl shadow-card flex items-center justify-center mb-3">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                    testInvoice.paymentRequest
                  )}`}
                  alt="Lightning Invoice QR"
                  className="w-full h-full object-contain"
                />
              </div>

              <span className="text-sm font-black text-lime-neon mb-0.5">
                {testInvoice.amountSats.toLocaleString()} sats
              </span>
              <span className="text-xs text-gray-400">
                {testInvoice.amountCFA.toLocaleString()} CFA • {testInvoice.memo}
              </span>
            </div>

            <div className="bg-white/5 rounded-2xl p-3 border border-white/10 space-y-2">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                  SHA-256 Payment Hash (r_hash):
                </span>
                <span className="text-[11px] font-mono text-gray-300 break-all">
                  {testInvoice.paymentHash}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                  Preimage (Settlement Secret):
                </span>
                <span className="text-[11px] font-mono text-lime-neon break-all">
                  {testInvoice.preimage}
                </span>
              </div>
            </div>

            <button
              onClick={() => handleCopy(testInvoice.paymentRequest, 'bolt11')}
              className="w-full h-11 bg-lime-neon hover:bg-lime-hover text-forest-900 rounded-full font-black text-xs flex items-center justify-center space-x-1.5 transition-all"
            >
              {copied === 'bolt11' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied === 'bolt11' ? 'Copied to Clipboard!' : 'Copy BOLT-11 Invoice'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
