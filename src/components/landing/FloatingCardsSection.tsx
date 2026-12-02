import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FloatingCardsSectionProps {
  onExplore: () => void;
}

export const FloatingCardsSection: React.FC<FloatingCardsSectionProps> = ({ onExplore }) => {
  return (
    <section className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-24 overflow-hidden">
      {/* 3 Floating Metallic Cards Showcase */}
      <div className="w-full flex flex-col items-center">
        {/* Responsive 3 Overlapping Tilted Cards — centered cleanly on all viewports */}
        <div className="relative w-full max-w-[760px] h-[270px] sm:h-[380px] flex items-center justify-center mb-10 select-none">
          {/* Card 1: White Pearl Textured Card (Left, tilted -12deg) */}
          <div className="absolute left-0 sm:left-8 top-4 w-[185px] sm:w-[270px] h-[120px] sm:h-[170px] rounded-2xl bg-gradient-to-br from-white via-[#F5F6EE] to-[#E5E8DC] p-3.5 sm:p-5 shadow-2xl border border-white/60 -rotate-[12deg] hover:-rotate-[8deg] transition-transform duration-300 flex flex-col justify-between text-gray-900 z-10">
            <div className="flex items-center justify-between">
              <span className="text-[8px] sm:text-[10px] font-black tracking-wider uppercase opacity-70 truncate">
                SANDAGA TONTINE
              </span>
              <span className="text-[10px] sm:text-xs font-black text-forest-900">KWEZE</span>
            </div>
            <div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-500 block">Round 4 / 10</span>
              <h4 className="text-sm sm:text-lg font-black text-gray-950">500,000 CFA</h4>
            </div>
            <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-gray-500 border-t border-gray-200/60 pt-1">
              <span className="truncate">Mama Aissatou</span>
              <span className="font-bold text-emerald-700">Wave ✓</span>
            </div>
          </div>

          {/* Card 2: Deep Teal / Forest Card (Center, tilted -2deg) */}
          <div className="relative w-[205px] sm:w-[290px] h-[135px] sm:h-[180px] rounded-2xl bg-gradient-to-br from-[#103E33] via-[#0C2D24] to-[#071D17] p-4 sm:p-5 shadow-2xl border border-teal-500/30 -rotate-[2deg] hover:rotate-0 transition-transform duration-300 flex flex-col justify-between text-white z-20">
            <div className="flex items-center justify-between">
              <span className="text-[8px] sm:text-[10px] font-black tracking-wider uppercase text-[#D6F830] truncate">
                LOCKED SAFE
              </span>
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D6F830]" />
            </div>
            <div>
              <span className="text-[9px] sm:text-[10px] font-semibold text-gray-300 block">Stellar USDC Vault</span>
              <h4 className="text-lg sm:text-2xl font-black text-white">$1,250 USDC</h4>
              <span className="text-[9px] sm:text-[11px] font-bold text-[#D6F830] block truncate">
                ≈ 765,000 CFA • Zero Inflation
              </span>
            </div>
            <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-gray-300 border-t border-white/10 pt-1">
              <span>Auto Payout</span>
              <span className="text-[7px] sm:text-[8px] font-black bg-[#D6F830] text-forest-900 px-2 py-0.5 rounded-full">
                NON-CUSTODIAL
              </span>
            </div>
          </div>

          {/* Card 3: Electric Lime Metallic Foil Card (Right, tilted +12deg) */}
          <div className="absolute right-0 sm:right-8 top-8 w-[185px] sm:w-[270px] h-[120px] sm:h-[170px] rounded-2xl bg-gradient-to-br from-[#E2FE45] via-[#D6F830] to-[#BFE31B] p-3.5 sm:p-5 shadow-2xl border border-lime-300 rotate-[12deg] hover:rotate-[8deg] transition-transform duration-300 flex flex-col justify-between text-[#0C231E] z-10">
            <div className="flex items-center justify-between">
              <span className="text-[8px] sm:text-[10px] font-black tracking-wider uppercase opacity-80 truncate">
                LAGOS AJO
              </span>
              <span className="text-[10px] sm:text-xs font-black text-[#0C231E]">KWEZE</span>
            </div>
            <div>
              <span className="text-[9px] sm:text-[10px] font-bold opacity-75 block">Weekly Pot</span>
              <h4 className="text-sm sm:text-lg font-black text-[#0C231E]">₦1,500,000</h4>
            </div>
            <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-bold opacity-80 border-t border-[#0C231E]/15 pt-1">
              <span>Round 5 / 10</span>
              <span className="font-extrabold text-[#0C231E]">Co-Signed ✓</span>
            </div>
          </div>
        </div>

        {/* Section Headline & Copy */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-10 border-t border-gray-200/80">
          <div>
            <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
              Sovereign Community Finance on Stellar
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-[-0.035em] text-[#0C1E17] leading-tight">
              The community vault that opens doors for everyone
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end text-left md:text-right space-y-4">
            <p className="text-base sm:text-lg text-gray-600 font-medium max-w-lg leading-relaxed">
              No collateral deed papers. No invasive bank loan officers. Just your trusted circle, secured by Soroban smart contracts, social key recovery, and sub-cent fees.
            </p>
            <button
              onClick={onExplore}
              className="h-12 px-8 rounded-full bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] font-black text-xs uppercase tracking-wider shadow-md hover:shadow-neon transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>Explore Active Circles</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
