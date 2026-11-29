import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SpendCashbackSectionProps {
  onLearnRamps: () => void;
}

export const SpendCashbackSection: React.FC<SpendCashbackSectionProps> = ({ onLearnRamps }) => {
  return (
    <section className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
      {/* Title & Subtitle (Matches "Earn cashback everytime you spend" in VERTEX Mockup 1) */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-4">
          Earn cashback everytime you spend
        </h2>
        <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
          Groceries, Apple/Google Pay, Wave, Orange Money, and everything else — cash back that just works.
        </p>
      </div>

      {/* Grid of 2 Large Visual Feature Cards (Expansive, Wide Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1: Wave / Mobile Money Tap (Matches Image 1 Grocery Cash Back Card) */}
        <div className="relative rounded-[36px] overflow-hidden min-h-[420px] bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-between p-8 sm:p-12 text-white shadow-card group">
          <img
            src="https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1200&auto=format&fit=crop&q=80"
            alt="Market merchant with mobile POS terminal"
            className="absolute inset-0 w-full h-full object-cover -z-10 brightness-90 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="inline-flex self-start px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
            #Grocery cash back
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-black leading-tight text-white mb-2">
              Instant Groceries &amp; Mobile Ramps
            </h3>
            <p className="text-sm sm:text-base text-gray-200 font-medium max-w-lg mb-4">
              Pay your daily shopping or community contribution via Wave, Orange Money, or card tap. Sats cash out straight to your account.
            </p>
            <button
              onClick={onLearnRamps}
              className="inline-flex items-center space-x-2 text-sm font-bold text-[#D6F830] hover:text-white transition-colors"
            >
              <span>Explore non-custodial ramps</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card 2: Morning Pick-me-up (Matches Image 3 Morning pick-me-up) */}
        <div className="relative rounded-[36px] overflow-hidden min-h-[420px] bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-between p-8 sm:p-12 text-white shadow-card group">
          <img
            src="https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1200&auto=format&fit=crop&q=80"
            alt="Coffee in morning"
            className="absolute inset-0 w-full h-full object-cover -z-10 brightness-90 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="inline-flex self-start px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-[#D6F830] shadow-sm">
            #EveryShopCounts
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-black leading-tight text-white mb-2">
              Your morning pick-me-up pays off
            </h3>
            <p className="text-sm sm:text-base text-gray-200 font-medium max-w-lg mb-4">
              Earn 1% back when you grab your daily coffee or snack. Automated ledger tracking and inflation-proof savings.
            </p>
            <button
              onClick={onLearnRamps}
              className="inline-flex items-center space-x-2 text-sm font-bold text-[#D6F830] hover:text-white transition-colors"
            >
              <span>View rewards breakdown</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
