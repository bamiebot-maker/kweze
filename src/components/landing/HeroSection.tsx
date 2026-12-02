import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onStartCircle: () => void;
  onOpenVoice: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartCircle, onOpenVoice }) => {
  return (
    <section className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-16">
      {/* Massive Wide Rounded Hero Container */}
      <div className="relative w-full min-h-[640px] sm:min-h-[700px] lg:min-h-[740px] rounded-[36px] sm:rounded-[44px] overflow-hidden shadow-2xl bg-[#091510] border border-forest-800/20 flex flex-col justify-between p-7 sm:p-14 lg:p-20">
        
        {/* Full-bleed Background Image with Authentic Warm Sunlight & Confident Black Woman Entrepreneur */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=1920&auto=format&fit=crop&q=85"
            alt="Confident Black African woman market entrepreneur using her mobile phone in warm sunlight"
            className="w-full h-full object-cover object-[75%_20%] opacity-90 brightness-95"
          />
          {/* Subtle gradient overlays to guarantee perfect text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06120D]/95 via-[#081711]/85 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#06120D] via-transparent to-transparent sm:hidden"></div>
        </div>

        {/* Top Tagline Badges */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 shadow-sm text-white text-xs font-bold tracking-tight">
            <span className="text-[#D6F830]">⭐</span>
            <span>Built on Stellar &amp; Soroban</span>
          </div>

          <button
            onClick={onOpenVoice}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-xs font-bold text-[#D6F830] transition-all cursor-pointer"
          >
            <span>🎙️ Speak in Wolof • Pidgin • French</span>
          </button>
        </div>

        {/* Hero Content (Punchy, Real African Hook on Stellar) */}
        <div className="relative z-10 max-w-2xl xl:max-w-3xl mt-10 sm:mt-14 lg:mt-16">
          <h1 className="text-4xl sm:text-6xl lg:text-[70px] xl:text-[76px] font-black tracking-[-0.035em] text-white leading-[1.04] mb-5">
            Save Together. Beat Inflation.{' '}
            <span className="text-[#D6F830] font-black underline decoration-[#D6F830]/40 underline-offset-8">
              Zero Stolen Pots.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-gray-200/90 font-medium max-w-2xl leading-relaxed mb-8">
            The traditional Tontine, Esusu &amp; Susu you trust—powered by Stellar &amp; Soroban smart contracts. Save in stable Stellar USDC, eliminate treasurer theft, and cash out instantly via Wave, Orange Money &amp; MoneyGram.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onStartCircle}
              className="w-full sm:w-auto h-14 px-9 rounded-full bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] font-black text-sm uppercase tracking-wider shadow-neon transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Start a Stellar Circle</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <button
              onClick={onOpenVoice}
              className="w-full sm:w-auto h-14 px-6 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white font-bold text-sm border border-white/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Test Voice Note</span>
              <span className="text-xs">🎙️</span>
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-300 font-semibold tracking-wide uppercase mt-5">
            <span className="flex items-center space-x-1">
              <span className="text-[#D6F830]">✓</span>
              <span>Deposit via Wave &amp; Orange Money</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <span className="text-[#D6F830]">✓</span>
              <span>100% Non-Custodial Soroban Vault</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1">
              <span className="text-[#D6F830]">✓</span>
              <span>4-Sec Finality • Sub-Cent Fees</span>
            </span>
          </div>
        </div>

        {/* Floating Promo Card on Bottom-Right (stacked cleanly below on tablet/mobile, floating on large desktop) */}
        <div className="relative xl:absolute xl:bottom-12 xl:right-12 z-20 mt-8 xl:mt-0 max-w-[330px] bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 flex items-start space-x-3 text-gray-900 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-10 h-10 rounded-xl bg-forest-800 text-[#D6F830] flex items-center justify-center flex-shrink-0 shadow-sm font-extrabold text-sm">
            ⭐
          </div>
          <div>
            <h5 className="text-xs font-black text-gray-950 leading-tight">
              Stellar USDC Shield Active :
            </h5>
            <p className="text-[11px] text-gray-600 font-medium leading-snug mt-0.5">
              Community funds are held in stable Stellar USDC via Yellow Card &amp; MoneyGram anchors. Your savings never lose purchasing power to local 30% inflation.
            </p>
            <button
              onClick={onStartCircle}
              className="text-[11px] font-black text-forest-800 hover:text-black underline mt-1.5 block cursor-pointer"
            >
              Learn how Soroban secures your pot &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
