import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onStartCircle: () => void;
  onOpenVoice: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartCircle, onOpenVoice }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
      {/* Large Rounded Hero Container with Deep Photographic Background (Matches Mockup 1) */}
      <div className="relative w-full min-h-[580px] sm:min-h-[640px] rounded-[36px] sm:rounded-[44px] overflow-hidden shadow-2xl bg-[#0B1A15] border border-forest-800/30 flex flex-col justify-between p-6 sm:p-12 lg:p-16">
        
        {/* Background Image with Rich Gradients & Warm Urban Sunlight */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1600&auto=format&fit=crop&q=85"
            alt="African woman with phone in warm sunlight"
            className="w-full h-full object-cover object-[70%_20%] opacity-85 brightness-95"
          />
          {/* Subtle multi-stop gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#07130F]/95 via-[#0A1A14]/75 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#07130F] via-transparent to-transparent sm:hidden"></div>
        </div>

        {/* Top Tagline Badge (Translucent Rounded Pill - Matches #EveryShopCounts in Mockup) */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 shadow-sm text-white text-xs font-bold tracking-tight">
            <span className="text-[#D6F830]">#</span>
            <span>EverySatoshiCounts</span>
          </div>

          <button
            onClick={onOpenVoice}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-xs font-bold text-[#D6F830] transition-all"
          >
            <span>🎙️ Wolof • Pidgin • French</span>
          </button>
        </div>

        {/* Center / Bottom Hero Content */}
        <div className="relative z-10 max-w-2xl mt-12 sm:mt-16">
          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-black tracking-[-0.035em] text-white leading-[1.08] mb-4">
            Africa’s Most Rewarding{' '}
            <span className="text-[#D6F830] font-black underline decoration-[#D6F830]/40 underline-offset-4">
              Zero-fee
            </span>{' '}
            Savings Protocol
          </h1>

          <p className="text-base sm:text-lg text-gray-200/90 font-medium max-w-xl leading-relaxed mb-8">
            Rotate community pools, hedge against currency devaluation with Bitcoin Lightning, and run your tontine with voice AI.
          </p>

          {/* Primary Action Button (Matches Electric Lime Pill in Mockup) */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onStartCircle}
              className="w-full sm:w-auto h-14 px-8 rounded-full bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] font-black text-sm uppercase tracking-wider shadow-neon transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Get a Kweze Circle</span>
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

          {/* Fine print disclaimer underneath CTA */}
          <p className="text-[11px] text-gray-300 font-semibold tracking-wide uppercase mt-4">
            Secured by Bitcoin Lightning &amp; Nostr Relays. Non-custodial.
          </p>
        </div>

        {/* Floating Promo Card on Bottom-Right (Matches the White Card in Mockup 1) */}
        <div className="relative sm:absolute sm:bottom-8 sm:right-8 z-20 mt-6 sm:mt-0 max-w-[280px] bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 flex items-start space-x-3 text-gray-900 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-10 h-10 rounded-xl bg-forest-800 text-[#D6F830] flex items-center justify-center flex-shrink-0 shadow-sm font-extrabold text-sm">
            ⚡
          </div>
          <div>
            <h5 className="text-xs font-black text-gray-950 leading-tight">
              Welcome Bonus:
            </h5>
            <p className="text-[11px] text-gray-600 font-medium leading-snug mt-0.5">
              Lock your Security Bond &amp; earn{' '}
              <span className="font-extrabold text-forest-800">2X Sats yield</span> in your first 3 months!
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
