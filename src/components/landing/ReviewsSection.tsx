import React from 'react';
import { Star, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const reviews = [
    {
      id: 'r1',
      name: 'Mama Aissatou Diop',
      role: 'President, Marché HLM Fabric Guild',
      location: 'Dakar, Senegal',
      avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&auto=format&fit=crop&q=80',
      badge: '14 Circles Completed',
      content:
        'We run a 15-woman fabric tontine in Dakar. In the past, treasurers had cash stolen from their homes, and members argued over paper notebooks. With Kweze on Stellar, I simply speak in Wolof to confirm payments, and payouts go straight to Wave via Yellow Card anchors with zero arguments.',
    },
    {
      id: 'r2',
      name: 'Blessing Okafor',
      role: 'Matron, Balogun Market Wholesale Association',
      location: 'Lagos Island, Nigeria',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
      badge: '11 Circles Completed',
      content:
        'In Lagos, saving in Naira for 10 months means losing 30% of your money to inflation before your turn arrives. Kweze stores our Ajo pool in Stellar USDC. When my turn came in Round 8, my capital was intact to the exact dollar, and I cashed out to OPay in under 4 seconds.',
    },
    {
      id: 'r3',
      name: 'Akosua Mensah',
      role: 'Lead Coordinator, Kejetia Market Queens',
      location: 'Kumasi, Ghana',
      avatar: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=200&auto=format&fit=crop&q=80',
      badge: '8 Circles Completed',
      content:
        'The Cowrie Ballot ritual powered by Stellar ledger entropy completely eliminated suspicions of favoritism. In our union, younger artisans used to think elders secretly took early spots. With Kweze’s Soroban smart contract, everybody knows the order is 100% fair and unchangeable.',
    },
  ];

  return (
    <section id="reviews" className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-gray-100">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
          Community Stories on Stellar
        </span>
        <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight mb-4">
          Trusted by Market Guild Leaders Across Africa
        </h2>
        <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
          From Dakar’s fabric stalls to Lagos’s wholesale alleys, see how real women cooperatives use Kweze on Stellar to protect their community wealth.
        </p>
      </div>

      {/* Trust Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <div className="bg-[#FAFBF6] border border-gray-200/90 rounded-3xl p-6 text-center">
          <span className="text-3xl sm:text-4xl font-black text-forest-900 block mb-1">100%</span>
          <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Settlement Rate</span>
        </div>
        <div className="bg-[#FAFBF6] border border-gray-200/90 rounded-3xl p-6 text-center">
          <span className="text-3xl sm:text-4xl font-black text-forest-900 block mb-1">0</span>
          <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Disputed Draws</span>
        </div>
        <div className="bg-[#FAFBF6] border border-gray-200/90 rounded-3xl p-6 text-center">
          <span className="text-3xl sm:text-4xl font-black text-forest-900 block mb-1">$450K+</span>
          <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">USDC Protected</span>
        </div>
        <div className="bg-[#FAFBF6] border border-gray-200/90 rounded-3xl p-6 text-center">
          <span className="text-3xl sm:text-4xl font-black text-forest-900 block mb-1">&lt; 4 sec</span>
          <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Wave &amp; MoneyGram Speed</span>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="rounded-[36px] bg-white border border-gray-200/80 p-8 shadow-card flex flex-col justify-between"
          >
            <div>
              {/* Star Rating */}
              <div className="flex items-center space-x-1 text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed mb-8 italic">
                "{rev.content}"
              </p>
            </div>

            {/* Author Footer */}
            <div className="flex items-center space-x-4 pt-6 border-t border-gray-100">
              <img
                src={rev.avatar}
                alt={rev.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-forest-800 shadow-sm"
              />
              <div>
                <h4 className="text-base font-black text-gray-950 leading-tight">{rev.name}</h4>
                <span className="text-xs text-gray-500 font-medium block">{rev.role}</span>
                <span className="text-[11px] font-bold text-forest-800 mt-0.5 block">{rev.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
