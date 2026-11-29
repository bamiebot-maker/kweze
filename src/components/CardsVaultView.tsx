import React from 'react';
import { Sparkles, ShieldCheck, ArrowDownLeft, ArrowUpRight, Copy, Check, ExternalLink, QrCode } from 'lucide-react';
import { Circle } from '../types';

interface CardsVaultViewProps {
  circles: Circle[];
  onOpenRamp: (mode: 'deposit' | 'withdraw') => void;
}

export const CardsVaultView: React.FC<CardsVaultViewProps> = ({ circles, onOpenRamp }) => {
  const [copied, setCopied] = React.useState(false);
  const sampleStellarAddress = 'GD3K7WEZE4TONTINE8SOROBAN9ANCHOR2ESCROW1AFRICA';

  const handleCopy = () => {
    navigator.clipboard?.writeText(sampleStellarAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F6F7F0] px-5 pt-3 pb-24 select-none">
      <div className="mb-4">
        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
          Cards &amp; Sovereign Vault
        </h3>
        <span className="text-xs font-medium text-gray-500">
          Stellar Soroban Escrow &amp; Anchor Balances
        </span>
      </div>

      {/* Main Stellar Card (Forest Green & Electric Lime) */}
      <div className="w-full rounded-3xl bg-forest-800 p-5 shadow-card text-white mb-5 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-lime-neon/20 flex items-center justify-center text-lime-neon">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-lime-neon uppercase tracking-wider block">
                Stellar USDC Vault
              </span>
              <span className="text-[10px] text-gray-300">Soroban Smart Escrow</span>
            </div>
          </div>
          <span className="bg-lime-neon text-forest-900 text-[10px] font-black px-2.5 py-0.5 rounded-full">
            4-SEC SETTLED
          </span>
        </div>

        <div className="mb-4">
          <span className="text-xs text-gray-300 font-medium">Available Balance</span>
          <h2 className="text-3xl font-black text-white tracking-tight">$1,250.00 USDC</h2>
          <span className="text-xs font-bold text-lime-neon">≈ 762,500 CFA • Zero Devaluation</span>
        </div>

        {/* Stellar Public Key Bar */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 flex items-center justify-between border border-white/10 text-xs">
          <span className="text-gray-200 font-mono text-[11px] truncate max-w-[240px]">
            ⭐ {sampleStellarAddress.slice(0, 16)}...{sampleStellarAddress.slice(-6)}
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

      {/* Quick Vault Actions via Yellow Card & MoneyGram */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <button
          onClick={() => onOpenRamp('deposit')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-2 shadow-sm font-bold text-xs text-gray-900 cursor-pointer"
        >
          <ArrowDownLeft className="w-4 h-4 text-forest-700" />
          <span>Top Up (Wave/OPay)</span>
        </button>

        <button
          onClick={() => onOpenRamp('withdraw')}
          className="h-12 bg-white hover:bg-gray-50 active:scale-95 border border-gray-200/80 rounded-2xl flex items-center justify-center space-x-2 shadow-sm font-bold text-xs text-gray-900 cursor-pointer"
        >
          <ArrowUpRight className="w-4 h-4 text-forest-700" />
          <span>Cash Out (MoneyGram)</span>
        </button>
      </div>

      {/* Security Bonds Active on Soroban */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-full bg-forest-100 flex items-center justify-center text-forest-800">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-gray-900">
              Upfront Security Bond (Soroban)
            </h4>
          </div>
          <span className="text-xs font-extrabold text-forest-800 bg-forest-100 px-2.5 py-0.5 rounded-full">
            Locked
          </span>
        </div>
        <p className="text-xs text-gray-600 mb-2 leading-relaxed">
          50,000 CFA ($81.96 USDC) is locked in Soroban escrow as your collateral for Marché Sandaga Fabric Tontine. Automatically refunded upon cycle completion!
        </p>
        <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-100">
          <span>Release Date: Dec 16, 2026</span>
          <span className="font-bold text-forest-900">100% Non-Custodial</span>
        </div>
      </div>
    </div>
  );
};
