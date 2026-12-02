import React from 'react';
import { TopBanner } from './TopBanner';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { CirclesDirectorySection } from './CirclesDirectorySection';
import { CompareSection } from './CompareSection';
import { SpendCashbackSection } from './SpendCashbackSection';
import { FloatingCardsSection } from './FloatingCardsSection';
import { BenefitsSection } from './BenefitsSection';
import { ReviewsSection } from './ReviewsSection';
import { SecuritySection } from './SecuritySection';
import { ContactFaqSection } from './ContactFaqSection';
import { FooterSection } from './FooterSection';

interface LandingPageProps {
  onApplyNow: () => void;
  onOpenVoice: () => void;
  onOpenInspector: () => void;
  activeCurrency: 'XOF' | 'NGN' | 'USDC' | 'SATS';
  onChangeCurrency: (curr: 'XOF' | 'NGN' | 'USDC' | 'SATS') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onApplyNow,
  onOpenVoice,
  onOpenInspector,
  activeCurrency,
  onChangeCurrency,
}) => {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-white text-[#111A14] flex flex-col font-sans selection:bg-[#D6F830] selection:text-[#0C231E] scroll-smooth">
      {/* 1. Top Announcement Bar */}
      <TopBanner onLearnMore={onApplyNow} />

      {/* 2. Main Navbar with Public Links Only */}
      <Navbar
        onApplyNow={onApplyNow}
        activeCurrency={activeCurrency}
        onChangeCurrency={onChangeCurrency}
      />

      {/* 3. Hero Section */}
      <HeroSection
        onStartCircle={onApplyNow}
        onOpenVoice={onOpenVoice}
      />

      {/* 4. Circles Directory */}
      <CirclesDirectorySection onJoinCircle={onApplyNow} />

      {/* 5. Compare Section */}
      <CompareSection />

      {/* 6. Spend & Daily Susu Ramps */}
      <SpendCashbackSection onLearnRamps={onApplyNow} />

      {/* 7. 3 Floating Metallic Cards Showcase */}
      <FloatingCardsSection onExplore={onApplyNow} />

      {/* 8. Benefits & Product Tiers */}
      <BenefitsSection
        onStartCircle={onApplyNow}
        onOpenVoice={onOpenVoice}
        onOpenInspector={onOpenInspector}
      />

      {/* 9. Community Stories & Reviews */}
      <ReviewsSection />

      {/* 10. Security Architecture */}
      <SecuritySection onOpenInspector={onOpenInspector} />

      {/* 11. FAQ & Regional Community Hub Contacts */}
      <ContactFaqSection />

      {/* 12. Clean Production Footer */}
      <FooterSection
        onOpenInspector={onOpenInspector}
        onLaunchApp={onApplyNow}
      />
    </div>
  );
};
