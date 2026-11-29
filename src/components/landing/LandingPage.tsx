import React from 'react';
import { TopBanner } from './TopBanner';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { SpendCashbackSection } from './SpendCashbackSection';
import { FloatingCardsSection } from './FloatingCardsSection';
import { BenefitsSection } from './BenefitsSection';
import { FooterSection } from './FooterSection';
import { Smartphone, Sparkles, Zap, Radio } from 'lucide-react';

interface LandingPageProps {
  onLaunchApp: () => void;
  onOpenVoice: () => void;
  onOpenInspector: () => void;
  activeCurrency: 'XOF' | 'NGN' | 'SATS';
  onChangeCurrency: (curr: 'XOF' | 'NGN' | 'SATS') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onLaunchApp,
  onOpenVoice,
  onOpenInspector,
  activeCurrency,
  onChangeCurrency,
}) => {
  return (
    <div className="min-h-screen bg-white text-[#111A14] flex flex-col font-sans selection:bg-[#D6F830] selection:text-[#0C231E]">
      {/* Top Banner (Matches Lime Strip in Mockup) */}
      <TopBanner onLearnMore={onLaunchApp} />

      {/* Main Navbar */}
      <Navbar
        onLaunchApp={onLaunchApp}
        onOpenInspector={onOpenInspector}
        activeCurrency={activeCurrency}
        onChangeCurrency={onChangeCurrency}
      />

      {/* Main Hero Section (Matches Mockup 1) */}
      <HeroSection
        onStartCircle={onLaunchApp}
        onOpenVoice={onOpenVoice}
      />

      {/* Section 2: "Earn cashback everytime you spend" (Matches Mockup 1 Bottom) */}
      <SpendCashbackSection onLearnRamps={onLaunchApp} />

      {/* Section 3: 3 Floating Metallic Cards Showcase (Matches Mockup 2) */}
      <FloatingCardsSection onExplore={onLaunchApp} />

      {/* Section 4: Benefits & Upgrade Card (Matches Mockup 3) */}
      <BenefitsSection
        onStartCircle={onLaunchApp}
        onOpenVoice={onOpenVoice}
        onOpenInspector={onOpenInspector}
      />

      {/* Footer */}
      <FooterSection
        onOpenInspector={onOpenInspector}
        onLaunchApp={onLaunchApp}
      />

      {/* Persistent Floating Quick Launch Pill (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center space-x-2">
        <button
          onClick={onOpenInspector}
          className="hidden md:flex items-center space-x-1.5 px-4 py-2.5 rounded-full bg-[#0C231E] hover:bg-[#071713] text-white text-xs font-bold shadow-xl border border-white/20 transition-all hover:scale-105"
        >
          <Radio className="w-3.5 h-3.5 text-[#D6F830] animate-pulse" />
          <span>Protocol Inspector</span>
        </button>

        <button
          onClick={onLaunchApp}
          className="h-13 px-5 py-3 rounded-full bg-[#D6F830] hover:bg-[#C5E824] active:scale-95 text-[#0C231E] font-black text-xs uppercase tracking-wider shadow-neon border-2 border-white flex items-center space-x-2 transition-all hover:scale-105"
        >
          <Smartphone className="w-4 h-4 stroke-[2.5]" />
          <span>Open Mobile App</span>
          <span className="w-2 h-2 rounded-full bg-forest-900 animate-ping"></span>
        </button>
      </div>
    </div>
  );
};
