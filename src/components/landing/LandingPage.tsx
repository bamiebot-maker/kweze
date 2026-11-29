import React from 'react';
import { TopBanner } from './TopBanner';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { SpendCashbackSection } from './SpendCashbackSection';
import { FloatingCardsSection } from './FloatingCardsSection';
import { BenefitsSection } from './BenefitsSection';
import { FooterSection } from './FooterSection';

interface LandingPageProps {
  onApplyNow: () => void;
  onOpenVoice: () => void;
  onOpenInspector: () => void;
  activeCurrency: 'XOF' | 'NGN' | 'SATS';
  onChangeCurrency: (curr: 'XOF' | 'NGN' | 'SATS') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onApplyNow,
  onOpenVoice,
  onOpenInspector,
  activeCurrency,
  onChangeCurrency,
}) => {
  return (
    <div className="min-h-screen bg-white text-[#111A14] flex flex-col font-sans selection:bg-[#D6F830] selection:text-[#0C231E]">
      {/* Top Banner (Slim Lime Strip Matching VERTEX) */}
      <TopBanner onLearnMore={onApplyNow} />

      {/* Main Navbar (Matching VERTEX) */}
      <Navbar
        onApplyNow={onApplyNow}
        activeCurrency={activeCurrency}
        onChangeCurrency={onChangeCurrency}
      />

      {/* Main Hero Section (Wide, Expansive, High-Resolution Matching VERTEX) */}
      <HeroSection
        onStartCircle={onApplyNow}
        onOpenVoice={onOpenVoice}
      />

      {/* Section 2: "Earn cashback everytime you spend" (Matches VERTEX Mockup 1 Bottom) */}
      <SpendCashbackSection onLearnRamps={onApplyNow} />

      {/* Section 3: 3 Floating Metallic Cards Showcase (Matches VERTEX Mockup 2) */}
      <FloatingCardsSection onExplore={onApplyNow} />

      {/* Section 4: Benefits & Upgrade Card (Matches VERTEX Mockup 3) */}
      <BenefitsSection
        onStartCircle={onApplyNow}
        onOpenVoice={onOpenVoice}
        onOpenInspector={onOpenInspector}
      />

      {/* Clean Production Footer */}
      <FooterSection
        onOpenInspector={onOpenInspector}
        onLaunchApp={onApplyNow}
      />
    </div>
  );
};
