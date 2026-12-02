import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  ChevronDown,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Circle, Transaction } from '../types';

interface CircleAnalyticsViewProps {
  circle: Circle;
  transactions: Transaction[];
  userTurnWeek: number;
  onBack: () => void;
  onOpenBallot: () => void;
  onOpenRamp: (mode: 'deposit' | 'withdraw') => void;
}

export const CircleAnalyticsView: React.FC<CircleAnalyticsViewProps> = ({
  circle,
  transactions,
  userTurnWeek,
  onBack,
  onOpenBallot,
}) => {
  const [viewMode, setViewMode] = useState<'activity' | 'schedule'>('activity');

  const roundBars = Array.from({ length: circle.totalRounds }, (_, i) => {
    const r = i + 1;
    const isCompleted = circle.status === 'completed' || r < circle.currentRound;
    const isCurrent = circle.status !== 'completed' && r === circle.currentRound;
    const isUser = r === userTurnWeek;
    return {
      round: r,
      label: `W${r}`,
      height: isCurrent ? 'h-20' : isCompleted ? 'h-16' : isUser ? 'h-14' : 'h-10',
      status: isCurrent ? 'current' : isCompleted ? 'completed' : isUser ? 'you' : 'upcoming',
    };
  });

  return (
    <div className="flex-1 w-full min-w-0 overflow-x-hidden flex flex-col bg-[#F6F7F0] px-4 sm:px-5 pt-4 pb-28 select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-800 shadow-sm hover:bg-gray-50 active:scale-95 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <h3 className="text-base font-extrabold text-gray-900 tracking-tight">
          Circle Activity &amp; Turns
        </h3>

        <button
          onClick={onOpenBallot}
          aria-label="Open Cowrie Draw"
          className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-800 shadow-sm relative hover:bg-gray-50 cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-forest-800 rounded-full"></span>
        </button>
      </div>

      {/* Hero Card: Electric Lime Pot Progress */}
      <div className="w-full rounded-3xl bg-[#D6F830] p-5 shadow-card mb-5 relative overflow-hidden">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="text-sm font-extrabold text-forest-900 leading-tight">
              {circle.name}
            </h4>
            <span className="text-[11px] font-semibold text-forest-900/75">
              Your payout: Week {userTurnWeek} • {circle.status === 'completed' ? 'All 10 Rounds Paid' : `Next: ${circle.nextPayoutDate}`}
            </span>
          </div>

          <button
            onClick={() => setViewMode(viewMode === 'activity' ? 'schedule' : 'activity')}
            className="bg-white/85 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center space-x-1 border border-forest-900/10 text-forest-900 text-xs font-bold cursor-pointer"
          >
            <span>{circle.totalRounds} Wks</span>
            <ChevronDown className="w-3 h-3 text-forest-900" />
          </button>
        </div>

        {/* Two Stats Pills */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2.5 shadow-sm border border-forest-900/5">
            <span className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider">
              Weekly Pot
            </span>
            <span className="text-base font-black text-forest-900 block leading-tight">
              {circle.totalPot.toLocaleString()} {circle.symbol}
            </span>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2.5 shadow-sm border border-forest-900/5">
            <span className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider">
              My Weekly Share
            </span>
            <span className="text-base font-black text-forest-900 block leading-tight">
              {circle.weeklyAmount.toLocaleString()} {circle.symbol}
            </span>
          </div>
        </div>

        {/* Full 10-Week Bar Chart */}
        <div className="pt-2 pb-1">
          <div className="flex items-end justify-between px-1 h-24 gap-1">
            {roundBars.map((bar) => (
              <div key={bar.round} className="flex-1 flex flex-col items-center space-y-1.5">
                <div
                  className={`w-full max-w-[24px] rounded-full transition-all flex items-center justify-center ${
                    bar.status === 'completed'
                      ? 'bg-forest-900'
                      : bar.status === 'current'
                      ? 'bg-forest-900 ring-4 ring-forest-900/20'
                      : bar.status === 'you'
                      ? 'bg-teal-700'
                      : 'bg-forest-900/25'
                  } ${bar.height}`}
                >
                  {bar.status === 'current' && (
                    <span className="w-1.5 h-1.5 bg-lime-neon rounded-full"></span>
                  )}
                  {bar.status === 'you' && (
                    <span className="text-[7px] font-black text-white">YOU</span>
                  )}
                </div>
                <span className="text-[9px] font-extrabold text-forest-900/80">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* The Cowrie Ballot Teaser Card */}
      <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-soft mb-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-lime-subtle flex items-center justify-center text-forest-900 text-lg shadow-sm">
            🐚
          </div>
          <div>
            <h5 className="text-xs font-bold text-gray-900">
              Fair Cowrie Shell Draw
            </h5>
            <p className="text-[11px] text-gray-500">
              Locked order — nobody can cheat or skip turns
            </p>
          </div>
        </div>
        <button
          onClick={onOpenBallot}
          className="px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-lime-neon rounded-full font-bold text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
        >
          View Draw
        </button>
      </div>

      {/* Toggle Between Activity History & Member Turn Order */}
      <div className="grid grid-cols-2 p-1 bg-white rounded-2xl border border-gray-200/80 mb-3 text-xs font-bold">
        <button
          onClick={() => setViewMode('activity')}
          className={`py-2 rounded-xl transition-all cursor-pointer ${
            viewMode === 'activity' ? 'bg-forest-800 text-lime-neon' : 'text-gray-600'
          }`}
        >
          Payment Receipts
        </button>
        <button
          onClick={() => setViewMode('schedule')}
          className={`py-2 rounded-xl transition-all cursor-pointer ${
            viewMode === 'schedule' ? 'bg-forest-800 text-lime-neon' : 'text-gray-600'
          }`}
        >
          Who Wins Each Week
        </button>
      </div>

      {viewMode === 'activity' ? (
        <div className="flex-1 flex flex-col">
          <div className="space-y-2.5">
            {transactions.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 text-center text-xs text-gray-500 border border-gray-100">
                No payments recorded yet this week.
              </div>
            ) : (
              transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="bg-white rounded-2xl p-3 border border-gray-100 shadow-soft flex items-center justify-between hover:bg-gray-50/80 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        tx.iconType === 'wave'
                          ? 'bg-blue-50 text-blue-600 border border-blue-100'
                          : tx.iconType === 'opay'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : tx.iconType === 'moneygram'
                          ? 'bg-amber-50 text-amber-700 border border-amber-100'
                          : tx.iconType === 'bond'
                          ? 'bg-forest-50 text-forest-800 border border-forest-100'
                          : 'bg-orange-50 text-orange-600 border border-orange-100'
                      }`}
                    >
                      {tx.iconType === 'wave' && 'W'}
                      {tx.iconType === 'opay' && 'OP'}
                      {tx.iconType === 'moneygram' && 'MG'}
                      {tx.iconType === 'bond' && <ShieldCheck className="w-5 h-5 text-forest-800" />}
                      {tx.iconType === 'safe' && <Sparkles className="w-5 h-5 text-forest-800" />}
                      {tx.iconType === 'orange' && 'OM'}
                    </div>

                    <div>
                      <h5 className="text-xs font-bold text-gray-900 leading-tight">
                        {tx.title}
                      </h5>
                      <span className="text-[10px] text-gray-500">
                        {tx.subtitle} • {tx.date}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-xs font-extrabold block leading-tight ${
                        tx.isCredit ? 'text-forest-700' : 'text-gray-900'
                      }`}
                    >
                      {tx.isCredit ? '+' : ''}
                      {tx.amount.toLocaleString()} {tx.currency}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-semibold">
                      ${tx.usdcAmount.toFixed(2)} USD Protected
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {[...circle.members]
            .sort((a, b) => a.turnWeek - b.turnWeek)
            .map((m) => (
              <div
                key={m.id}
                className={`bg-white rounded-2xl p-3 border flex items-center justify-between ${
                  m.id === 'm1'
                    ? 'border-forest-800 bg-lime-subtle/40'
                    : 'border-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-full bg-forest-800 text-lime-neon text-xs font-black flex items-center justify-center">
                    W{m.turnWeek}
                  </span>
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-gray-900">
                      {m.name} {m.id === 'm1' ? '(You)' : ''}
                    </h5>
                    <span className="text-[10px] text-gray-500">
                      {m.turnWeek <= 3
                        ? 'Early Turn (70% Cash + 30% Held Safely)'
                        : 'Full 100% Pot Payout'}
                    </span>
                    {m.guarantorName && (
                      <span className="text-[10px] text-teal-700 font-semibold block">
                        Co-Signer: {m.guarantorName}
                      </span>
                    )}
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    m.hasWon
                      ? 'bg-emerald-100 text-emerald-800'
                      : m.turnWeek === circle.currentRound
                      ? 'bg-[#D6F830] text-forest-900'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {m.hasWon
                    ? 'Paid Out ✓'
                    : m.turnWeek === circle.currentRound
                    ? 'This Week'
                    : 'Scheduled'}
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};
