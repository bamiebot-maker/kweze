import React, { useState } from 'react';
import { ArrowRight, Volume2, Globe } from 'lucide-react';
import { Dialect } from '../types';

interface OnboardingViewProps {
  onComplete: () => void;
  selectedDialect: Dialect;
  onSelectDialect: (dialect: Dialect) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  onComplete,
  selectedDialect,
  onSelectDialect,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const dialects: { id: Dialect; label: string; flag: string; greeting: string }[] = [
    { id: 'wolof', label: 'Wolof', flag: '🇸🇳', greeting: 'Dalal ak jàmm ci Kweze' },
    { id: 'pidgin', label: 'Pidgin', flag: '🇳🇬', greeting: 'Welcome to Kweze' },
    { id: 'french', label: 'Français', flag: '🇫🇷', greeting: 'Bienvenue sur Kweze' },
    { id: 'english', label: 'English', flag: '🇬🇧', greeting: 'Welcome to Kweze' },
    { id: 'swahili', label: 'Kiswahili', flag: '🇰🇪', greeting: 'Karibu Kweze' },
  ];

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-[#F6F7F0] select-none">
      {/* Top Section: Hero Image Container (Matches leftmost screen in mockup) */}
      <div className="relative w-full h-[360px] rounded-3xl overflow-hidden shadow-soft mb-6 bg-forest-900">
        <img
          src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=800&auto=format&fit=crop&q=80"
          alt="Confident Black African woman market entrepreneur using her mobile phone"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

        {/* Dialect selector floating chip */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center space-x-1.5 shadow-sm border border-white/40">
          <Globe className="w-3.5 h-3.5 text-forest-800" />
          <span className="text-xs font-semibold text-forest-800">
            {dialects.find((d) => d.id === selectedDialect)?.flag} {dialects.find((d) => d.id === selectedDialect)?.label}
          </span>
        </div>
      </div>

      {/* Middle Section: Typography & Dialect Selection */}
      <div className="flex-1 flex flex-col items-center text-center px-2">
        <h1 className="text-[28px] leading-[34px] font-extrabold text-[#111A14] tracking-tight mb-3">
          All Your Finances. One Powerful Platform.
        </h1>
        <p className="text-sm leading-relaxed text-[#6E7569] font-medium max-w-[320px] mb-5">
          Save, rotate, and manage your money effortlessly fast, secure, and designed for everyday life.
        </p>

        {/* Dialect Selector Carousel / Pills */}
        <div className="w-full flex items-center justify-center gap-1.5 flex-wrap mb-4">
          {dialects.map((d) => (
            <button
              key={d.id}
              onClick={() => onSelectDialect(d.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1 transition-all ${
                selectedDialect === d.id
                  ? 'bg-forest-800 text-lime-neon shadow-sm scale-105'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              <span>{d.flag}</span>
              <span>{d.label}</span>
              {selectedDialect === d.id && <Volume2 className="w-3 h-3 ml-0.5 text-lime-neon" />}
            </button>
          ))}
        </div>

        {/* Audio Greeting preview */}
        <div className="text-[11px] text-forest-700 bg-lime-subtle/80 px-3 py-1 rounded-full font-medium mb-3">
          🎙️ {dialects.find((d) => d.id === selectedDialect)?.greeting}
        </div>

        {/* Pagination Dots (Matches 3 dots in mockup) */}
        <div className="flex items-center space-x-1.5 my-2">
          <div className="w-5 h-1.5 bg-forest-800 rounded-full transition-all"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        </div>
      </div>

      {/* Bottom Section: Primary Action Button (Matches deep green pill in mockup) */}
      <div className="pt-2">
        <button
          onClick={onComplete}
          className="w-full h-14 bg-forest-800 hover:bg-forest-900 active:scale-[0.98] text-white rounded-full font-bold text-base flex items-center justify-center space-x-2 shadow-card transition-all"
        >
          <span>Next</span>
          <ArrowRight className="w-4 h-4 text-lime-neon" />
        </button>
      </div>
    </div>
  );
};
