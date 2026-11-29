import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/landing/LandingPage';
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
import { ArrowLeft, ExternalLink, Smartphone, Globe, Radio } from 'lucide-react';

export function App() {
  // Page Mode: 'landing' (VERTEX-style Marketing Showcase) or 'app' (Mobile Phone App)
  const [pageView, setPageView] = useState<'landing' | 'app'>('landing');

  // Currency Selector
  const [activeCurrency, setActiveCurrency] = useState<'XOF' | 'NGN' | 'SATS'>('XOF');

  // Navigation & View States within App
  const [isOnboarded, setIsOnboarded] = useState(true); // Default to dashboard for instant exploration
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
    const invoice = await createLightningInvoice(amount, `Contribution to ${circleName}`);
    const identity = getOrCreateNostrIdentity();
    const event = await createContributionEvent(
      selectedCircle.id,
      amount,
      invoice.paymentHash,
      'Wave Mobile Money',
      identity
    );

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
    <div className="min-h-screen bg-[#F6F7F0] text-[#111A14]">
      {/* Top Controller Bar for Hackathon Judges & Desktop Users */}
      <div className="sticky top-0 z-50 bg-[#0C1E17] text-white py-2 px-4 border-b border-forest-800/50 flex items-center justify-between shadow-md text-xs">
        <div className="flex items-center space-x-2">
          <span className="font-black text-[#D6F830] tracking-wider uppercase flex items-center space-x-1">
            <span>⚡ KWEZE</span>
          </span>
          <span className="text-gray-400 hidden sm:inline">•</span>
          <span className="text-gray-300 font-medium hidden sm:inline">
            Dakar Bitcoin Hack 2026 Prototype
          </span>
        </div>

        {/* View Switcher: Landing Page vs Mobile App */}
        <div className="flex items-center space-x-1 bg-white/10 p-1 rounded-full border border-white/15">
          <button
            onClick={() => setPageView('landing')}
            className={`px-3 py-1 rounded-full font-bold transition-all flex items-center space-x-1 ${
              pageView === 'landing'
                ? 'bg-[#D6F830] text-[#0C231E] shadow-sm'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Showcase Website</span>
          </button>

          <button
            onClick={() => setPageView('app')}
            className={`px-3 py-1 rounded-full font-bold transition-all flex items-center space-x-1 ${
              pageView === 'app'
                ? 'bg-[#D6F830] text-[#0C231E] shadow-sm'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile App</span>
          </button>
        </div>

        {/* Protocol Inspector Shortcut */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsInspectorOpen(true)}
            className="px-2.5 py-1 rounded-full bg-forest-800 hover:bg-forest-700 text-[#D6F830] font-bold text-[11px] border border-[#D6F830]/30 transition-all flex items-center space-x-1"
          >
            <Radio className="w-3 h-3 text-[#D6F830] animate-pulse" />
            <span>Inspector</span>
          </button>
        </div>
      </div>

      {/* Main View Router */}
      {pageView === 'landing' ? (
        <LandingPage
          onLaunchApp={() => setPageView('app')}
          onOpenVoice={() => {
            setPageView('app');
            setIsVoiceOpen(true);
          }}
          onOpenInspector={() => setIsInspectorOpen(true)}
          activeCurrency={activeCurrency}
          onChangeCurrency={setActiveCurrency}
        />
      ) : (
        /* Mobile App View (With Option to return to landing) */
        <div className="py-6 px-3 flex flex-col items-center">
          <div className="w-full max-w-[420px] mb-3 flex items-center justify-between text-xs font-bold text-gray-600">
            <button
              onClick={() => setPageView('landing')}
              className="flex items-center space-x-1 hover:text-black transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Showcase Website</span>
            </button>
            <button
              onClick={() => setIsInspectorOpen(true)}
              className="text-forest-800 hover:underline flex items-center space-x-1"
            >
              <span>Inspect Protocol</span>
              <ExternalLink className="w-3 h-3" />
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

            {/* View Routing inside Mobile App */}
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
        </div>
      )}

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
