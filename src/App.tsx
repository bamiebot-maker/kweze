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
  fetchLiveStellarState,
  getStellarAnchorQuote,
  invokeSorobanContract,
  generateStellarKeypair,
  StellarNetworkState,
} from './services/stellar';
import { ArrowLeft, ExternalLink, RefreshCw, WifiOff } from 'lucide-react';

export function App() {
  // Mobile-First Default: phones (< 768px) land straight in the clean Mobile App
  const [pageView, setPageView] = useState<'landing' | 'app' | 'admin'>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 'app';
    }
    return 'landing';
  });

  // Currency Selector
  const [activeCurrency, setActiveCurrency] = useState<'XOF' | 'NGN' | 'USDC' | 'SATS'>('XOF');

  // Navigation & Onboarding States within Mobile App
  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('kweze_onboarded') === 'true';
    }
    return true;
  });
  const [activeTab, setActiveTab] = useState<'home' | 'circles' | 'cards' | 'profile'>('home');
  const [selectedDialect, setSelectedDialect] = useState<Dialect>('wolof');

  // Application Data States
  const [circles, setCircles] = useState<Circle[]>(INITIAL_CIRCLES);
  const [selectedCircleId, setSelectedCircleId] = useState<string>(INITIAL_CIRCLES[0].id);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [cowries, setCowries] = useState<CowrieToken[]>(INITIAL_COWRIES);
  const [userBalanceCFA, setUserBalanceCFA] = useState<number>(450000);
  const [stellarState, setStellarState] = useState<StellarNetworkState | null>(null);
  const [networkError, setNetworkError] = useState<string | null>(null);
  const [userKeypair] = useState(() => generateStellarKeypair());

  // Modal States
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isBallotOpen, setIsBallotOpen] = useState(false);
  const [isRampOpen, setIsRampOpen] = useState(false);
  const [rampMode, setRampMode] = useState<'deposit' | 'withdraw'>('deposit');
  const [isSwapOpen, setIsSwapOpen] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  const selectedCircle = circles.find((c) => c.id === selectedCircleId) || circles[0];
  const userMember = selectedCircle.members.find((m) => m.id === 'm1') || selectedCircle.members[0];

  const syncNetwork = async () => {
    setNetworkError(null);
    try {
      const state = await fetchLiveStellarState();
      setStellarState(state);
    } catch {
      setNetworkError('Connection is slow. Showing saved offline circle records.');
    }
  };

  useEffect(() => {
    syncNetwork();
  }, []);

  const showNotice = (msg: string) => {
    setBannerNotice(msg);
    setTimeout(() => setBannerNotice(null), 4000);
  };

  const handleCompleteOnboarding = () => {
    localStorage.setItem('kweze_onboarded', 'true');
    setIsOnboarded(true);
    showNotice('Welcome Mama Aissatou! Your keyless Market Safe is ready.');
  };

  const handleRestartOnboarding = () => {
    localStorage.removeItem('kweze_onboarded');
    setIsOnboarded(false);
  };

  // Payment completed via Voice AI
  const handlePaymentSuccess = async (amount: number, circleName: string) => {
    const quote = getStellarAnchorQuote(amount, 'XOF', 'Wave');
    invokeSorobanContract('contribute_round', {
      circleId: selectedCircle.id,
      member: userKeypair.publicKey,
      amountUsdc: quote.usdcAmount,
      round: selectedCircle.currentRound,
    });

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      title: 'Wave Mobile Money',
      subtitle: `Weekly Share • ${circleName}`,
      amount: -amount,
      currency: 'CFA',
      usdcAmount: quote.usdcAmount,
      type: 'contribution',
      isCredit: false,
      date: 'Just Now',
      iconType: 'wave',
      status: 'confirmed',
    };

    setTransactions((prev) => [newTx, ...prev]);

    // Update user's payment status ring in the active circle
    setCircles((prev) =>
      prev.map((c) =>
        c.id === selectedCircle.id
          ? {
              ...c,
              members: c.members.map((m) =>
                m.id === 'm1' ? { ...m, status: 'paid' as const } : m
              ),
            }
          : c
      )
    );

    showNotice(`✅ ${amount.toLocaleString()} CFA paid via Wave! Safe receipt saved.`);
  };

  // Ramp Complete (Wave, Orange Money, OPay, MoneyGram)
  const handleRampComplete = async (amount: number, rail: string, isDeposit: boolean) => {
    const railMap = rail.toLowerCase();
    const mappedRail = railMap.includes('orange')
      ? 'Orange Money'
      : railMap.includes('opay')
      ? 'OPay'
      : railMap.includes('moneygram')
      ? 'Cash Counter'
      : 'Wave';

    const quote = getStellarAnchorQuote(amount, 'XOF', mappedRail);
    invokeSorobanContract(isDeposit ? 'contribute_round' : 'disburse_payout', {
      circleId: selectedCircle.id,
      amountUsdc: quote.usdcAmount,
      rail: mappedRail,
    });

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      title: `${mappedRail} ${isDeposit ? 'Deposit' : 'Cash Out'}`,
      subtitle: isDeposit
        ? 'Added to Protected Savings'
        : 'Sent straight to your mobile wallet',
      amount: isDeposit ? amount : -amount,
      currency: 'CFA',
      usdcAmount: quote.usdcAmount,
      type: isDeposit ? 'onramp' : 'payout',
      isCredit: isDeposit,
      date: 'Just Now',
      iconType: railMap.includes('orange')
        ? 'orange'
        : railMap.includes('opay')
        ? 'opay'
        : railMap.includes('moneygram')
        ? 'moneygram'
        : 'wave',
      status: 'confirmed',
    };

    setTransactions((prev) => [newTx, ...prev]);
    setUserBalanceCFA((prev) => (isDeposit ? prev + amount : Math.max(0, prev - amount)));

    showNotice(
      `✅ ${mappedRail} ${isDeposit ? 'Top Up' : 'Cash Out'} of ${amount.toLocaleString()} CFA settled!`
    );
  };

  // Cowrie Pick Handler
  const handlePickCowrie = (cowrieId: number) => {
    const picked = cowries.find((c) => c.id === cowrieId);
    const assignedWeek = picked?.assignedWeek || 4;
    const updated = cowries.map((c) =>
      c.id === cowrieId
        ? { ...c, isRevealed: true, pickedBy: 'Mama Aissatou (You)' }
        : c
    );
    setCowries(updated);
    setCircles((prev) =>
      prev.map((c) =>
        c.id === selectedCircle.id
          ? {
              ...c,
              members: c.members.map((m) =>
                m.id === 'm1' ? { ...m, turnWeek: assignedWeek } : m
              ),
            }
          : c
      )
    );
    showNotice(`🐚 Shell #${cowrieId} opened! Your payout turn is Week ${assignedWeek}.`);
  };

  // Slot Swap Handler
  const handleConfirmSwap = (targetName: string, targetWeek: number, bonusCFA: number) => {
    const oldWeek = userMember.turnWeek;
    setCircles((prev) =>
      prev.map((c) =>
        c.id === selectedCircle.id
          ? {
              ...c,
              members: c.members.map((m) => {
                if (m.id === 'm1') return { ...m, turnWeek: targetWeek };
                if (m.name === targetName) return { ...m, turnWeek: oldWeek };
                return m;
              }),
            }
          : c
      )
    );
    showNotice(
      `🤝 Swapped turns with ${targetName.split(' ')[0]}! Your payout is now Week ${targetWeek}${
        bonusCFA > 0 ? ` (+${bonusCFA.toLocaleString()} CFA thank-you gift)` : ''
      }.`
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#111A14]">
      {/* Main View Router */}
      {pageView === 'admin' ? (
        <AdminDashboardView onBackToApp={() => setPageView('app')} />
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
        /* Mobile-First App View: Full-bleed on phones, clean centered phone shell on desktop */
        <div className="md:py-6 md:px-3 flex flex-col items-center bg-[#F6F7F0] min-h-screen">
          {/* Desktop-only Reviewer / Mode Switcher Bar (hidden on mobile phones for zero clutter) */}
          <div className="hidden md:flex w-full max-w-[420px] mb-3 items-center justify-between text-xs font-bold text-gray-600">
            <button
              onClick={() => setPageView('landing')}
              className="flex items-center space-x-1.5 hover:text-black transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>About Kweze</span>
            </button>
            <button
              onClick={() => setPageView('admin')}
              className="text-[#0C231E] bg-[#D6F830] px-2.5 py-1 rounded-full font-black text-[10px] uppercase hover:bg-[#C5E824] transition-all shadow-sm cursor-pointer"
            >
              Guild Admin
            </button>
            <button
              onClick={() => setIsInspectorOpen(true)}
              className="text-forest-800 hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <span>Tech Specs</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          <MobileFrame>
            {/* Friendly Network Status Retry Banner if offline/slow */}
            {networkError && (
              <div className="mx-4 mt-2 bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold px-3.5 py-2 rounded-2xl flex items-center justify-between">
                <span className="flex items-center space-x-1.5">
                  <WifiOff className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />
                  <span>{networkError}</span>
                </span>
                <button
                  onClick={syncNetwork}
                  className="ml-2 px-2 py-0.5 bg-amber-200 hover:bg-amber-300 rounded-full text-[10px] font-extrabold flex items-center space-x-1 cursor-pointer"
                >
                  <RefreshCw className="w-2.5 h-2.5" />
                  <span>Retry</span>
                </button>
              </div>
            )}

            {/* Real-time Friendly Notification Banner */}
            {bannerNotice && (
              <div className="sticky top-10 z-40 mx-4 mb-2 bg-forest-900 text-lime-neon text-xs font-bold px-4 py-2.5 rounded-2xl shadow-card flex items-center justify-between border border-lime-neon/30 animate-in fade-in duration-200">
                <span>{bannerNotice}</span>
                <button
                  onClick={() => setBannerNotice(null)}
                  className="text-white/60 hover:text-white text-xs ml-2 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}

            {/* View Routing inside Mobile App */}
            {!isOnboarded ? (
              <OnboardingView
                onComplete={handleCompleteOnboarding}
                selectedDialect={selectedDialect}
                onSelectDialect={setSelectedDialect}
              />
            ) : (
              <>
                {activeTab === 'home' && (
                  <HomeDashboardView
                    circles={circles}
                    selectedCircle={selectedCircle}
                    totalBalanceCFA={userBalanceCFA}
                    userTurnWeek={userMember.turnWeek}
                    onSelectCircle={(c) => setSelectedCircleId(c.id)}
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
                    userTurnWeek={userMember.turnWeek}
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
                    totalBalanceCFA={userBalanceCFA}
                    accountPublicKey={userKeypair.publicKey}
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
                    onReplayWelcome={handleRestartOnboarding}
                    onOpenAdmin={() => setPageView('admin')}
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
        availableBalanceCFA={userBalanceCFA}
        onCompleteRamp={handleRampComplete}
      />

      <SlotSwapModal
        isOpen={isSwapOpen}
        onClose={() => setIsSwapOpen(false)}
        members={selectedCircle.members}
        userTurnWeek={userMember.turnWeek}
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
