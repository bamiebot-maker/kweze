import React, { useState } from 'react';
import { ArrowRight, Volume2, Globe, ShieldCheck, Smartphone, Lock } from 'lucide-react';
import { Dialect } from '../types';
import { speakLocalAudio } from '../services/voiceAi';

interface OnboardingViewProps {
  onComplete: (phone: string, pin: string) => void;
  selectedDialect: Dialect;
  onSelectDialect: (dialect: Dialect) => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({
  onComplete,
  selectedDialect,
  onSelectDialect,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [phone, setPhone] = useState('+221 77 452 8901');
  const [pin, setPin] = useState('4290');
  const [pinError, setPinError] = useState<string | null>(null);

  const dialects: { id: Dialect; label: string; flag: string; greeting: string }[] = [
    { id: 'wolof', label: 'Wolof', flag: '🇸🇳', greeting: 'Dalal ak jàmm! Save together safely.' },
    { id: 'pidgin', label: 'Pidgin', flag: '🇳🇬', greeting: 'Welcome! Your guild money dey safe.' },
    { id: 'french', label: 'Français', flag: '🇫🇷', greeting: 'Bienvenue! Votre tontine protégée.' },
    { id: 'english', label: 'English', flag: '🇬🇧', greeting: 'Welcome to Kweze! Zero lost pots.' },
    { id: 'swahili', label: 'Kiswahili', flag: '🇰🇪', greeting: 'Karibu Kweze! Akiba yako iko salama.' },
  ];

  const slides = [
    {
      title: 'Save Together. Zero Stolen Pots.',
      subtitle:
        'You were invited by Fatou Sène to Marché Sandaga Fabric Circle. Pool weekly with market friends in a shared digital safe.',
      image:
        'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=800&auto=format&fit=crop&q=80',
      badge: 'Guild Invite',
    },
    {
      title: 'Pay With Wave. Fair Cowrie Turns.',
      subtitle:
        'Tap one Cowrie Shell before Week 1 for a fair turn. Pay weekly via Wave, Orange Money, or OPay with zero inflation loss.',
      image:
        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&auto=format&fit=crop&q=80',
      badge: 'Instant Cash In & Out',
    },
    {
      title: 'Join With Your Phone Number',
      subtitle:
        'No forms or secret words to write down. Enter your mobile money number and choose a 4-digit PIN.',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
      badge: 'Ready in 10 Seconds',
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
    setPinError(null);
    if (activeSlide < slides.length - 1) {
      setActiveSlide(activeSlide + 1);
      return;
    }

    if (!phone.trim() || pin.trim().length !== 4) {
      setPinError('Please enter your mobile number and a 4-digit PIN.');
      return;
    }
    onComplete(phone.trim(), pin.trim());
  };

  return (
    <div className="flex-1 w-full min-w-0 flex flex-col justify-between p-5 bg-[#F6F7F0] select-none min-h-full">
      {/* Top Content Stack: Photo + Text + Controls tightly grouped with zero awkward void */}
      <div className="w-full flex flex-col">
        {/* Hero Portrait Container */}
        <div className="relative w-full h-[290px] sm:h-[310px] rounded-3xl overflow-hidden shadow-soft mb-5 bg-forest-900 flex-shrink-0">
          <img
            src={currentSlide.image}
            alt="Black African woman entrepreneur using Kweze"
            className="w-full h-full object-cover object-top transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

          <div className="absolute top-3.5 left-3.5 bg-forest-900/85 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1.5 border border-white/15">
            <ShieldCheck className="w-3.5 h-3.5 text-lime-neon" />
            <span className="text-[11px] font-bold text-white">{currentSlide.badge}</span>
          </div>

          <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1.5 shadow-sm">
            <Globe className="w-3.5 h-3.5 text-forest-800" />
            <span className="text-xs font-bold text-forest-800">
              {currentDialect.flag} {currentDialect.label}
            </span>
          </div>

          <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
            <span className="text-[10px] font-bold uppercase tracking-wider text-lime-neon block">
              Marché Sandaga Fabric Circle • 500,000 CFA Pot
            </span>
          </div>
        </div>

        {/* Title & Subtitle */}
        <div className="text-center px-1 mb-4">
          <h1 className="text-[24px] leading-[30px] font-extrabold text-[#111A14] tracking-tight mb-2">
            {currentSlide.title}
          </h1>
          <p className="text-sm leading-relaxed text-[#5B6356] font-medium max-w-[340px] mx-auto">
            {currentSlide.subtitle}
          </p>
        </div>

        {/* Step Controls */}
        {activeSlide < 2 ? (
          <div className="flex flex-col items-center space-y-3">
            <div className="w-full flex items-center justify-center gap-1.5 flex-wrap">
              {dialects.map((d) => (
                <button
                  key={d.id}
                  onClick={() => handleSelectDialect(d.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-1 transition-all cursor-pointer ${
                    selectedDialect === d.id
                      ? 'bg-forest-800 text-lime-neon shadow-sm'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <span>{d.flag}</span>
                  <span>{d.label}</span>
                  {selectedDialect === d.id && <Volume2 className="w-3 h-3 ml-0.5 text-lime-neon" />}
                </button>
              ))}
            </div>

            <button
              onClick={() => speakLocalAudio(currentDialect.greeting, selectedDialect)}
              className="text-xs text-forest-800 bg-lime-subtle/90 hover:bg-lime-subtle px-4 py-2 rounded-full font-bold flex items-center space-x-1.5 cursor-pointer transition-colors"
            >
              <span>🎙️</span>
              <span>{currentDialect.greeting}</span>
            </button>
          </div>
        ) : (
          <div className="w-full space-y-2.5 text-left">
            <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-soft">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center space-x-1 mb-1">
                <Smartphone className="w-3 h-3 text-forest-800" />
                <span>Your Mobile / Wave Number</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full text-sm font-extrabold text-gray-900 bg-transparent focus:outline-none"
              />
            </div>

            <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-soft">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center space-x-1 mb-1">
                <Lock className="w-3 h-3 text-forest-800" />
                <span>4-Digit Safe PIN</span>
              </label>
              <input
                type="password"
                maxLength={4}
                inputMode="numeric"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full text-sm font-extrabold text-gray-900 tracking-widest bg-transparent focus:outline-none"
              />
            </div>

            {pinError && (
              <p className="text-xs font-bold text-red-600 text-center">{pinError}</p>
            )}
          </div>
        )}
      </div>

      {/* Bottom Anchored Footer: Pagination Dots + Next Button pinned neatly at the bottom */}
      <div className="mt-auto pt-4 pb-1 space-y-3">
        <div className="flex items-center justify-center space-x-1.5">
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

        <button
          onClick={handleNext}
          className="w-full h-14 bg-forest-800 hover:bg-forest-900 active:scale-[0.98] text-white rounded-full font-bold text-base flex items-center justify-center space-x-2 shadow-card transition-all cursor-pointer"
        >
          <span>{activeSlide === slides.length - 1 ? 'Enter My Market Safe' : 'Next'}</span>
          <ArrowRight className="w-4 h-4 text-lime-neon" />
        </button>

        {activeSlide < slides.length - 1 && (
          <button
            onClick={() => onComplete(phone, pin)}
            className="w-full py-1 text-xs font-bold text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            Skip Intro &amp; Enter Circle
          </button>
        )}
      </div>
    </div>
  );
};
