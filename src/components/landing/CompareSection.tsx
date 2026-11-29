import React from 'react';
import { Check, X, ShieldAlert, Sparkles } from 'lucide-react';

export const CompareSection: React.FC = () => {
  const comparisonRows = [
    {
      feature: 'Inflation & Purchasing Power',
      description: 'Preserves purchasing power over 6–12 month savings cycles',
      traditional: { text: 'None (Loses 20-30% to fiat depreciation)', good: false },
      banks: { text: 'None (Low 1-2% interest vs 25% inflation)', good: false },
      kweze: { text: 'Held in Stellar USDC (Zero Devaluation Risk)', good: true },
    },
    {
      feature: 'Treasurer Embezzlement & Theft',
      description: 'Physical cash box vulnerability and runaway organizers',
      traditional: { text: 'High Risk (Treasurer steals cash box)', good: false },
      banks: { text: 'Low Risk (Insured, but high bureaucracy)', good: true },
      kweze: { text: 'Zero Custodial Risk (Soroban Smart Escrow)', good: true },
    },
    {
      feature: 'Defaulter Protection (Early Winners)',
      description: 'Member takes Round 2 jackpot and vanishes',
      traditional: { text: 'Severe Pain (Group loses full balance)', good: false },
      banks: { text: 'Seizes physical collateral / land titles', good: false },
      kweze: { text: 'Bond Slashing + Garant + 70/30 Retention', good: true },
    },
    {
      feature: 'Accessibility & Literacy',
      description: 'Use for non-literate and informal market traders',
      traditional: { text: 'Informal verbal, paper notebooks', good: true },
      banks: { text: 'Complex English/French legal paperwork', good: false },
      kweze: { text: 'Voice AI (Wolof, Pidgin, French) + SEP-30 Recovery', good: true },
    },
    {
      feature: 'Fairness of Payout Order',
      description: 'Determining who takes the pot in which week',
      traditional: { text: 'Folded paper in hat (Often rigged by elder)', good: false },
      banks: { text: 'Credit bureau scoring algorithms', good: false },
      kweze: { text: 'Provably Fair Cowrie Ballot on Stellar', good: true },
    },
    {
      feature: 'Cash In / Cash Out Rails & Fees',
      description: 'Moving local fiat money in and out seamlessly',
      traditional: { text: 'Dangerous physical cash transport', good: false },
      banks: { text: 'Slow 3-day bank clearing, high fee barriers', good: false },
      kweze: { text: '4-Sec Wave & MoneyGram • 0.00001 XLM fee', good: true },
    },
  ];

  return (
    <section id="compare" className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-gray-100">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
          Protocol Advantage on Stellar
        </span>
        <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-4">
          Why Kweze on Stellar? Compare The Difference
        </h2>
        <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
          See how Kweze’s Soroban smart contract protocol transforms traditional African informal circles and replaces bureaucratic commercial banks.
        </p>
      </div>

      {/* Comparison Table Container */}
      <div className="w-full overflow-x-auto no-scrollbar">
        <div className="min-w-[840px] bg-white rounded-3xl border border-gray-200/90 shadow-card overflow-hidden">
          <div className="grid grid-cols-4 bg-[#0C231E] text-white p-5 text-xs font-black uppercase tracking-wider">
            <div className="col-span-1">Core Financial Pillar</div>
            <div className="text-center text-gray-300">Traditional Tontine / Ajo</div>
            <div className="text-center text-gray-300">Commercial Banks</div>
            <div className="text-center text-[#D6F830] flex items-center justify-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kweze (Stellar + Soroban)</span>
            </div>
          </div>

          <div className="divide-y divide-gray-100 text-xs sm:text-sm">
            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-4 p-5 items-center transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFBF6]'
                }`}
              >
                {/* Feature Column */}
                <div className="col-span-1 pr-4">
                  <h5 className="font-extrabold text-gray-950 text-sm">{row.feature}</h5>
                  <p className="text-[11px] text-gray-500 font-medium mt-0.5">{row.description}</p>
                </div>

                {/* Traditional Column */}
                <div className="text-center px-3 text-gray-600 font-semibold">
                  <span className="inline-block p-1 rounded-full bg-red-50 text-red-600 mr-1.5 align-middle">
                    <X className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{row.traditional.text}</span>
                </div>

                {/* Banks Column */}
                <div className="text-center px-3 text-gray-600 font-semibold">
                  {row.banks.good ? (
                    <span className="inline-block p-1 rounded-full bg-emerald-50 text-emerald-600 mr-1.5 align-middle">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  ) : (
                    <span className="inline-block p-1 rounded-full bg-red-50 text-red-600 mr-1.5 align-middle">
                      <X className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                  <span>{row.banks.text}</span>
                </div>

                {/* Kweze Column (Highlighted) */}
                <div className="text-center px-4 py-2 bg-lime-subtle/50 rounded-2xl border border-lime-neon/50 text-forest-950 font-black">
                  <span className="inline-block p-1 rounded-full bg-forest-800 text-lime-neon mr-1.5 align-middle shadow-sm">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span>{row.kweze.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
