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
import { AdminDashboardView } from './components/AdminDashboardView';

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
import { ArrowLeft, ExternalLink } from 'lucide-react';

export function App() {
  // Page Mode: 'landing' (Website), 'app' (Mobile Phone App), or 'admin' (Tier-5 Operations Console)
  const [pageView, setPageView] = useState<'landing' | 'app' | 'admin'>('landing');

  // Currency Selector
  const [activeCurrency, setActiveCurrency] = useState<'XOF' | 'NGN' | 'USDC' | 'SATS'>('XOF');

  // Navigation & View States within App
  const [isOnboarded, setIsOnboarded] = useState(true);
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
    <div className="min-h-screen bg-white text-[#111A14]">
      {/* Main View Router */}
      {pageView === 'admin' ? (
        <AdminDashboardView onBackToApp={() => setPageView('landing')} />
      ) : pageView === 'landing' ? (
        <LandingPage
          onApplyNow={() => setPageView('app')}
          onOpenVoice={() => {
            setPageView('app');
            setIsVoiceOpen(true);
          }}
          onOpenInspector={() => setIsInspectorOpen(true)}
          onOpenAdmin={() => setPageView('admin')}
          activeCurrency={activeCurrency}
          onChangeCurrency={setActiveCurrency}
        />
      ) : (
        /* Mobile App View (With Option to return to landing website) */
        <div className="py-6 px-3 flex flex-col items-center bg-[#F6F7F0] min-h-screen">
          <div className="w-full max-w-[420px] mb-3 flex items-center justify-between text-xs font-bold text-gray-600">
            <button
              onClick={() => setPageView('landing')}
              className="flex items-center space-x-1.5 hover:text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Website</span>
            </button>
            <button
              onClick={() => setPageView('admin')}
              className="text-[#0C231E] bg-[#D6F830] px-2.5 py-1 rounded-full font-black text-[10px] uppercase hover:bg-[#C5E824] transition-all shadow-sm cursor-pointer"
            >
              Admin Console
            </button>
            <button
              onClick={() => setIsInspectorOpen(true)}
              className="text-forest-800 hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <span>Protocol</span>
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
