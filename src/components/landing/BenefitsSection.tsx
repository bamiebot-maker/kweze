import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Mic, Lock } from 'lucide-react';

interface BenefitsSectionProps {
  onStartCircle: () => void;
  onOpenVoice: () => void;
  onOpenInspector: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({
  onStartCircle,
  onOpenVoice,
  onOpenInspector,
}) => {
  return (
    <section id="benefits" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Headline (Matches Mockup 2: "Your journey to financial freedom starts here") */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-3">
          Your journey to financial sovereignty starts here
        </h2>
        <p className="text-sm sm:text-base text-gray-600 font-medium">
          At Kweze, we believe your financial future isn’t defined by banks, paperwork, or currency inflation.
        </p>
      </div>

      {/* Flagship Side-by-Side Cards (Matches Image 3 "Upgrade your card. Unlock more") */}
      <div className="mb-14">
        <div className="text-center mb-8">
          <h3 className="text-2xl sm:text-3xl font-black text-[#0C1E17] tracking-tight">
            Upgrade your circle. Unlock more.
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
            Choose your community structure designed for grassroots merchants, artisan guilds, and tech teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Dark Forest Green (Matches Mockup 3 "Power meets prestige") */}
          <div className="rounded-[32px] bg-[#0C231E] p-8 sm:p-10 text-white shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10 mb-8">
              <span className="text-xs font-bold text-[#D6F830] uppercase tracking-wider block mb-2">
                Merchant Cooperative
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-3">
                Power meets prestige.
              </h4>
              <p className="text-sm text-gray-300 font-medium leading-relaxed max-w-sm">
                Enjoy automated Wave &amp; Orange Money payouts, multi-sig escrow, and a shared mutual assurance fund for market stalls.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10">
              <button
                onClick={onStartCircle}
                className="h-11 px-5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                Explore Matrix Green
              </button>
              <Zap className="w-6 h-6 text-[#D6F830]" />
            </div>
          </div>

          {/* Card 2: Electric Lime Green (Matches Mockup 3 "Everyday luxury, redefined") */}
          <div className="rounded-[32px] bg-[#D6F830] p-8 sm:p-10 text-[#0C231E] shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div className="relative z-10 mb-8">
              <span className="text-xs font-black text-[#0C231E]/75 uppercase tracking-wider block mb-2">
                Sovereign Bitcoin Vault
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-[#0C231E] leading-tight mb-3">
                Everyday sovereignty, redefined.
              </h4>
              <p className="text-sm text-[#0C231E]/80 font-bold leading-relaxed max-w-sm">
                Get enhanced Bitcoin Satoshi savings, Nostr Web-of-Trust reputation, and global non-custodial LNURL addresses.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between pt-6 border-t border-[#0C231E]/15">
              <button
                onClick={onStartCircle}
                className="h-11 px-5 rounded-full bg-[#0C231E] hover:bg-[#071713] text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                Explore Signature
              </button>
              <span className="text-xl font-black">⚡ KWEZE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Without Barriers (Matches Image 3 "Benefits without the barriers") */}
      <div className="pt-6">
        <div className="text-center mb-8">
          <h3 className="text-2xl sm:text-3xl font-black text-[#0C1E17] tracking-tight">
            Benefits without the barriers
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
            Zero collateral, zero paperwork, and zero bank queues.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Benefit 1 */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-2xl p-5 shadow-soft flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-forest-100 text-forest-800 flex items-center justify-center font-black mb-4">
              🎙️
            </div>
            <div>
              <h4 className="text-base font-black text-gray-950 mb-1">Voice-First AI</h4>
              <p className="text-xs text-gray-600 font-medium">
                Hold the mic and speak in Wolof, Pidgin, French or English. Real Web Speech AI reconciles transactions.
              </p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-2xl p-5 shadow-soft flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-lime-subtle text-forest-900 flex items-center justify-center font-black mb-4">
              🎲
            </div>
            <div>
              <h4 className="text-base font-black text-gray-950 mb-1">Provably Fair</h4>
              <p className="text-xs text-gray-600 font-medium">
                Cowrie Ballot commit-reveal ritual anchored to the Bitcoin blockchain. Zero peeking, zero redraws.
              </p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-2xl p-5 shadow-soft flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-black mb-4">
              ⚡
            </div>
            <div>
              <h4 className="text-base font-black text-gray-950 mb-1">Zero Inflation</h4>
              <p className="text-xs text-gray-600 font-medium">
                Held in Bitcoin Satoshis. Late round winners never lose purchasing power to local fiat currency devaluation.
              </p>
            </div>
          </div>

          {/* Benefit 4 */}
          <div className="bg-[#FAFBF6] border border-gray-200/80 rounded-2xl p-5 shadow-soft flex flex-col justify-between">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-black mb-4">
              📱
            </div>
            <div>
              <h4 className="text-base font-black text-gray-950 mb-1">Instant Ramps</h4>
              <p className="text-xs text-gray-600 font-medium">
                Seamless in-and-out rails for Wave, Orange Money, OPay, and Lightning Network.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
