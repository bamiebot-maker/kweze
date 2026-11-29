import React from 'react';
import { Sparkles, ShieldCheck, Smartphone, Mic, Lock, TrendingUp } from 'lucide-react';

interface BenefitsSectionProps {
  onStartCircle: () => void;
  onOpenVoice: () => void;
  onOpenInspector: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({
  onStartCircle,
  onOpenVoice,
  onOpenInspector,
}) => {
  return (
    <section id="benefits" className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
      {/* Headline */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
          Tailored For Real Economies on Stellar
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-4">
          Built For The Way Africa Builds Wealth
        </h2>
        <p className="text-base sm:text-lg text-gray-600 font-medium">
          Whether you run a 15-member wholesale guild at Sandaga or save 500 CFA daily from your vegetable stall, Kweze replaces fragile paper ledgers with Stellar's Soroban smart contract guarantees.
        </p>
      </div>

      {/* Flagship Side-by-Side Savings Tiers on Stellar */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <h3 className="text-3xl sm:text-4xl font-black text-[#0C1E17] tracking-tight">
            Two Powerful Modes. One Sovereign Standard.
          </h3>
          <p className="text-sm sm:text-base text-gray-500 font-medium mt-1">
            Pick the circle structure that matches your community's contribution frequency and liquidity scale on Stellar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Dark Forest Green - Merchant Guilds & High-Value Ajo */}
          <div className="rounded-[40px] bg-[#0C231E] p-9 sm:p-14 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group min-h-[380px]">
            <div className="relative z-10 mb-8">
              <span className="text-xs font-bold text-[#D6F830] uppercase tracking-wider block mb-3">
                High-Value Cooperatives on Stellar
              </span>
              <h4 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
                Wholesale Guilds &amp; Trade Ajo
              </h4>
              <p className="text-base text-gray-300 font-medium leading-relaxed max-w-md">
                For trade unions, electronics importers, and diaspora pools saving 5M to 50M CFA. Soroban smart contract escrow, Garant co-signing, and automated USDC payouts protect every vendor on-chain.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-8 border-t border-white/10">
              <button
                onClick={onStartCircle}
                className="h-12 px-6 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Start Wholesale Circle
              </button>
              <Sparkles className="w-6 h-6 text-[#D6F830]" />
            </div>
          </div>

          {/* Card 2: Electric Lime Green - Daily Susu & Micro-Savers */}
          <div className="rounded-[40px] bg-[#D6F830] p-9 sm:p-14 text-[#0C231E] shadow-xl flex flex-col justify-between relative overflow-hidden group min-h-[380px]">
            <div className="relative z-10 mb-8">
              <span className="text-xs font-black text-[#0C231E]/75 uppercase tracking-wider block mb-3">
                Grassroots Micro-Savers on Stellar
              </span>
              <h4 className="text-3xl sm:text-4xl font-black text-[#0C231E] leading-tight mb-4">
                Daily Susu &amp; Market Tontines
              </h4>
              <p className="text-base text-[#0C231E]/80 font-bold leading-relaxed max-w-md">
                For market stall vendors, drivers, and informal artisans. Deposit 500 CFA or ₦1,000 daily via USSD or Wave, check balances by Voice in Wolof or Pidgin, and cash out with zero bank queues via Yellow Card anchors.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-8 border-t border-[#0C231E]/15">
              <button
                onClick={onStartCircle}
                className="h-12 px-6 rounded-full bg-[#0C231E] hover:bg-[#071713] text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Start Daily Susu
              </button>
              <span className="text-2xl font-black">⭐ KWEZE</span>
            </div>
          </div>
        </div>
      </div>

      {/* The 4 Sovereign Guarantees on Stellar */}
      <div className="pt-4">
        <div className="text-center mb-10">
          <h3 className="text-3xl sm:text-4xl font-black text-[#0C1E17] tracking-tight">
            The 4 Sovereign Guarantees on Stellar
          </h3>
          <p className="text-sm sm:text-base text-gray-500 font-medium mt-1">
            Engineered specifically to solve the core failure modes of informal African community finance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Benefit 1: Voice AI */}
          <div className="bg-[#EDF9D6] border border-[#DEEFBF] rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[230px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-forest-800 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              🎙️
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">Oral-First Voice AI</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                Speak in Wolof, Nigerian Pidgin, French, or English. Confirm payments and hear balances without forms or seed phrases.
              </p>
            </div>
          </div>

          {/* Benefit 2: Zero Custodial Risk (Soroban) */}
          <div className="bg-[#E4F5F8] border border-[#CDEAEF] rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[230px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-forest-800 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              🔒
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">Soroban Smart Escrow</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                No treasurer holds the physical cash box under their bed. Funds lock in Soroban smart contracts and disburse automatically.
              </p>
            </div>
          </div>

          {/* Benefit 3: Inflation Shield (Stellar USDC) */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[230px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-emerald-600 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              🛡️
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">Stable USDC Shield</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                Stored in 1:1 backed Stellar USDC. Round 10 winners receive full purchasing power with zero crypto crash risk.
              </p>
            </div>
          </div>

          {/* Benefit 4: Instant Mobile Ramps & Sub-Cent Fees */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[230px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-blue-600 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              ⚡
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">4-Sec Rails &amp; Sub-Cent Fees</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                Cost is only 0.00001 XLM ($0.000001). Instant Wave, Orange Money, and MoneyGram physical cash-out.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
