import React from 'react';
import { ArrowRight, Smartphone, TrendingUp, ShieldCheck } from 'lucide-react';

interface SpendCashbackSectionProps {
  onLearnRamps: () => void;
}

export const SpendCashbackSection: React.FC<SpendCashbackSectionProps> = ({ onLearnRamps }) => {
  return (
    <section className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
      {/* Title & Subtitle: Authentic African Community Value Prop on Stellar */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
          Everyday Financial Inclusion on Stellar
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-4">
          Save Daily From Your Stall. Cash Out Instantly.
        </h2>
        <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
          Deposit daily trade earnings via Wave, Orange Money, or OPay through Stellar anchors. Your funds stay inflation-proof in Stellar USDC until your payout round arrives.
        </p>
      </div>

      {/* Grid of 2 Large Visual Feature Cards with Authentic Black Women Traders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1: Wave / Mobile Money Payouts via Yellow Card */}
        <div className="relative rounded-[36px] overflow-hidden min-h-[440px] bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-between p-8 sm:p-12 text-white shadow-card group">
          <img
            src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1200&auto=format&fit=crop&q=80"
            alt="Smiling Black African woman merchant managing business transactions on her phone"
            className="absolute inset-0 w-full h-full object-cover -z-10 brightness-90 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="inline-flex self-start px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-[#D6F830] shadow-sm">
            #StellarYellowCardAnchors
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-black leading-tight text-white mb-2">
              Instant Mobile Money In &amp; Out
            </h3>
            <p className="text-sm sm:text-base text-gray-200 font-medium max-w-lg mb-5 leading-relaxed">
              Contribute daily or weekly using your regular Wave, Orange Money, or OPay balance. When your payout turn arrives, the Soroban contract auto-releases your USDC to your mobile wallet in under 4 seconds.
            </p>
            <button
              onClick={onLearnRamps}
              className="inline-flex items-center space-x-2 text-sm font-bold text-[#D6F830] hover:text-white transition-colors cursor-pointer"
            >
              <span>Explore Stellar SEP-24 mobile ramps</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card 2: Daily Susu & Trade Contributions via MoneyGram */}
        <div className="relative rounded-[36px] overflow-hidden min-h-[440px] bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-between p-8 sm:p-12 text-white shadow-card group">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&auto=format&fit=crop&q=80"
            alt="Confident Black African businesswoman and guild leader at her market store"
            className="absolute inset-0 w-full h-full object-cover -z-10 brightness-90 group-hover:scale-105 transition-transform duration-500"
          />

          <div className="inline-flex self-start px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold text-white shadow-sm">
            #MoneyGramAccess
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-black leading-tight text-white mb-2">
              Daily Susu in Stellar USDC
            </h3>
            <p className="text-sm sm:text-base text-gray-200 font-medium max-w-lg mb-5 leading-relaxed">
              Small daily savings of 500 CFA or ₦1,000 add up without stress. Stored in Stellar USDC, your community pool preserves true purchasing power for inventory, school fees, and rent.
            </p>
            <button
              onClick={onLearnRamps}
              className="inline-flex items-center space-x-2 text-sm font-bold text-[#D6F830] hover:text-white transition-colors cursor-pointer"
            >
              <span>See how Stellar USDC protects your pot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
