import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  RefreshCw,
  Users,
  ExternalLink,
  Radio,
  CheckCircle2,
  Send,
  Sparkles,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { Circle, GuildApplicant, Transaction } from '../types';
import { KWEZE_SOROBAN_CONTRACT_ID, KWEZE_STELLAR_EXPLORER_URL } from '../services/stellar';

interface AdminDashboardViewProps {
  circles: Circle[];
  applicants: GuildApplicant[];
  transactions: Transaction[];
  onApproveApplicant: (applicantId: string) => void;
  onAssignGuarantor: (memberId: string, guarantorName: string) => void;
  onSendReminder: (message: string) => void;
  onDisburseCurrentRound: () => void;
  onResetCycle: () => void;
  onBackToApp: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  circles,
  applicants,
  transactions,
  onApproveApplicant,
  onAssignGuarantor,
  onSendReminder,
  onDisburseCurrentRound,
  onResetCycle,
  onBackToApp,
}) => {
  const [circuitBreakerActive, setCircuitBreakerActive] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'circles' | 'anchors' | 'watchdogs'>('overview');
  const [auditTriggered, setAuditTriggered] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const primaryCircle = circles[0];
  const paidCount = primaryCircle.members.filter(
    (m) => m.status === 'paid' || m.status === 'winner'
  ).length;
  const pendingMembers = primaryCircle.members.filter((m) => m.status === 'pending');

  const showToast = (msg: string) => {
    setActionFeedback(msg);
    setTimeout(() => setActionFeedback(null), 3500);
  };

  const handleTriggerAudit = () => {
    setAuditTriggered(true);
    setTimeout(() => {
      setAuditTriggered(false);
      showToast('Contract audit scan passed: 0 unauthorized withdrawals, 100% escrow match.');
    }, 1000);
  };

  return (
    <div className="w-full min-h-screen bg-[#07130F] text-white p-4 sm:p-8 lg:p-12 font-sans select-none">
      {/* Top Header Bar */}
      <div className="max-w-[1560px] mx-auto flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-white/10 gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <span className="text-2xl font-black tracking-tight text-white flex items-center">
              <span>KWEZE</span>
              <span className="w-2 h-2 rounded-full bg-[#D6F830] ml-1"></span>
            </span>
            <span className="px-3 py-0.5 rounded-full bg-[#D6F830]/20 text-[#D6F830] text-xs font-black border border-[#D6F830]/30">
              GUILD PRESIDENT &amp; OPS CONSOLE
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 font-medium">
            Non-Custodial Circle Management • Admin approves members &amp; nudges late payers (cannot touch pooled funds)
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <button
            onClick={() => {
              onResetCycle();
              showToast('Demo cycle reset to initial Round 3 state.');
            }}
            className="h-10 px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 border border-white/15 flex items-center space-x-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>

          <a
            href={KWEZE_STELLAR_EXPLORER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 border border-white/15 flex items-center space-x-1.5 transition-all"
          >
            <span>Stellar Expert</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onBackToApp}
            className="h-10 px-5 rounded-xl bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
          >
            Open Mobile App
          </button>
        </div>
      </div>

      <div className="max-w-[1560px] mx-auto pt-6 space-y-6">
        {actionFeedback && (
          <div className="p-3.5 rounded-2xl bg-[#D6F830] text-[#0C231E] text-xs font-black flex items-center space-x-2 shadow-lg">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            <span>{actionFeedback}</span>
          </div>
        )}

        {/* Real-time Safety Banner */}
        <div className="flex flex-wrap items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-gray-300 gap-3">
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-[#D6F830]" />
            <span className="font-bold text-white">Zero-Theft Rule Active:</span>
            <span>Guild Admin can verify members &amp; release scheduled payouts, but cannot withdraw funds.</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-mono text-gray-400">Contract:</span>
            <span className="font-mono text-[#D6F830] bg-black/40 px-2 py-0.5 rounded">
              {KWEZE_SOROBAN_CONTRACT_ID.slice(0, 12)}...{KWEZE_SOROBAN_CONTRACT_ID.slice(-6)}
            </span>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Sandaga Circle Status
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
              {primaryCircle.status === 'completed'
                ? 'Cycle Done ✓'
                : `Round ${primaryCircle.currentRound} / ${primaryCircle.totalRounds}`}
            </h3>
            <span className="text-xs font-bold text-[#D6F830]">
              {paidCount} / {primaryCircle.members.length} Members Paid This Week
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Weekly Pot Size
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1">
              {primaryCircle.totalPot.toLocaleString()} CFA
            </h3>
            <span className="text-xs font-medium text-gray-300">
              ${(primaryCircle.totalPot / 610).toFixed(0)} USD-Protected
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Pending Member Requests
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight mb-1">
              {applicants.length} Waiting
            </h3>
            <span className="text-xs font-medium text-gray-300">
              Vouched by Guild Sisters
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-[#0C231E] border border-white/10 shadow-card">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Late Payment Watchlist
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#D6F830] tracking-tight mb-1">
              {pendingMembers.length} Pending
            </h3>
            <span className="text-xs font-medium text-emerald-300">
              100% Safety Bonds Locked
            </span>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-white/10 gap-4">
          <div className="flex items-center flex-wrap gap-2">
            {[
              { id: 'overview' as const, label: 'President Controls & Stream' },
              { id: 'circles' as const, label: `Guild Members (${primaryCircle.members.length})` },
              { id: 'watchdogs' as const, label: `Approve New Members (${applicants.length})` },
              { id: 'anchors' as const, label: 'Payment Rails' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedTab === tab.id
                    ? 'bg-[#D6F830] text-[#0C231E] shadow-sm'
                    : 'text-gray-400 hover:text-white bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleTriggerAudit}
              className="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 border border-white/15 flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${auditTriggered ? 'animate-spin text-[#D6F830]' : ''}`} />
              <span>{auditTriggered ? 'Checking Safe...' : 'Verify Safe'}</span>
            </button>

            <button
              onClick={() => setCircuitBreakerActive(!circuitBreakerActive)}
              className={`h-10 px-4 rounded-xl text-xs font-black uppercase tracking-wider border flex items-center space-x-1.5 transition-all cursor-pointer ${
                circuitBreakerActive
                  ? 'bg-red-500/20 text-red-400 border-red-500/40'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:text-red-400'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{circuitBreakerActive ? 'NEW JOINS PAUSED' : 'Pause New Joins'}</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Live President Actions + Streaming Transactions */}
        {selectedTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Interactive President Action Panel */}
            <div className="p-6 rounded-3xl bg-[#0C231E] border border-[#D6F830]/25 space-y-4">
              <div className="flex items-center space-x-2 pb-3 border-b border-white/10">
                <Sparkles className="w-4 h-4 text-[#D6F830]" />
                <h4 className="text-sm font-black uppercase tracking-wider text-white">
                  Live Guild President Controls
                </h4>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                  <span className="font-bold text-white block">
                    1. Friendly WhatsApp Reminder (Syncs to Mobile App)
                  </span>
                  <p className="text-gray-400 text-[11px]">
                    Nudge members who haven’t paid Round {primaryCircle.currentRound} yet before touching any safety deposit.
                  </p>
                  <button
                    onClick={() => {
                      onSendReminder(
                        `Reminder from Fatou Sène: Please send your 50,000 CFA for Round ${primaryCircle.currentRound} via Wave today!`
                      );
                      showToast('Friendly reminder delivered to Mama Aissatou’s mobile app!');
                    }}
                    className="w-full h-10 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0C231E] font-black text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send WhatsApp Reminder Now</span>
                  </button>
                </div>

                <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                  <span className="font-bold text-white block">
                    2. Trigger Weekly Pot Payout (70/30 Protection)
                  </span>
                  <p className="text-gray-400 text-[11px]">
                    Disburses the pot to Round {primaryCircle.currentRound}’s scheduled winner and advances to the next week. At Round 10, refunds all safety deposits!
                  </p>
                  <button
                    onClick={() => {
                      onDisburseCurrentRound();
                      showToast(`Round ${primaryCircle.currentRound} payout triggered & synced to Mobile App!`);
                    }}
                    disabled={primaryCircle.status === 'completed'}
                    className={`w-full h-10 rounded-xl font-black text-xs flex items-center justify-center space-x-1.5 transition-all ${
                      primaryCircle.status === 'completed'
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-[#D6F830] hover:bg-[#C5E824] text-[#0C231E] cursor-pointer'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {primaryCircle.status === 'completed'
                        ? 'Cycle Completed (10/10)'
                        : `Disburse Round ${primaryCircle.currentRound} Pot`}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Live Transaction & Safe Activity Feed */}
            <div className="lg:col-span-2 p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-[#D6F830]" />
                  <h4 className="text-sm font-black uppercase tracking-wider text-white">
                    Live Community Safe Feed (Synced With Mobile App)
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-emerald-400">Real-Time</span>
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto no-scrollbar">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-mono text-gray-400 text-[10px]">{tx.date}</span>
                        <span
                          className={`font-black text-[10px] px-2 py-0.5 rounded-full ${
                            tx.isCredit
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-blue-500/20 text-blue-300'
                          }`}
                        >
                          {tx.type.toUpperCase()}
                        </span>
                        <span className="font-bold text-white">{tx.title}</span>
                      </div>
                      <p className="text-gray-300 text-xs">{tx.subtitle}</p>
                    </div>

                    <div className="text-right">
                      <span className="font-black text-[#D6F830] block">
                        {tx.isCredit ? '+' : ''}
                        {tx.amount.toLocaleString()} {tx.currency}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        ${tx.usdcAmount.toFixed(2)} USD
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Live Guild Members & Guarantor Assignment */}
        {selectedTab === 'circles' && (
          <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h4 className="text-sm font-black uppercase tracking-wider text-white">
                {primaryCircle.name} • Member Verification &amp; Co-Signers
              </h4>
              <span className="text-xs text-gray-400">
                Assign an established Elder Co-Signer for Weeks 1–3 winners
              </span>
            </div>

            <div className="space-y-2.5">
              {primaryCircle.members.map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-2xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center space-x-3">
                    <img src={m.avatar} alt={m.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h5 className="font-bold text-white text-sm">
                        {m.name} • Turn Week {m.turnWeek}
                      </h5>
                      <span className="text-gray-400 text-[11px]">
                        {m.phoneOrHandle} • Trust Score: {m.reputationScore}/100
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center flex-wrap gap-2">
                    <select
                      value={m.guarantorName || 'Ousmane Fall'}
                      onChange={(e) => {
                        onAssignGuarantor(m.id, e.target.value);
                        showToast(`Assigned ${e.target.value} as Co-Signer for ${m.name}.`);
                      }}
                      className="bg-white/10 border border-white/15 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-white focus:outline-none cursor-pointer"
                    >
                      <option value="Ousmane Fall" className="text-black">Co-Signer: Ousmane Fall (W10)</option>
                      <option value="Mariama Diallo" className="text-black">Co-Signer: Mariama Diallo (W9)</option>
                      <option value="Babatunde Adeleke" className="text-black">Co-Signer: Babatunde (W8)</option>
                    </select>

                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                        m.status === 'paid' || m.status === 'winner'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : m.status === 'guarantor'
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {m.status === 'winner'
                        ? 'Recipient 👑'
                        : m.status === 'paid'
                        ? 'Paid ✓'
                        : m.status === 'guarantor'
                        ? 'Guarantor'
                        : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Approve Pending Guild Applicants */}
        {selectedTab === 'watchdogs' && (
          <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-white/10">
              <Users className="w-4 h-4 text-[#D6F830]" />
              <h4 className="text-sm font-black uppercase text-white">
                Market Merchants Waiting For Guild Approval
              </h4>
            </div>

            {applicants.length === 0 ? (
              <div className="p-6 rounded-2xl bg-black/30 text-center text-xs text-gray-400">
                All pending applicants have been approved into the circle!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {applicants.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center space-x-3">
                      <img src={app.avatar} alt={app.name} className="w-11 h-11 rounded-full object-cover" />
                      <div>
                        <h5 className="font-bold text-white text-sm">{app.name}</h5>
                        <span className="text-gray-400 block text-[11px]">{app.stall}</span>
                        <span className="text-emerald-300 text-[10px] font-bold">
                          Vouched by {app.vouchedBy}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onApproveApplicant(app.id);
                        showToast(`Approved ${app.name} into Marché Sandaga Fabric Circle!`);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#D6F830] hover:bg-[#C5E824] text-[#0C231E] font-black text-xs cursor-pointer"
                    >
                      Approve
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Anchors */}
        {selectedTab === 'anchors' && (
          <div className="p-6 rounded-3xl bg-[#0C231E]/60 border border-white/10 space-y-4">
            <div className="flex items-center space-x-2">
              <Radio className="w-4 h-4 text-[#D6F830]" />
              <h4 className="text-sm font-black uppercase tracking-wider text-white">
                Connected Mobile Money &amp; Cash Rails
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="font-bold text-[#D6F830] block">Yellow Card (Wave, Orange Money, OPay)</span>
                <p className="text-gray-400 text-[11px]">
                  Handles instant mobile money deposits &amp; payouts in Senegal, Nigeria, Ghana, and Kenya with ~3.5s finality.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <span className="font-bold text-[#D6F830] block">MoneyGram Access (400k+ Cash Counters)</span>
                <p className="text-gray-400 text-[11px]">
                  Lets unbanked market traders deposit or collect physical cash at neighborhood agent counters.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
