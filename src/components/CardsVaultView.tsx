import React from 'react';
import { Zap, ShieldCheck, ArrowDownLeft, ArrowUpRight, Copy, Check, ExternalLink, QrCode } from 'lucide-react';
import { Circle } from '../types';

interface CardsVaultViewProps {
  circles: Circle[];
  onOpenRamp: (mode: 'deposit' | 'withdraw') => void;
}

export const CardsVaultView: React.FC<CardsVaultViewProps> = ({ circles, onOpenRamp }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('aissatou@kweze.cash');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F7F0] px-5 pt-3 pb-24 select-none">
      <div className="mb-4">
        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
          Cards & Sovereign Vault
        </h3>
        <span className="text-xs font-medium text-gray-500">
          Bitcoin Lightning Reserve & Circle Contracts
        </span>
      </div>

      {/* Main Lightning Card (Forest Green) */}
      <div className="w-full rounded-3xl bg-forest-800 p-5 shadow-card text-white mb-5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-lime-neon/20 flex items-center justify-center text-lime-neon">
              <Zap className="w-5 h-5 fill-lime-neon" />
            </div>
            <div>
              <span className="text-xs font-bold text-lime-neon uppercase tracking-wider block">
                Lightning Vault
              </span>
              <span className="text-[10px] text-gray-300">Self-Custodial NWC</span>
            </div>
          </div>
          <span className="bg-lime-neon text-forest-900 text-[10px] font-black px-2.5 py-0.5 rounded-full">
            INSTANT
          </span>
        </div>

        <div className="mb-4">
          <span className="text-xs text-gray-300 font-medium">Available Balance</span>
          <h2 className="text-3xl font-black text-white tracking-tight">185,420 sats</h2>
          <span className="text-xs font-bold text-lime-neon">≈ 251,000 CFA • $168.50 USD</span>
        </div>

        {/* LNURL Address Bar */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 flex items-center justify-between border border-white/10 text-xs">
          <span className="text-gray-200 font-mono text-[11px] truncate">
            ⚡ aissatou@kweze.cash
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 bg-white/20 hover:bg-white/30 px-2 py-1 rounded-lg text-[10px] font-bold text-lime-neon transition-colors"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Quick Vault Actions */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <button
          onClick={() => onOpenRamp('deposit')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-2 shadow-sm font-bold text-xs text-gray-900"
        >
          <ArrowDownLeft className="w-4 h-4 text-forest-700" />
          <span>Deposit Sats</span>
        </button>

        <button
          onClick={() => onOpenRamp('withdraw')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-2 shadow-sm font-bold text-xs text-gray-900"
        >
          <ArrowUpRight className="w-4 h-4 text-forest-700" />
          <span>Withdraw Sats</span>
        </button>
      </div>

      {/* Security Bonds Active */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-full bg-forest-100 flex items-center justify-center text-forest-800">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-gray-900">
              Upfront Security Bond
            </h4>
          </div>
          <span className="text-xs font-extrabold text-forest-800 bg-forest-100 px-2.5 py-0.5 rounded-full">
            Locked
          </span>
        </div>
        <p className="text-xs text-gray-600 mb-2 leading-relaxed">
          50,000 CFA is locked as your skin-in-the-game collateral for Marché Sandaga Circle. Fully refundable upon cycle completion!
        </p>
        <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
          <span>Release Date: Dec 16, 2026</span>
          <span className="font-bold text-forest-900">100% Protected</span>
        </div>
      </div>
    </div>
  );
};
