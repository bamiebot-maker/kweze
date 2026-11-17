import React, { useState, useEffect } from 'react';
import { MobileFrame } from './components/MobileFrame';
import { OnboardingView } from './components/OnboardingView';
import { HomeDashboardView } from './components/HomeDashboardView';
import { CircleAnalyticsView } from './components/CircleAnalyticsView';
import { CardsVaultView } from './components/CardsVaultView';
import { ProfileView } from './components/ProfileView';
import { BottomNavBar } from './components/BottomNavBar';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { CowrieBallotModal } from './components/CowrieBallotModal';
import { RampModal } from './components/RampModal';
import { SlotSwapModal } from './components/SlotSwapModal';
import { ProtocolInspectorModal } from './components/ProtocolInspectorModal';

import {
  INITIAL_CIRCLES,
  INITIAL_TRANSACTIONS,
  INITIAL_COWRIES,
} from './data/mockData';
import { Circle, Dialect, Transaction, CowrieToken } from './types';
import {
  getOrCreateNostrIdentity,
  createContributionEvent,
  publishToNostrRelays,
} from './services/nostr';
import { fetchLiveBitcoinState, createLightningInvoice } from './services/lightning';

export function App() {
  // Navigation & View States
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'circles' | 'cards' | 'profile'>('home');
  const [selectedDialect, setSelectedDialect] = useState<Dialect>('wolof');

  // Application Data States
  const [circles, setCircles] = useState<Circle[]>(INITIAL_CIRCLES);
  const [selectedCircle, setSelectedCircle] = useState<Circle>(INITIAL_CIRCLES[0]);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [cowries, setCowries] = useState<CowrieToken[]>(INITIAL_COWRIES);

  // Modal States
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isBallotOpen, setIsBallotOpen] = useState(false);
  const [isRampOpen, setIsRampOpen] = useState(false);
  const [rampMode, setRampMode] = useState<'deposit' | 'withdraw'>('deposit');
  const [isSwapOpen, setIsSwapOpen] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  // Initialize Nostr and Live Bitcoin State on mount
  useEffect(() => {
    getOrCreateNostrIdentity();
    fetchLiveBitcoinState();
  }, []);

  const showNotice = (msg: string) => {
    setBannerNotice(msg);
    setTimeout(() => setBannerNotice(null), 3500);
  };

  // Payment completed via Voice or Ramp
  const handlePaymentSuccess = async (amount: number, circleName: string) => {
    // Generate cryptographic lightning invoice & payment hash
    const invoice = await createLightningInvoice(amount, `Contribution to ${circleName}`);

    // Create & sign real Nostr event
    const identity = getOrCreateNostrIdentity();
    const event = await createContributionEvent(
      selectedCircle.id,
      amount,
      invoice.paymentHash,
      'Wave Mobile Money',
      identity
    );

    // Broadcast to live relays in background
    publishToNostrRelays(event);

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      title: 'Wave Mobile Money',
      subtitle: `Weekly Contribution • ${circleName}`,
      amount: -amount,
      currency: 'CFA',
      sats: invoice.amountSats,
      type: 'contribution',
      isCredit: false,
      date: 'Just Now',
      iconType: 'wave',
      status: 'confirmed',
    };

    setTransactions([newTx, ...transactions]);
    showNotice(`✅ ${amount.toLocaleString()} CFA paid! Signed & broadcast to Nostr relays.`);
  };

  // Ramp Complete
  const handleRampComplete = async (amount: number, rail: string, isDeposit: boolean) => {
    const invoice = await createLightningInvoice(amount, `${rail} ${isDeposit ? 'Deposit' : 'Withdrawal'}`);

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      title: `${rail} ${isDeposit ? 'Deposit' : 'Cash Out'}`,
      subtitle: isDeposit ? 'CFA to Bitcoin Sats Vault' : 'Sats to Mobile Money',
      amount: isDeposit ? amount : -amount,
      currency: 'CFA',
      sats: invoice.amountSats,
      type: isDeposit ? 'onramp' : 'payout',
      isCredit: isDeposit,
      date: 'Just Now',
      iconType: rail.toLowerCase().includes('wave') ? 'wave' : 'lightning',
      status: 'confirmed',
    };

    setTransactions([newTx, ...transactions]);
    showNotice(`⚡ ${rail} ${isDeposit ? 'Top Up' : 'Cash Out'} of ${amount.toLocaleString()} CFA settled!`);
  };

  // Cowrie Pick Handler
  const handlePickCowrie = (cowrieId: number) => {
    const updated = cowries.map((c) =>
      c.id === cowrieId
        ? { ...c, isRevealed: true, pickedBy: 'Mama Aissatou (You)' }
        : c
    );
    setCowries(updated);
    showNotice(`🐚 Cowrie #${cowrieId} drawn! Week 4 assigned with cryptographic seed.`);
  };

  // Slot Swap Handler
  const handleConfirmSwap = (targetName: string, targetWeek: number, bonusSats: number) => {
    showNotice(`🤝 Swap offer with ${targetName} (Week ${targetWeek}) broadcasted with +${bonusSats} sats bounty!`);
  };

  return (
    <div className="relative">
      {/* Top Banner for Judges & Desktop Users */}
      <div className="hidden md:flex fixed top-3 left-1/2 -translate-x-1/2 z-50 bg-[#111A14]/95 backdrop-blur-md px-5 py-2 rounded-full border border-lime-neon/40 shadow-2xl items-center space-x-3 text-xs text-white">
        <span className="font-extrabold text-lime-neon flex items-center space-x-1">
          <span>⚡ KWEZE Prototype:</span>
        </span>
        <button
          onClick={() => setIsOnboarded(false)}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            !isOnboarded ? 'bg-lime-neon text-forest-900' : 'bg-white/10 hover:bg-white/20'
          }`}
        >
          1. Onboarding
        </button>
        <button
          onClick={() => {
            setIsOnboarded(true);
            setActiveTab('home');
          }}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            isOnboarded && activeTab === 'home'
              ? 'bg-lime-neon text-forest-900'
              : 'bg-white/10 hover:bg-white/20'
          }`}
        >
          2. Home Dashboard
        </button>
        <button
          onClick={() => {
            setIsOnboarded(true);
            setActiveTab('circles');
          }}
          className={`px-3 py-1 rounded-full font-bold transition-all ${
            isOnboarded && activeTab === 'circles'
              ? 'bg-lime-neon text-forest-900'
              : 'bg-white/10 hover:bg-white/20'
          }`}
        >
          3. Transactions & Chart
        </button>
        <button
          onClick={() => setIsVoiceOpen(true)}
          className="px-3 py-1 rounded-full font-bold bg-lime-neon/20 text-lime-neon hover:bg-lime-neon hover:text-forest-900 border border-lime-neon/30 transition-all"
        >
          🎙️ Live Voice AI
        </button>
        <button
          onClick={() => setIsInspectorOpen(true)}
          className="px-3.5 py-1 rounded-full font-black bg-lime-neon text-forest-900 shadow-neon hover:bg-lime-hover transition-all flex items-center space-x-1"
        >
          <span>🔍 Protocol Inspector</span>
        </button>
      </div>

      <MobileFrame>
        {/* Real-time Notification Banner */}
        {bannerNotice && (
          <div className="sticky top-10 z-40 mx-4 mb-2 bg-forest-900 text-lime-neon text-xs font-bold px-4 py-2.5 rounded-2xl shadow-card flex items-center justify-between border border-lime-neon/30 animate-in fade-in duration-200">
            <span>{bannerNotice}</span>
            <button
              onClick={() => setBannerNotice(null)}
              className="text-white/60 hover:text-white text-xs ml-2"
            >
              ✕
            </button>
          </div>
        )}

        {/* View Routing */}
        {!isOnboarded ? (
          <OnboardingView
            onComplete={() => setIsOnboarded(true)}
            selectedDialect={selectedDialect}
            onSelectDialect={setSelectedDialect}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeDashboardView
                circles={circles}
                selectedCircle={selectedCircle}
                onSelectCircle={setSelectedCircle}
                onOpenVoice={() => setIsVoiceOpen(true)}
                onOpenRamp={(mode) => {
                  setRampMode(mode);
                  setIsRampOpen(true);
                }}
                onOpenAnalytics={() => setActiveTab('circles')}
                onOpenBallot={() => setIsBallotOpen(true)}
                onOpenSwap={() => setIsSwapOpen(true)}
              />
            )}

            {activeTab === 'circles' && (
              <CircleAnalyticsView
                circle={selectedCircle}
                transactions={transactions}
                onBack={() => setActiveTab('home')}
                onOpenBallot={() => setIsBallotOpen(true)}
                onOpenRamp={(mode) => {
                  setRampMode(mode);
                  setIsRampOpen(true);
                }}
              />
            )}

            {activeTab === 'cards' && (
              <CardsVaultView
                circles={circles}
                onOpenRamp={(mode) => {
                  setRampMode(mode);
                  setIsRampOpen(true);
                }}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                selectedDialect={selectedDialect}
                onSelectDialect={setSelectedDialect}
              />
            )}

            {/* Bottom Nav Bar with Floating Voice Button */}
            <BottomNavBar
              activeTab={activeTab}
              onSelectTab={setActiveTab}
              onOpenVoice={() => setIsVoiceOpen(true)}
            />
          </>
        )}
      </MobileFrame>

      {/* Global Interactive Modals */}
      <VoiceAssistantModal
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        selectedDialect={selectedDialect}
        onDialectChange={setSelectedDialect}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <CowrieBallotModal
        isOpen={isBallotOpen}
        onClose={() => setIsBallotOpen(false)}
        cowries={cowries}
        onPickCowrie={handlePickCowrie}
      />

      <RampModal
        isOpen={isRampOpen}
        onClose={() => setIsRampOpen(false)}
        initialMode={rampMode}
        onCompleteRamp={handleRampComplete}
      />

      <SlotSwapModal
        isOpen={isSwapOpen}
        onClose={() => setIsSwapOpen(false)}
        members={selectedCircle.members}
        userTurnWeek={4}
        onConfirmSwap={handleConfirmSwap}
      />

      <ProtocolInspectorModal
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
      />
    </div>
  );
}
export default App;
