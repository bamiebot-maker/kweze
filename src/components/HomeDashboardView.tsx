import React, { useState } from 'react';
import {
  Bell,
  Eye,
  EyeOff,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronRight,
  Repeat,
  ShieldCheck,
  CheckCircle2,
  Mic,
} from 'lucide-react';
import { Circle } from '../types';

interface HomeDashboardViewProps {
  circles: Circle[];
  selectedCircle: Circle;
  totalBalanceCFA: number;
  userTurnWeek: number;
  onSelectCircle: (circle: Circle) => void;
  onOpenVoice: () => void;
  onOpenRamp: (mode: 'deposit' | 'withdraw') => void;
  onOpenAnalytics: () => void;
  onOpenBallot: () => void;
  onOpenSwap: () => void;
}

export const HomeDashboardView: React.FC<HomeDashboardViewProps> = ({
  circles,
  selectedCircle,
  totalBalanceCFA,
  userTurnWeek,
  onSelectCircle,
  onOpenVoice,
  onOpenRamp,
  onOpenAnalytics,
  onOpenBallot,
  onOpenSwap,
}) => {
  const [showBalance, setShowBalance] = useState(true);

  const paidCount = selectedCircle.members.filter(
    (m) => m.status === 'paid' || m.status === 'winner'
  ).length;
  const totalMembers = selectedCircle.members.length;
  const protectedUsd = (totalBalanceCFA / 610).toFixed(2);
  const potUsd = (selectedCircle.totalPot / 610).toFixed(0);

  return (
    <div className="flex-1 flex flex-col bg-[#F6F7F0] px-5 pt-3 pb-28 select-none">
      {/* Top Header: Avatar, Name, Balance & Notification */}
      <div className="flex items-center justify-between mb-4">
        {/* Left: Avatar & Guild Name */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150&auto=format&fit=crop&q=80"
              alt="Mama Aissatou"
              className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-lime-neon rounded-full border-2 border-white flex items-center justify-center">
              <ShieldCheck className="w-2.5 h-2.5 text-forest-900" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 leading-tight">Mama Aissatou</h3>
            <span className="text-[11px] font-medium text-gray-500">Marché Sandaga • Dakar</span>
          </div>
        </div>

        {/* Right: Balance & Bell */}
        <div className="flex items-center space-x-2.5">
          <div className="text-right">
            <div className="flex items-center justify-end space-x-1">
              <span className="text-[10px] font-medium text-gray-500">My Savings</span>
              <button
                onClick={() => setShowBalance(!showBalance)}
                aria-label="Toggle balance visibility"
                className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                {showBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="text-base font-extrabold text-gray-950 tracking-tight">
              {showBalance ? `${totalBalanceCFA.toLocaleString()} CFA` : '••••••••'}
            </div>
          </div>

          <button
            onClick={onOpenAnalytics}
            aria-label="View circle updates"
            className="w-9 h-9 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-700 shadow-sm relative hover:bg-gray-50 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-forest-800 rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Horizontal Circle Card Carousel */}
      <div className="mb-4">
        <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-1">
          {/* Quick Deposit / New Circle Button */}
          <button
            onClick={() => onOpenRamp('deposit')}
            aria-label="Pay share or add savings"
            className="flex-shrink-0 w-12 h-[175px] rounded-3xl border-2 border-dashed border-gray-300 hover:border-forest-700 bg-white/60 flex items-center justify-center text-gray-500 hover:text-forest-800 transition-colors cursor-pointer"
          >
            <Plus className="w-5 h-5" />
          </button>

          {/* Card 1: Active Circle Card (Soft Mint Teal) */}
          <div
            onClick={onOpenAnalytics}
            className="flex-shrink-0 w-[275px] h-[175px] rounded-3xl bg-[#AEE6E6] p-4 flex flex-col justify-between shadow-card relative overflow-hidden cursor-pointer hover:scale-[1.01] transition-transform"
          >
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/20 rounded-full blur-xl pointer-events-none"></div>

            {/* Top row */}
            <div className="flex items-start justify-between relative z-10">
              <span className="text-xs font-bold text-teal-950/80 tracking-wide uppercase">
                {selectedCircle.category} Circle
              </span>
              <div className="flex items-center space-x-1 bg-white/75 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-teal-800/10">
                <span className="text-[10px] font-extrabold text-teal-950">KWEZE SAFE</span>
              </div>
            </div>

            {/* Circle Name & Pot */}
            <div className="relative z-10 my-auto">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-7 h-5 bg-[#C9B037]/80 rounded-md border border-[#8C7B26]/30 flex items-center justify-center">
                  <div className="w-5 h-3 border border-amber-900/30 rounded-sm"></div>
                </div>
                <span className="text-[11px] font-semibold text-teal-950/80">
                  Locked Community Safe
                </span>
              </div>
              <h4 className="text-base font-extrabold text-teal-950 leading-tight">
                {selectedCircle.name}
              </h4>
              <p className="text-xs font-bold text-teal-900 mt-0.5">
                Pot: {selectedCircle.totalPot.toLocaleString()} {selectedCircle.symbol}{' '}
                <span className="text-[10px] font-semibold text-teal-900/80">
                  (USD-Protected ~${potUsd})
                </span>
              </p>
            </div>

            {/* Bottom Row: Rotation & Week */}
            <div className="flex items-end justify-between relative z-10 pt-1.5 border-t border-teal-950/10 text-teal-950">
              <div>
                <span className="text-[9px] uppercase tracking-wider font-semibold opacity-70 block">
                  Your Payout Turn
                </span>
                <span className="text-xs font-extrabold">
                  Week {userTurnWeek} • {selectedCircle.totalPot.toLocaleString()} CFA
                </span>
              </div>
              <div className="text-right">
                <span className="text-[9px] uppercase tracking-wider font-semibold opacity-70 block">
                  Cycle
                </span>
                <span className="text-xs font-extrabold bg-teal-950 text-lime-neon px-2 py-0.5 rounded-full">
                  Round {selectedCircle.currentRound} / {selectedCircle.totalRounds}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Deep Forest Green Inflation-Protected Savings Card */}
          <div
            onClick={() => {
              const second = circles[1];
              if (second) onSelectCircle(second);
              onOpenRamp('deposit');
            }}
            className="flex-shrink-0 w-[275px] h-[175px] rounded-3xl bg-forest-800 p-4 flex flex-col justify-between shadow-card relative overflow-hidden text-white cursor-pointer hover:scale-[1.01] transition-transform"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-bold text-lime-neon uppercase tracking-wide">
                Inflation-Proof Safe
              </span>
              <ShieldCheck className="w-4 h-4 text-lime-neon" />
            </div>

            <div className="my-auto">
              <span className="text-[11px] text-gray-300">Protected Dollar Value</span>
              <h4 className="text-2xl font-black text-white tracking-tight">
                {showBalance ? `${totalBalanceCFA.toLocaleString()} CFA` : '••••••••'}
              </h4>
              <span className="text-xs font-medium text-lime-neon">
                Backed 1:1 by ${protectedUsd} USD • Value never drops
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] text-gray-300 border-t border-white/10 pt-1.5">
              <span>Wave &amp; Orange Money Ready</span>
              <span className="bg-lime-neon/20 text-lime-neon px-2 py-0.5 rounded-full font-bold text-[10px]">
                Protected
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action Buttons: Pay Share, Cash Out, Swap Week */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <button
          onClick={() => onOpenRamp('deposit')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-1.5 shadow-sm transition-all cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-forest-100 flex items-center justify-center text-forest-800">
            <ArrowDownLeft className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-gray-900">Pay Share</span>
        </button>

        <button
          onClick={() => onOpenRamp('withdraw')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-1.5 shadow-sm transition-all cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-lime-subtle flex items-center justify-center text-forest-900">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-gray-900">Cash Out</span>
        </button>

        <button
          onClick={onOpenSwap}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-1.5 shadow-sm transition-all cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center text-orange-700">
            <Repeat className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-gray-900">Swap Week</span>
        </button>
      </div>

      {/* Oral-First Voice Prompt Banner */}
      <div
        onClick={onOpenVoice}
        className="w-full bg-[#1B4232] hover:bg-forest-900 active:scale-[0.99] rounded-2xl p-3.5 flex items-center justify-between text-white shadow-sm mb-4 cursor-pointer transition-all"
      >
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-[#D6F830] flex items-center justify-center text-forest-900">
            <Mic className="w-5 h-5 stroke-[2.3]" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-white leading-tight">
              Pay or Check Balance by Voice
            </h5>
            <p className="text-[11px] text-gray-300 font-medium">
              Speak in Wolof, Pidgin, French or Swahili — no typing needed
            </p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-lime-neon" />
      </div>

      {/* Circle Members Section */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-2.5">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Members Paid • {paidCount}/{totalMembers} This Week
          </h4>
          <button
            onClick={onOpenAnalytics}
            className="text-xs font-bold text-forest-700 hover:text-forest-900 flex items-center cursor-pointer"
          >
            <span>See Schedule</span>
            <ChevronRight className="w-3 h-3 ml-0.5" />
          </button>
        </div>

        {/* Horizontal Avatar List with Live Status Rings */}
        <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-1">
          {selectedCircle.members.map((member) => (
            <div
              key={member.id}
              onClick={onOpenAnalytics}
              className="flex flex-col items-center space-y-1 flex-shrink-0 cursor-pointer"
            >
              <div
                className={`relative w-12 h-12 rounded-full p-[2px] ${
                  member.status === 'winner'
                    ? 'ring-2 ring-lime-neon ring-offset-2 ring-offset-[#F6F7F0]'
                    : member.status === 'paid'
                    ? 'ring-2 ring-forest-700 ring-offset-1 ring-offset-[#F6F7F0]'
                    : member.status === 'guarantor'
                    ? 'ring-2 ring-teal-600 ring-offset-1 ring-offset-[#F6F7F0]'
                    : 'ring-2 ring-amber-400'
                }`}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full rounded-full object-cover"
                />
                {member.status === 'winner' && (
                  <span className="absolute -top-1 -right-1 text-xs" title="This week's recipient">
                    👑
                  </span>
                )}
                {member.status === 'paid' && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-forest-700 rounded-full border-2 border-white flex items-center justify-center">
                    <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
                {member.status === 'guarantor' && (
                  <div
                    className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-teal-700 rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-black"
                    title="Co-Signer Elder"
                  >
                    G
                  </div>
                )}
              </div>
              <span className="text-[11px] font-semibold text-gray-800 truncate max-w-[56px]">
                {member.name.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Refundable Safety Deposit & Cowrie Draw Teaser */}
      <div className="mt-1 bg-white rounded-2xl p-3.5 border border-gray-200/70 flex items-center justify-between shadow-soft">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-full bg-forest-100 flex items-center justify-center text-forest-800">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-gray-900 block leading-tight">
              Safety Deposit Active
            </span>
            <span className="text-[10px] text-gray-500">
              50,000 CFA refundable • Zero theft risk
            </span>
          </div>
        </div>
        <button
          onClick={onOpenBallot}
          className="px-3 py-1.5 bg-lime-neon hover:bg-lime-hover text-forest-900 font-extrabold text-[11px] rounded-full shadow-sm cursor-pointer active:scale-95 transition-all"
        >
          🐚 Cowrie Draw
        </button>
      </div>
    </div>
  );
};
