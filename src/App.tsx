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
import { CreateCircleModal } from './components/CreateCircleModal';

import {
  INITIAL_CIRCLES,
  INITIAL_TRANSACTIONS,
  INITIAL_COWRIES,
  INITIAL_APPLICANTS,
} from './data/mockData';
import { Circle, Dialect, Transaction, CowrieToken, GuildApplicant } from './types';
import {
  fetchLiveStellarState,
  getStellarAnchorQuote,
  invokeSorobanContract,
  generateStellarKeypair,
} from './services/stellar';
import { speakLocalAudio } from './services/voiceAi';
import { ArrowLeft, ExternalLink, RefreshCw, WifiOff } from 'lucide-react';

export function App() {
  // Both mobile and web start on the Landing Page, which funnels directly into Onboarding -> App
  const [pageView, setPageView] = useState<'landing' | 'app' | 'admin'>('landing');

  const [activeCurrency, setActiveCurrency] = useState<'XOF' | 'NGN' | 'USDC' | 'SATS'>('XOF');

  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('kweze_onboarded') === 'true';
    }
    return false;
  });
  const [activeTab, setActiveTab] = useState<'home' | 'circles' | 'cards' | 'profile'>('home');
  const [selectedDialect, setSelectedDialect] = useState<Dialect>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kweze_mvp_state_v1');
      if (saved) {
        try {
          return JSON.parse(saved).selectedDialect || 'wolof';
        } catch { /* ignore */ }
      }
    }
    return 'wolof';
  });

  // Core Shared MVP State (persisted cleanly across page reloads)
  const [circles, setCircles] = useState<Circle[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kweze_mvp_state_v1');
      if (saved) {
        try {
          return JSON.parse(saved).circles || INITIAL_CIRCLES;
        } catch { /* ignore */ }
      }
    }
    return INITIAL_CIRCLES;
  });
  const [selectedCircleId, setSelectedCircleId] = useState<string>(INITIAL_CIRCLES[0].id);
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kweze_mvp_state_v1');
      if (saved) {
        try {
          return JSON.parse(saved).transactions || INITIAL_TRANSACTIONS;
        } catch { /* ignore */ }
      }
    }
    return INITIAL_TRANSACTIONS;
  });
  const [cowries, setCowries] = useState<CowrieToken[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kweze_mvp_state_v1');
      if (saved) {
        try {
          return JSON.parse(saved).cowries || INITIAL_COWRIES;
        } catch { /* ignore */ }
      }
    }
    return INITIAL_COWRIES;
  });
  const [applicants, setApplicants] = useState<GuildApplicant[]>(INITIAL_APPLICANTS);
  const [userBalanceCFA, setUserBalanceCFA] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kweze_mvp_state_v1');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (typeof parsed.userBalanceCFA === 'number') return parsed.userBalanceCFA;
        } catch { /* ignore */ }
      }
    }
    return 450000;
  });
  const [userBondLocked, setUserBondLocked] = useState<boolean>(true);
  const [userTrustScore, setUserTrustScore] = useState<number>(98);
  const [circlesDone, setCirclesDone] = useState<number>(14);
  const [userPhone, setUserPhone] = useState<string>('+221 77 452 8901');
  const [adminReminder, setAdminReminder] = useState<string | null>(null);
  const [networkError, setNetworkError] = useState<string | null>(null);
  const [userKeypair] = useState(() => generateStellarKeypair());

  // Modals
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [isBallotOpen, setIsBallotOpen] = useState(false);
  const [isRampOpen, setIsRampOpen] = useState(false);
  const [rampMode, setRampMode] = useState<'deposit' | 'withdraw'>('deposit');
  const [isSwapOpen, setIsSwapOpen] = useState(false);
  const [isCreateCircleOpen, setIsCreateCircleOpen] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  const selectedCircle = circles.find((c) => c.id === selectedCircleId) || circles[0];
  const userMember = selectedCircle.members.find((m) => m.id === 'm1') || selectedCircle.members[0];
  const userPaidCurrentRound = userMember.status === 'paid' || userMember.status === 'winner';

  const syncNetwork = async () => {
    setNetworkError(null);
    try {
      await fetchLiveStellarState();
    } catch {
      setNetworkError('Connection is slow. Showing saved offline circle records.');
    }
  };

  useEffect(() => {
    syncNetwork();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        'kweze_mvp_state_v1',
        JSON.stringify({ circles, transactions, cowries, userBalanceCFA, selectedDialect })
      );
    } catch { /* ignore storage quota errors */ }
  }, [circles, transactions, cowries, userBalanceCFA, selectedDialect]);

  // Create a new Circle
  const handleCreateCircle = (data: {
    name: string;
    category: Circle['category'];
    weeklyAmount: number;
    totalRounds: number;
  }) => {
    const newId = `c_${Date.now()}`;
    const totalPot = data.weeklyAmount * data.totalRounds;
    const newCircle: Circle = {
      id: newId,
      name: data.name,
      category: data.category,
      currency: 'XOF',
      symbol: 'CFA',
      weeklyAmount: data.weeklyAmount,
      usdcEquivalent: Number((data.weeklyAmount / 610).toFixed(2)),
      totalPot,
      currentRound: 1,
      totalRounds: data.totalRounds,
      nextPayoutDate: 'Friday, 18:00 GMT',
      recipientMemberId: 'm1',
      status: 'active',
      cardColor: 'mint',
      members: INITIAL_CIRCLES[0].members.slice(0, data.totalRounds).map((m, idx) => ({
        ...m,
        turnWeek: idx + 1,
        hasWon: false,
        status: idx === 0 ? ('pending' as const) : m.status,
      })),
      roundHistory: [],
    };
    setCircles((prev) => [newCircle, ...prev]);
    setSelectedCircleId(newId);
    setUserBondLocked(false);
    showNotice(`🎉 "${data.name}" created! Lock your safety deposit to begin Round 1.`);
  };

  const showNotice = (msg: string) => {
    setBannerNotice(msg);
    setTimeout(() => setBannerNotice(null), 4000);
  };

  // Step 1: Join via WhatsApp Invite + Mobile Number + 4-Digit PIN
  const handleCompleteOnboarding = (phone: string, _pin: string) => {
    setUserPhone(phone);
    localStorage.setItem('kweze_onboarded', 'true');
    setIsOnboarded(true);
    showNotice('Welcome Mama Aissatou! Your Market Safe is ready.');
  };

  const handleReplayOnboarding = () => {
    localStorage.removeItem('kweze_onboarded');
    setIsOnboarded(false);
  };

  // Step 3: Lock Refundable Safety Deposit
  const handleLockSafetyDeposit = () => {
    invokeSorobanContract('deposit_security_bond', {
      circleId: selectedCircle.id,
      member: userKeypair.publicKey,
      amountUsdc: 81.97,
    });
    setUserBondLocked(true);
    const bondTx: Transaction = {
      id: `tx_bond_${Date.now()}`,
      title: 'Safety Deposit Locked',
      subtitle: `Refundable at end of ${selectedCircle.name}`,
      amount: -50000,
      currency: 'CFA',
      usdcAmount: 81.97,
      type: 'bond',
      isCredit: false,
      date: 'Just Now',
      iconType: 'bond',
      status: 'confirmed',
    };
    setTransactions((prev) => [bondTx, ...prev]);
    speakLocalAudio('Your safety deposit is locked. You get it back at the end of the cycle.', selectedDialect);
    showNotice('🔒 50,000 CFA safety deposit locked! Returned to Wave after Round 10.');
  };

  // Step 5 (Voice): Pay weekly contribution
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
      subtitle: `Weekly Share • ${circleName} (Round ${selectedCircle.currentRound})`,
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
    setAdminReminder(null);
    showNotice(`✅ ${amount.toLocaleString()} CFA paid via Wave! Your ring is now Green.`);
  };

  // Step 5 (Tap Ramp): Wave / Orange Money / OPay / MoneyGram Cash In & Out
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
      title: `${mappedRail} ${isDeposit ? 'Payment' : 'Cash Out'}`,
      subtitle: isDeposit
        ? `Round ${selectedCircle.currentRound} • ${selectedCircle.name}`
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
    if (isDeposit) {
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
      setAdminReminder(null);
    }
    setUserBalanceCFA((prev) => (isDeposit ? prev + amount : Math.max(0, prev - amount)));

    showNotice(
      `✅ ${mappedRail} ${isDeposit ? 'Payment' : 'Cash Out'} of ${amount.toLocaleString()} CFA settled!`
    );
  };

  // Step 4: Fair Cowrie Pick
  const handlePickCowrie = (cowrieId: number) => {
    const picked = cowries.find((c) => c.id === cowrieId);
    const assignedWeek = picked?.assignedWeek || 4;
    setCowries((prev) =>
      prev.map((c) =>
        c.id === cowrieId
          ? { ...c, isRevealed: true, pickedBy: 'Mama Aissatou (You)' }
          : c
      )
    );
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

  // Step 7: Peer-to-Peer Turn Swap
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

  // Admin Action 1: Approve Pending Guild Applicant
  const handleApproveApplicant = (applicantId: string) => {
    const applicant = applicants.find((a) => a.id === applicantId);
    if (!applicant) return;
    setApplicants((prev) => prev.filter((a) => a.id !== applicantId));
    setCircles((prev) =>
      prev.map((c, idx) =>
        idx === 0
          ? {
              ...c,
              members: [
                ...c.members,
                {
                  id: applicant.id,
                  name: applicant.name,
                  avatar: applicant.avatar,
                  accountCode: 'GD...NEW',
                  phoneOrHandle: applicant.phone,
                  status: 'pending',
                  turnWeek: c.members.length + 1,
                  hasWon: false,
                  securityBondLocked: false,
                  guarantorName: applicant.vouchedBy,
                  reputationScore: 90,
                },
              ],
            }
          : c
      )
    );
  };

  // Admin Action 2: Assign Guarantor Co-Signer
  const handleAssignGuarantor = (memberId: string, guarantorName: string) => {
    setCircles((prev) =>
      prev.map((c, idx) =>
        idx === 0
          ? {
              ...c,
              members: c.members.map((m) =>
                m.id === memberId ? { ...m, guarantorName } : m
              ),
            }
          : c
      )
    );
  };

  // Admin Action 3: Disburse Current Round Pot (Step 6 70/30 Rule + Step 8 Completion Refund)
  const handleDisburseCurrentRound = () => {
    const c = circles[0];
    if (c.status === 'completed') return;

    const current = c.currentRound;
    const winner = c.members.find((m) => m.turnWeek === current) || c.members[0];
    const isEarly = current <= 3;
    const liquidPayout = isEarly ? Math.round(c.totalPot * 0.7) : c.totalPot;
    const retained = isEarly ? c.totalPot - liquidPayout : 0;

    invokeSorobanContract('disburse_payout', {
      circleId: c.id,
      round: current,
      winner: winner.name,
      liquidCFA: liquidPayout,
      retainedCFA: retained,
    });

    const payoutTx: Transaction = {
      id: `tx_payout_${Date.now()}`,
      title: `Round ${current} Pot Payout`,
      subtitle: isEarly
        ? `70% (${liquidPayout.toLocaleString()} CFA) to ${winner.name} via Wave • 30% Held Safely`
        : `100% (${liquidPayout.toLocaleString()} CFA) to ${winner.name} via Wave`,
      amount: liquidPayout,
      currency: 'CFA',
      usdcAmount: Number((liquidPayout / 610).toFixed(2)),
      type: 'payout',
      isCredit: true,
      date: 'Just Now',
      iconType: 'wave',
      status: 'confirmed',
    };

    const nextRound = current + 1;
    const isCycleNowDone = nextRound > c.totalRounds;

    if (winner.id === 'm1') {
      setUserBalanceCFA((prev) => prev + liquidPayout);
    }

    if (isCycleNowDone) {
      // Step 8: Refund Safety Deposit + Trust Score 100
      const refundTx: Transaction = {
        id: `tx_refund_${Date.now() + 1}`,
        title: 'Safety Deposit Refunded',
        subtitle: 'Cycle completed 10/10! Returned to Wave',
        amount: 50000,
        currency: 'CFA',
        usdcAmount: 81.97,
        type: 'bond',
        isCredit: true,
        date: 'Just Now',
        iconType: 'bond',
        status: 'confirmed',
      };
      setTransactions((prev) => [refundTx, payoutTx, ...prev]);
      setUserBalanceCFA((prev) => prev + 50000);
      setUserTrustScore(100);
      setCirclesDone((prev) => prev + 1);
      speakLocalAudio(
        'Congratulations Mama! Circle completed with 100% honesty. Your trust score is now 100.',
        selectedDialect
      );
    } else {
      setTransactions((prev) => [payoutTx, ...prev]);
    }

    setCircles((prev) =>
      prev.map((circleItem, idx) => {
        if (idx !== 0) return circleItem;
        return {
          ...circleItem,
          currentRound: isCycleNowDone ? circleItem.totalRounds : nextRound,
          status: isCycleNowDone ? 'completed' : 'active',
          members: circleItem.members.map((m) => {
            if (m.id === winner.id) {
              return { ...m, hasWon: true, status: 'paid' as const };
            }
            if (!isCycleNowDone && m.turnWeek === nextRound) {
              return { ...m, status: 'winner' as const };
            }
            return {
              ...m,
              status: isCycleNowDone
                ? ('paid' as const)
                : m.turnWeek >= 8
                ? ('guarantor' as const)
                : ('pending' as const),
            };
          }),
        };
      })
    );
  };

  const handleResetCycle = () => {
    setCircles(INITIAL_CIRCLES);
    setTransactions(INITIAL_TRANSACTIONS);
    setCowries(INITIAL_COWRIES);
    setApplicants(INITIAL_APPLICANTS);
    setUserBalanceCFA(450000);
    setUserBondLocked(true);
    setUserTrustScore(98);
    setCirclesDone(14);
    setAdminReminder(null);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-[#111A14]">
      {pageView === 'admin' ? (
        <AdminDashboardView
          circles={circles}
          applicants={applicants}
          transactions={transactions}
          onApproveApplicant={handleApproveApplicant}
          onAssignGuarantor={handleAssignGuarantor}
          onSendReminder={(msg) => setAdminReminder(msg)}
          onDisburseCurrentRound={handleDisburseCurrentRound}
          onResetCycle={handleResetCycle}
          onBackToApp={() => setPageView('app')}
        />
      ) : pageView === 'landing' ? (
        <LandingPage
          onApplyNow={() => setPageView('app')}
          onOpenVoice={() => {
            setPageView('app');
            setIsVoiceOpen(true);
          }}
          onOpenInspector={() => setIsInspectorOpen(true)}
          activeCurrency={activeCurrency}
          onChangeCurrency={setActiveCurrency}
        />
      ) : (
        <div className="w-full max-w-full overflow-x-hidden md:py-6 md:px-3 flex flex-col items-center bg-[#F6F7F0] min-h-[100dvh]">
          {/* Desktop-only Mode Switcher */}
          <div className="hidden md:flex w-full max-w-[412px] mb-3 items-center justify-between text-xs font-bold text-gray-600">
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
                    userPaidCurrentRound={userPaidCurrentRound}
                    userBondLocked={userBondLocked}
                    adminReminder={adminReminder}
                    selectedDialect={selectedDialect}
                    onDismissReminder={() => setAdminReminder(null)}
                    onLockSafetyDeposit={handleLockSafetyDeposit}
                    onSelectCircle={(c) => setSelectedCircleId(c.id)}
                    onOpenVoice={() => setIsVoiceOpen(true)}
                    onOpenRamp={(mode) => {
                      setRampMode(mode);
                      setIsRampOpen(true);
                    }}
                    onOpenAnalytics={() => setActiveTab('circles')}
                    onOpenBallot={() => setIsBallotOpen(true)}
                    onOpenSwap={() => setIsSwapOpen(true)}
                    onOpenCreateCircle={() => setIsCreateCircleOpen(true)}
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
                    trustScore={userTrustScore}
                    circlesDone={circlesDone}
                    userPhone={userPhone}
                    onReplayWelcome={handleReplayOnboarding}
                    onOpenAdmin={() => setPageView('admin')}
                    onBackToWebsite={() => setPageView('landing')}
                  />
                )}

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

      <CreateCircleModal
        isOpen={isCreateCircleOpen}
        onClose={() => setIsCreateCircleOpen(false)}
        onCreateCircle={handleCreateCircle}
      />

      <ProtocolInspectorModal
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
      />
    </div>
  );
}
export default App;
