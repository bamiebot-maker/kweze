import React from 'react';
import { Sparkles, ShieldCheck, ArrowDownLeft, ArrowUpRight, Copy, Check } from 'lucide-react';
import { Circle } from '../types';

interface CardsVaultViewProps {
  circles: Circle[];
  totalBalanceCFA: number;
  accountPublicKey: string;
  onOpenRamp: (mode: 'deposit' | 'withdraw') => void;
}

export const CardsVaultView: React.FC<CardsVaultViewProps> = ({
  totalBalanceCFA,
  accountPublicKey,
  onOpenRamp,
}) => {
  const [copied, setCopied] = React.useState(false);
  const protectedUsd = (totalBalanceCFA / 610).toFixed(2);
  const safeId = accountPublicKey || 'GD3K7WEZE4TONTINE8SAFE';

  const handleCopy = () => {
    navigator.clipboard?.writeText(safeId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 w-full min-w-0 overflow-x-hidden flex flex-col bg-[#F6F7F0] px-4 sm:px-5 pt-4 pb-28 select-none">
      <div className="mb-4">
        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
          Community Safe &amp; Deposits
        </h3>
        <span className="text-xs font-medium text-gray-500">
          Your Inflation-Protected Savings &amp; Refundable Safety Deposit
        </span>
      </div>

      {/* Main Protected Safe Card */}
      <div className="w-full rounded-3xl bg-forest-800 p-5 shadow-card text-white mb-5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-lime-neon/20 flex items-center justify-center text-lime-neon">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-lime-neon uppercase tracking-wider block">
                Protected Market Safe
              </span>
              <span className="text-[10px] text-gray-300">Backed 1:1 against inflation</span>
            </div>
          </div>
          <span className="bg-lime-neon text-forest-900 text-[10px] font-black px-2.5 py-0.5 rounded-full">
            INSTANT WAVE
          </span>
        </div>

        <div className="mb-4">
          <span className="text-xs text-gray-300 font-medium">Available Protected Savings</span>
          <h2 className="text-3xl font-black text-white tracking-tight">
            {totalBalanceCFA.toLocaleString()} CFA
          </h2>
          <span className="text-xs font-bold text-lime-neon">
            Equal to ${protectedUsd} USD • Value stays strong
          </span>
        </div>

        {/* Simple Account Reference */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 flex items-center justify-between border border-white/10 text-xs">
          <span className="text-gray-200 font-mono text-[11px] truncate max-w-[230px]">
            Safe ID: {safeId.slice(0, 12)}...{safeId.slice(-6)}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg text-[10px] font-bold text-lime-neon transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <button
          onClick={() => onOpenRamp('deposit')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-2 shadow-sm font-bold text-xs text-gray-900 cursor-pointer"
        >
          <ArrowDownLeft className="w-4 h-4 text-forest-700" />
          <span>Add Money (Wave/OPay)</span>
        </button>

        <button
          onClick={() => onOpenRamp('withdraw')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-2 shadow-sm font-bold text-xs text-gray-900 cursor-pointer"
        >
          <ArrowUpRight className="w-4 h-4 text-forest-700" />
          <span>Withdraw Cash</span>
        </button>
      </div>

      {/* Refundable Safety Deposit Card */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-full bg-forest-100 flex items-center justify-center text-forest-800">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-gray-900">
              Refundable Safety Deposit
            </h4>
          </div>
          <span className="text-xs font-extrabold text-forest-800 bg-forest-100 px-2.5 py-0.5 rounded-full">
            Protected
          </span>
        </div>
        <p className="text-xs text-gray-600 mb-2 leading-relaxed">
          50,000 CFA is safely held as your circle guarantee for Marché Sandaga Fabric Circle. It automatically returns to your Wave wallet on the last day of the cycle.
        </p>
        <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
          <span>Refund Date: Dec 16, 2026</span>
          <span className="font-bold text-forest-900">No one can touch it</span>
        </div>
      </div>

      {/* Plain-language 70/30 Rule Explanation */}
      <div className="bg-[#EDF9D6] rounded-3xl p-4 border border-[#DEEFBF]">
        <h5 className="text-xs font-black text-forest-900 mb-1">
          How Early Payouts Stay Safe (70/30 Rule)
        </h5>
        <p className="text-[11px] text-forest-900/80 leading-relaxed font-medium">
          If you win in Week 1, 2, or 3, you receive 70% cash right away in Wave, and 30% stays in the safe to pay your next weeks automatically—so nobody in the guild ever worries about missed payments!
        </p>
      </div>
    </div>
  );
};
