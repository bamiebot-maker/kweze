import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  ChevronDown,
  ArrowDownLeft,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Sparkles,
  CheckCircle2,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { Circle, Transaction } from '../types';

interface CircleAnalyticsViewProps {
  circle: Circle;
  transactions: Transaction[];
  onBack: () => void;
  onOpenBallot: () => void;
  onOpenRamp: (mode: 'deposit' | 'withdraw') => void;
}

export const CircleAnalyticsView: React.FC<CircleAnalyticsViewProps> = ({
  circle,
  transactions,
  onBack,
  onOpenBallot,
  onOpenRamp,
}) => {
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly'>('weekly');

  // Bar chart data for the 10 rounds (Matches the bar chart in the mockup)
  const roundBars = [
    { round: 1, label: 'R1', height: 'h-16', status: 'completed', amount: '500k' },
    { round: 2, label: 'R2', height: 'h-16', status: 'completed', amount: '500k' },
    { round: 3, label: 'R3', height: 'h-20', status: 'current', amount: '500k' }, // Current round taller
    { round: 4, label: 'R4', height: 'h-12', status: 'you', amount: '500k' }, // Your turn!
    { round: 5, label: 'R5', height: 'h-10', status: 'upcoming', amount: '500k' },
    { round: 6, label: 'R6', height: 'h-10', status: 'upcoming', amount: '500k' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#F6F7F0] px-5 pt-3 pb-24 select-none">
      {/* Top Header: Back Arrow, Title, Bell (Matches mockup) */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-800 shadow-sm hover:bg-gray-50 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <h3 className="text-base font-extrabold text-gray-900 tracking-tight">
          Circle Transactions
        </h3>

        <button className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-800 shadow-sm relative hover:bg-gray-50">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-forest-800 rounded-full"></span>
        </button>
      </div>

      {/* Hero Card: Electric Lime Analytics Card (Matches rightmost screen in mockup) */}
      <div className="w-full rounded-3xl bg-[#D6F830] p-5 shadow-card mb-5 relative overflow-hidden">
        {/* Top line: "Income by" and Dropdown */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="text-sm font-extrabold text-forest-900 leading-tight">
              Circle Pot & Progress
            </h4>
            <span className="text-[11px] font-semibold text-forest-900/70">
              Viewing 10-round cycle chart
            </span>
          </div>

          <div className="bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center space-x-1 border border-forest-900/10 text-forest-900 text-xs font-bold cursor-pointer">
            <span>Weekly</span>
            <ChevronDown className="w-3 h-3 text-forest-900" />
          </div>
        </div>

        {/* Two Stats Pills: Total Income / Total Spendings style */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2.5 shadow-sm border border-forest-900/5">
            <span className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider">
              Total Pot
            </span>
            <span className="text-base font-black text-forest-900 block leading-tight">
              500,000 CFA
            </span>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-2.5 shadow-sm border border-forest-900/5">
            <span className="text-[10px] font-bold text-gray-500 block uppercase tracking-wider">
              My Contribution
            </span>
            <span className="text-base font-black text-forest-900 block leading-tight">
              50,000 CFA
            </span>
          </div>
        </div>

        {/* Bar Chart: Dark Forest Green Rounded Bars (Matches mockup) */}
        <div className="pt-2 pb-1">
          <div className="flex items-end justify-between px-3 h-24">
            {roundBars.map((bar) => (
              <div key={bar.round} className="flex flex-col items-center space-y-1.5">
                <div
                  className={`w-7 rounded-full transition-all flex items-center justify-center ${
                    bar.status === 'completed'
                      ? 'bg-forest-900'
                      : bar.status === 'current'
                      ? 'bg-forest-900 ring-4 ring-forest-900/20'
                      : bar.status === 'you'
                      ? 'bg-teal-700'
                      : 'bg-forest-900/30'
                  } ${bar.height}`}
                >
                  {bar.status === 'current' && (
                    <span className="w-1.5 h-1.5 bg-lime-neon rounded-full"></span>
                  )}
                  {bar.status === 'you' && (
                    <span className="text-[8px] font-bold text-white">YOU</span>
                  )}
                </div>
                <span className="text-[10px] font-extrabold text-forest-900/80">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* The Cowrie Ballot Teaser Card (Interactive Ritual) */}
      <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-soft mb-5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-lime-subtle flex items-center justify-center text-forest-900 text-lg shadow-sm">
            🎲
          </div>
          <div>
            <h5 className="text-xs font-bold text-gray-900">
              The Cowrie Ballot Ritual
            </h5>
            <p className="text-[11px] text-gray-500">
              Provably fair commit-reveal draw on Nostr
            </p>
          </div>
        </div>
        <button
          onClick={onOpenBallot}
          className="px-3 py-1.5 bg-forest-800 hover:bg-forest-900 text-lime-neon rounded-full font-bold text-xs shadow-sm transition-all active:scale-95"
        >
          View Draw
        </button>
      </div>

      {/* Recent Transactions List (Matches rightmost screen in mockup) */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Recent Transactions
          </h4>
          <span className="text-xs font-bold text-forest-700 hover:text-forest-900 cursor-pointer">
            See All &gt;
          </span>
        </div>

        {/* Transaction items */}
        <div className="space-y-2.5">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="bg-white rounded-2xl p-3 border border-gray-100 shadow-soft flex items-center justify-between hover:bg-gray-50/80 transition-colors"
            >
              {/* Left: Icon & Titles */}
              <div className="flex items-center space-x-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    tx.iconType === 'wave'
                      ? 'bg-blue-50 text-blue-600 border border-blue-100'
                      : tx.iconType === 'lightning'
                      ? 'bg-amber-50 text-amber-600 border border-amber-100'
                      : tx.iconType === 'bond'
                      ? 'bg-forest-50 text-forest-800 border border-forest-100'
                      : 'bg-orange-50 text-orange-600 border border-orange-100'
                  }`}
                >
                  {tx.iconType === 'wave' && 'W'}
                  {tx.iconType === 'lightning' && <Zap className="w-5 h-5 fill-amber-500 text-amber-500" />}
                  {tx.iconType === 'bond' && <ShieldCheck className="w-5 h-5 text-forest-800" />}
                  {tx.iconType === 'orange' && 'OM'}
                </div>

                <div>
                  <h5 className="text-xs font-bold text-gray-900 leading-tight">
                    {tx.title}
                  </h5>
                  <span className="text-[10px] text-gray-500">{tx.subtitle}</span>
                </div>
              </div>

              {/* Right: Amount & Date */}
              <div className="text-right">
                <span
                  className={`text-xs font-extrabold block leading-tight ${
                    tx.isCredit ? 'text-forest-700' : 'text-gray-900'
                  }`}
                >
                  {tx.isCredit ? '+' : ''}
                  {tx.amount.toLocaleString()} {tx.currency}
                </span>
                <span className="text-[10px] text-gray-400 font-medium">
                  {tx.sats.toLocaleString()} sats
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
