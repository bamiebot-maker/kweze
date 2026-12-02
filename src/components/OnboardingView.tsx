import React, { useState } from 'react';
import { ArrowRight, Volume2, Globe, ShieldCheck } from 'lucide-react';
import { Dialect } from '../types';
import { speakLocalAudio } from '../services/voiceAi';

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
    { id: 'wolof', label: 'Wolof', flag: '🇸🇳', greeting: 'Dalal ak jàmm ci Kweze! Save together safely.' },
    { id: 'pidgin', label: 'Pidgin', flag: '🇳🇬', greeting: 'Welcome to Kweze! Your guild money dey safe.' },
    { id: 'french', label: 'Français', flag: '🇫🇷', greeting: 'Bienvenue sur Kweze! Votre tontine protégée.' },
    { id: 'english', label: 'English', flag: '🇬🇧', greeting: 'Welcome to Kweze! Zero lost pots.' },
    { id: 'swahili', label: 'Kiswahili', flag: '🇰🇪', greeting: 'Karibu Kweze! Akiba yako iko salama.' },
  ];

  const slides = [
    {
      title: 'Save Together. Zero Stolen Pots.',
      subtitle:
        'Your trusted market tontine, esusu & susu—protected in a shared digital safe that no single person can run away with.',
      image:
        'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=800&auto=format&fit=crop&q=80',
      badge: 'Community Safe',
    },
    {
      title: 'Pay with Wave. Never Lose Value.',
      subtitle:
        'Contribute weekly in CFA or Naira from Wave, Orange Money, or OPay. Your savings stay inflation-protected until your payout turn.',
      image:
        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&auto=format&fit=crop&q=80',
      badge: 'Instant Cash In & Out',
    },
    {
      title: 'Speak Your Language. Fair Turns.',
      subtitle:
        'Use voice notes in Wolof, Pidgin, or French. Every turn is drawn fairly with our Cowrie Shell ballot—never rigged.',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
      badge: 'Voice-First & Fair',
    },
  ];

  const currentSlide = slides[activeSlide];
  const currentDialect = dialects.find((d) => d.id === selectedDialect) || dialects[0];

  const handleSelectDialect = (d: Dialect) => {
    onSelectDialect(d);
    const chosen = dialects.find((item) => item.id === d);
    if (chosen) {
      speakLocalAudio(chosen.greeting, d);
    }
  };

  const handleNext = () => {
    if (activeSlide < slides.length - 1) {
      setActiveSlide(activeSlide + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-5 bg-[#F6F7F0] select-none min-h-full">
      {/* Top Hero Image Container */}
      <div className="relative w-full h-[300px] sm:h-[330px] rounded-3xl overflow-hidden shadow-soft mb-5 bg-forest-900">
        <img
          src={currentSlide.image}
          alt="Confident Black African woman entrepreneur using Kweze"
          className="w-full h-full object-cover object-top transition-all duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

        {/* Top Left Slide Badge */}
        <div className="absolute top-4 left-4 bg-forest-900/85 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center space-x-1.5 border border-white/15">
          <ShieldCheck className="w-3.5 h-3.5 text-lime-neon" />
          <span className="text-[11px] font-bold text-white">{currentSlide.badge}</span>
        </div>

        {/* Dialect floating chip */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center space-x-1.5 shadow-sm">
          <Globe className="w-3.5 h-3.5 text-forest-800" />
          <span className="text-xs font-bold text-forest-800">
            {currentDialect.flag} {currentDialect.label}
          </span>
        </div>
      </div>

      {/* Middle Section: Plain-Language Copy & Dialect Selector */}
      <div className="flex-1 flex flex-col items-center text-center px-1">
        <h1 className="text-[26px] leading-[32px] font-extrabold text-[#111A14] tracking-tight mb-2.5">
          {currentSlide.title}
        </h1>
        <p className="text-sm leading-relaxed text-[#5B6356] font-medium max-w-[330px] mb-4">
          {currentSlide.subtitle}
        </p>

        {/* Dialect Selector Pills */}
        <div className="w-full flex items-center justify-center gap-1.5 flex-wrap mb-3">
          {dialects.map((d) => (
            <button
              key={d.id}
              onClick={() => handleSelectDialect(d.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1 transition-all cursor-pointer ${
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

        {/* Audio Greeting Preview */}
        <button
          onClick={() => speakLocalAudio(currentDialect.greeting, selectedDialect)}
          className="text-[11px] text-forest-800 bg-lime-subtle/90 hover:bg-lime-subtle px-3.5 py-1.5 rounded-full font-bold mb-3 flex items-center space-x-1.5 cursor-pointer transition-colors"
        >
          <span>🎙️</span>
          <span>{currentDialect.greeting}</span>
        </button>

        {/* Pagination Dots */}
        <div className="flex items-center space-x-1.5 my-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                activeSlide === idx ? 'w-6 bg-forest-800' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Section: Primary Action & Quick Skip */}
      <div className="pt-2 space-y-2">
        <button
          onClick={handleNext}
          className="w-full h-14 bg-forest-800 hover:bg-forest-900 active:scale-[0.98] text-white rounded-full font-bold text-base flex items-center justify-center space-x-2 shadow-card transition-all cursor-pointer"
        >
          <span>{activeSlide === slides.length - 1 ? 'Enter My Market Safe' : 'Next'}</span>
          <ArrowRight className="w-4 h-4 text-lime-neon" />
        </button>

        {activeSlide < slides.length - 1 && (
          <button
            onClick={onComplete}
            className="w-full py-1.5 text-xs font-bold text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            Skip Intro &amp; Enter App
          </button>
        )}
      </div>
    </div>
  );
};
