import React from 'react';
import { ArrowRight, Smartphone, Zap, ShieldCheck } from 'lucide-react';

interface SpendCashbackSectionProps {
  onLearnRamps: () => void;
}

export const SpendCashbackSection: React.FC<SpendCashbackSectionProps> = ({ onLearnRamps }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Title & Subtitle (Matches "Earn cashback everytime you spend" in Mockup 1) */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-[-0.03em] text-[#0C1E17] leading-tight mb-3">
          Earn Sats yield everytime your circle rotates
        </h2>
        <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
          Wave, Orange Money, OPay, and Bitcoin Lightning — non-custodial savings that just work.
        </p>
      </div>

      {/* Grid of 2 Large Visual Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Wave / Mobile Money Tap (Matches Image 1 Grocery Cash Back Card) */}
        <div className="relative rounded-[32px] overflow-hidden min-h-[380px] bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-between p-8 text-white shadow-card group">
          <img
            src="https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=800&auto=format&fit=crop&q=80"
            alt="Market merchant with mobile POS terminal"
            className="absolute inset-0 w-full h-full object-cover -z-10 brightness-90 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="inline-flex self-start px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
            #Wave &amp; Orange Money Tap
          </div>

          <div>
            <h3 className="text-2xl font-black leading-tight text-white mb-2">
              Instant Mobile Money Ramps
            </h3>
            <p className="text-xs sm:text-sm text-gray-200 font-medium max-w-md mb-4">
              Pay your weekly contribution via Wave instant link or Orange Money USSD. When your jackpot round matures, Sats disburse straight to your phone.
            </p>
            <button
              onClick={onLearnRamps}
              className="inline-flex items-center space-x-2 text-xs font-bold text-[#D6F830] hover:text-white transition-colors"
            >
              <span>Explore non-custodial ramps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card 2: Morning Pick-me-up / Daily Susu (Matches Image 3 Morning pick-me-up) */}
        <div className="relative rounded-[32px] overflow-hidden min-h-[380px] bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-between p-8 text-white shadow-card group">
          <img
            src="https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80"
            alt="Coffee in African market morning"
            className="absolute inset-0 w-full h-full object-cover -z-10 brightness-90 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="inline-flex self-start px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-[#D6F830] shadow-sm">
            #Daily Micro-Susu
          </div>

          <div>
            <h3 className="text-2xl font-black leading-tight text-white mb-2">
              Your daily trade deposits pay off
            </h3>
            <p className="text-xs sm:text-sm text-gray-200 font-medium max-w-md mb-4">
              Save as little as 500 CFA or 1,000 Naira a day. AI automatically reconciles your ledger, and your pool generates real Sats yield.
            </p>
            <button
              onClick={onLearnRamps}
              className="inline-flex items-center space-x-2 text-xs font-bold text-[#D6F830] hover:text-white transition-colors"
            >
              <span>View Daily Susu mode</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
