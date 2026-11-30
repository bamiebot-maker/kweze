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
  onOpenAdmin?: () => void;
  activeCurrency: 'XOF' | 'NGN' | 'USDC' | 'SATS';
  onChangeCurrency: (curr: 'XOF' | 'NGN' | 'USDC' | 'SATS') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onApplyNow,
  onOpenVoice,
  onOpenInspector,
  onOpenAdmin,
  activeCurrency,
  onChangeCurrency,
}) => {
  return (
    <div className="min-h-screen bg-white text-[#111A14] flex flex-col font-sans selection:bg-[#D6F830] selection:text-[#0C231E] scroll-smooth">
      {/* 1. Top Announcement Bar */}
      <TopBanner onLearnMore={onApplyNow} />

      {/* 2. Main Navbar with Links to All Pages/Sections */}
      <Navbar
        onApplyNow={onApplyNow}
        onOpenAdmin={onOpenAdmin}
        activeCurrency={activeCurrency}
        onChangeCurrency={onChangeCurrency}
      />

      {/* 3. Hero Section (Expansive, Wide Layout) */}
      <HeroSection
        onStartCircle={onApplyNow}
        onOpenVoice={onOpenVoice}
      />

      {/* 4. Circles Directory (Browse Active Community Circles) */}
      <CirclesDirectorySection onJoinCircle={onApplyNow} />

      {/* 5. Compare Section (Tontine vs Banks vs Kweze Protocol) */}
      <CompareSection />

      {/* 6. Spend & Daily Susu Ramps */}
      <SpendCashbackSection onLearnRamps={onApplyNow} />

      {/* 7. 3 Floating Sovereign Metallic Cards Showcase */}
      <FloatingCardsSection onExplore={onApplyNow} />

      {/* 8. Benefits & Product Tier Upgrades */}
      <BenefitsSection
        onStartCircle={onApplyNow}
        onOpenVoice={onOpenVoice}
        onOpenInspector={onOpenInspector}
      />

      {/* 9. Community Stories & Reviews (Dakar, Lagos, Kumasi) */}
      <ReviewsSection />

      {/* 10. Security Architecture (5-Layer Shield) */}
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
