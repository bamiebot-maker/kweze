import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onStartCircle: () => void;
  onOpenVoice: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartCircle, onOpenVoice }) => {
  return (
    <section className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-16">
      {/* Massive Wide Rounded Hero Container (Matches VERTEX Mockup 1 Width & Proportions) */}
      <div className="relative w-full min-h-[620px] sm:min-h-[680px] lg:min-h-[720px] rounded-[36px] sm:rounded-[44px] overflow-hidden shadow-2xl bg-[#091510] border border-forest-800/20 flex flex-col justify-between p-7 sm:p-14 lg:p-20">
        
        {/* Full-bleed Background Image with Authentic Warm Urban Sunlight */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1920&auto=format&fit=crop&q=85"
            alt="African woman with phone in warm urban sunlight"
            className="w-full h-full object-cover object-[70%_25%] opacity-90 brightness-95"
          />
          {/* Subtle multi-stop gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06120D]/95 via-[#081711]/75 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#06120D] via-transparent to-transparent sm:hidden"></div>
        </div>

        {/* Top Tagline Badge (#EveryShopCounts - Translucent Glassmorphism Pill) */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 shadow-sm text-white text-xs font-bold tracking-tight">
            <span>#EveryShopCounts</span>
          </div>

          <button
            onClick={onOpenVoice}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-xs font-bold text-[#D6F830] transition-all"
          >
            <span>🎙️ Wolof • Pidgin • French</span>
          </button>
        </div>

        {/* Hero Content (Wide Layout, Large Imposing Typography) */}
        <div className="relative z-10 max-w-3xl mt-12 sm:mt-16 lg:mt-20">
          <h1 className="text-4xl sm:text-6xl lg:text-[70px] xl:text-[76px] font-black tracking-[-0.035em] text-white leading-[1.05] mb-5">
            Africa’s Most Rewarding{' '}
            <span className="text-[#D6F830] font-black">
              Zero-fee
            </span>{' '}
            Savings Protocol
          </h1>

          <p className="text-base sm:text-lg text-gray-200/90 font-medium max-w-xl leading-relaxed mb-8">
            Earn 2X Sats yield for the first 3 months as a Welcome Bonus. Rotate community pools, hedge against inflation with Bitcoin Lightning, and run your tontine with voice AI.
          </p>

          {/* Primary Action Button (Matches Electric Lime Pill in VERTEX) */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onStartCircle}
              className="w-full sm:w-auto h-14 px-9 rounded-full bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] font-black text-sm uppercase tracking-wider shadow-neon transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Get a Kweze Credit Card</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={onOpenVoice}
              className="w-full sm:w-auto h-14 px-6 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-sm border border-white/20 transition-all flex items-center justify-center space-x-2"
            >
              <span>Test Voice Note</span>
              <span className="text-xs">🎙️</span>
            </button>
          </div>

          {/* Small fine print underneath CTA (Matches VERTEX disclaimer) */}
          <p className="text-[11px] text-gray-300 font-semibold tracking-wide uppercase mt-4">
            Issued on Bitcoin Lightning &amp; Nostr Relays. Non-custodial.
          </p>
        </div>

        {/* Floating Promo Card on Bottom-Right (Matches White Card in Mockup 1 exactly) */}
        <div className="relative sm:absolute sm:bottom-10 sm:right-12 z-20 mt-6 sm:mt-0 max-w-[300px] bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 flex items-start space-x-3 text-gray-900 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-10 h-10 rounded-xl bg-forest-800 text-[#D6F830] flex items-center justify-center flex-shrink-0 shadow-sm font-extrabold text-sm">
            ⚡
          </div>
          <div>
            <h5 className="text-xs font-black text-gray-950 leading-tight">
              Welcome Bonus :
            </h5>
            <p className="text-[11px] text-gray-600 font-medium leading-snug mt-0.5">
              Earn{' '}
              <span className="font-extrabold text-forest-800">2X Cashback</span> in your first 3 months!
            </p>
            <button
              onClick={onStartCircle}
              className="text-[11px] font-black text-forest-800 hover:text-black underline mt-1.5 block cursor-pointer"
            >
              Learn more &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
