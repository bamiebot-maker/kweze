import React from 'react';
import { Zap } from 'lucide-react';

interface BenefitsSectionProps {
  onStartCircle: () => void;
  onOpenVoice: () => void;
  onOpenInspector: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({
  onStartCircle,
}) => {
  return (
    <section id="benefits" className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
      {/* Headline (Matches VERTEX Mockup 2: "Your journey to financial freedom starts here") */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-4">
          Your journey to financial freedom starts here
        </h2>
        <p className="text-base sm:text-lg text-gray-600 font-medium">
          At Kweze, we believe your financial future isn’t defined by your past, bank paperwork, or currency inflation.
        </p>
      </div>

      {/* Flagship Side-by-Side Cards (Matches VERTEX Image 3 "Upgrade your card. Unlock more") */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <h3 className="text-3xl sm:text-4xl font-black text-[#0C1E17] tracking-tight">
            Upgrade your card. Unlock more.
          </h3>
          <p className="text-sm sm:text-base text-gray-500 font-medium mt-1">
            Explore our premium cards designed for those who want more — exclusive rewards, higher limits, and global recognition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Dark Forest Green (Matches Mockup 3 "Power meets prestige") */}
          <div className="rounded-[40px] bg-[#0C231E] p-9 sm:p-14 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group min-h-[380px]">
            <div className="relative z-10 mb-8">
              <span className="text-xs font-bold text-[#D6F830] uppercase tracking-wider block mb-3">
                Merchant Cooperative
              </span>
              <h4 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
                Power meets prestige.
              </h4>
              <p className="text-base text-gray-300 font-medium leading-relaxed max-w-md">
                Enjoy elevated limits, concierge support, and elite travel perks — all in one sleek black design.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-8 border-t border-white/10">
              <button
                onClick={onStartCircle}
                className="h-12 px-6 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                Explore Matrix Green
              </button>
              <Zap className="w-6 h-6 text-[#D6F830]" />
            </div>
          </div>

          {/* Card 2: Electric Lime Green (Matches Mockup 3 "Everyday luxury, redefined") */}
          <div className="rounded-[40px] bg-[#D6F830] p-9 sm:p-14 text-[#0C231E] shadow-xl flex flex-col justify-between relative overflow-hidden group min-h-[380px]">
            <div className="relative z-10 mb-8">
              <span className="text-xs font-black text-[#0C231E]/75 uppercase tracking-wider block mb-3">
                Sovereign Bitcoin Vault
              </span>
              <h4 className="text-3xl sm:text-4xl font-black text-[#0C231E] leading-tight mb-4">
                Everyday luxury, redefined.
              </h4>
              <p className="text-base text-[#0C231E]/80 font-bold leading-relaxed max-w-md">
                Get enhanced cashback, lifestyle rewards, and global access with the Signature experience.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-8 border-t border-[#0C231E]/15">
              <button
                onClick={onStartCircle}
                className="h-12 px-6 rounded-full bg-[#0C231E] hover:bg-[#071713] text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                Explore Signature
              </button>
              <span className="text-2xl font-black">⚡ KWEZE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Without Barriers (Matches VERTEX Image 3 "Benefits without the barriers") */}
      <div className="pt-4">
        <div className="text-center mb-10">
          <h3 className="text-3xl sm:text-4xl font-black text-[#0C1E17] tracking-tight">
            Benefits without the barriers
          </h3>
          <p className="text-sm sm:text-base text-gray-500 font-medium mt-1">
            Groceries, Apple/Google Pay, and everything else — cash back that just works.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Benefit 1 (Matches Light Lime Card in Image 3) */}
          <div className="bg-[#EDF9D6] border border-[#DEEFBF] rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[220px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-forest-800 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              📄
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">Easy to Apply</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                Get started with simple steps. No branch visits, no endless paperwork.
              </p>
            </div>
          </div>

          {/* Benefit 2 (Matches Light Mint Card in Image 3) */}
          <div className="bg-[#E4F5F8] border border-[#CDEAEF] rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[220px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-forest-800 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              💳
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">Zero Fee</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                No joining fee, No annual fee. Keep 100% of the value you earn and save.
              </p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[220px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-amber-600 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              ⚡
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">Zero Inflation</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                Held in Bitcoin Satoshis. Protect your purchasing power against currency debasement.
              </p>
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-3xl p-7 shadow-soft flex flex-col justify-between min-h-[220px]">
            <div className="w-11 h-11 rounded-2xl bg-white text-blue-600 flex items-center justify-center font-black mb-4 shadow-sm text-lg">
              📱
            </div>
            <div>
              <h4 className="text-lg font-black text-gray-950 mb-1.5">Instant Payouts</h4>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                Instant cash advance &amp; mobile money transfers via Wave, Orange Money, and OPay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
