import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Lock } from 'lucide-react';

interface FloatingCardsSectionProps {
  onExplore: () => void;
}

export const FloatingCardsSection: React.FC<FloatingCardsSectionProps> = ({ onExplore }) => {
  return (
    <section id="circles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      {/* 3 Floating Metallic Cards Showcase (Matches Image 2) */}
      <div className="w-full flex flex-col items-center mb-16">
        
        {/* The 3 Overlapping Tilted Cards */}
        <div className="relative w-full max-w-[650px] h-[340px] sm:h-[400px] flex items-center justify-center mb-8 select-none">
          
          {/* Card 1: White Pearl Textured Card (Left, tilted -15deg) */}
          <div className="absolute left-4 sm:left-12 top-6 w-[210px] sm:w-[260px] h-[130px] sm:h-[160px] rounded-2xl bg-gradient-to-br from-white via-[#F5F6EE] to-[#E5E8DC] p-4 shadow-2xl border border-white/60 -rotate-[14deg] hover:-rotate-[10deg] transition-transform duration-300 flex flex-col justify-between text-gray-900 z-10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-70">
                SANDAGA FABRIC
              </span>
              <span className="text-xs font-black text-forest-900">KWEZE</span>
            </div>
            <div>
              <span className="text-[10px] font-semibold text-gray-500 block">Round 4 / 10</span>
              <h4 className="text-sm sm:text-base font-black text-gray-950">500,000 CFA</h4>
            </div>
            <div className="flex items-center justify-between text-[9px] text-gray-500 border-t border-gray-200/60 pt-1">
              <span>Mama Aissatou</span>
              <div className="flex -space-x-1">
                <span className="w-3.5 h-3.5 rounded-full bg-red-500 opacity-90 inline-block"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 opacity-90 inline-block"></span>
              </div>
            </div>
          </div>

          {/* Card 2: Deep Teal / Forest Card (Center, tilted -3deg) */}
          <div className="absolute center w-[220px] sm:w-[270px] h-[135px] sm:h-[165px] rounded-2xl bg-gradient-to-br from-[#103E33] via-[#0C2D24] to-[#071D17] p-4 shadow-2xl border border-teal-500/30 -rotate-[2deg] hover:rotate-0 transition-transform duration-300 flex flex-col justify-between text-white z-20">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black tracking-widest uppercase text-[#D6F830]">
                LIGHTNING VAULT
              </span>
              <Zap className="w-4 h-4 text-[#D6F830] fill-[#D6F830]" />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-gray-300 block">Sovereign NWC</span>
              <h4 className="text-lg sm:text-xl font-black text-white">185,420 sats</h4>
              <span className="text-[10px] font-bold text-[#D6F830]">≈ $168.50 USD</span>
            </div>
            <div className="flex items-center justify-between text-[9px] text-gray-300 border-t border-white/10 pt-1">
              <span>aissatou@kweze.cash</span>
              <span className="text-[8px] font-black bg-[#D6F830] text-forest-900 px-1.5 py-0.5 rounded-full">
                ACTIVE
              </span>
            </div>
          </div>

          {/* Card 3: Electric Lime Metallic Foil Card (Right, tilted +12deg) */}
          <div className="absolute right-4 sm:right-12 top-10 w-[210px] sm:w-[260px] h-[130px] sm:h-[160px] rounded-2xl bg-gradient-to-br from-[#E2FE45] via-[#D6F830] to-[#BFE31B] p-4 shadow-2xl border border-lime-300 rotate-[12deg] hover:rotate-[8deg] transition-transform duration-300 flex flex-col justify-between text-[#0C231E] z-10">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-80">
                LAGOS TECH AJO
              </span>
              <span className="text-xs font-black text-[#0C231E]">KWEZE</span>
            </div>
            <div>
              <span className="text-[10px] font-bold opacity-75 block">Weekly Pool</span>
              <h4 className="text-sm sm:text-base font-black text-[#0C231E]">₦1,000,000 NGN</h4>
            </div>
            <div className="flex items-center justify-between text-[9px] font-bold opacity-80 border-t border-[#0C231E]/15 pt-1">
              <span>Round 5 / 10</span>
              <div className="flex -space-x-1">
                <span className="w-3.5 h-3.5 rounded-full bg-[#0C231E] opacity-90 inline-block"></span>
                <span className="w-3.5 h-3.5 rounded-full bg-forest-700 opacity-90 inline-block"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Headline & Copy (Matches Mockup 2 Typography & Layout) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-8 border-t border-gray-200/80">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight">
              The sovereign circle that opens doors for everyone
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end text-left md:text-right space-y-4">
            <p className="text-sm sm:text-base text-gray-600 font-medium max-w-md leading-relaxed">
              Ready for a savings system that believes in your community potential? We welcome everyone, regardless of bank credit history or paperwork.
            </p>
            <button
              onClick={onExplore}
              className="h-12 px-7 rounded-full bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] font-black text-xs uppercase tracking-wider shadow-md hover:shadow-neon transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>Get Kweze Circle</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
