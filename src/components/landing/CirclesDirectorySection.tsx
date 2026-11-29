import React, { useState } from 'react';
import { ArrowRight, Users, Sparkles, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

interface CircleItem {
  id: string;
  name: string;
  location: string;
  country: string;
  flag: string;
  category: 'XOF' | 'NGN' | 'GHS' | 'KES' | 'USDC';
  contributionText: string;
  potText: string;
  stellarEquivalent: string;
  cadence: string;
  membersCurrent: number;
  membersTotal: number;
  status: 'Open' | 'Starting Soon' | 'In Progress';
}

interface CirclesDirectorySectionProps {
  onJoinCircle: (circleId: string) => void;
}

export const CirclesDirectorySection: React.FC<CirclesDirectorySectionProps> = ({ onJoinCircle }) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'XOF' | 'NGN' | 'GHS' | 'KES' | 'USDC'>('ALL');

  const circles: CircleItem[] = [
    {
      id: 'c-dakar-1',
      name: 'Marché Sandaga Fabric Guild',
      location: 'Dakar, Senegal',
      country: 'Senegal',
      flag: '🇸🇳',
      category: 'XOF',
      contributionText: '50,000 CFA',
      potText: '500,000 CFA',
      stellarEquivalent: '≈ $820 USDC',
      cadence: 'Weekly • 10 Rounds',
      membersCurrent: 8,
      membersTotal: 10,
      status: 'Open',
    },
    {
      id: 'c-lagos-1',
      name: 'Balogun Wholesale Ajo',
      location: 'Lagos Island, Nigeria',
      country: 'Nigeria',
      flag: '🇳🇬',
      category: 'NGN',
      contributionText: '₦150,000 NGN',
      potText: '₦1,500,000 NGN',
      stellarEquivalent: '≈ $1,000 USDC',
      cadence: 'Weekly • 10 Rounds',
      membersCurrent: 9,
      membersTotal: 10,
      status: 'Open',
    },
    {
      id: 'c-kumasi-1',
      name: 'Kejetia Market Queens Susu',
      location: 'Kumasi, Ghana',
      country: 'Ghana',
      flag: '🇬🇭',
      category: 'GHS',
      contributionText: '1,000 GHS',
      potText: '10,000 GHS',
      stellarEquivalent: '≈ $680 USDC',
      cadence: 'Bi-Weekly • 10 Rounds',
      membersCurrent: 7,
      membersTotal: 10,
      status: 'Open',
    },
    {
      id: 'c-nairobi-1',
      name: 'Gikomba Wholesalers Chama',
      location: 'Nairobi, Kenya',
      country: 'Kenya',
      flag: '🇰🇪',
      category: 'KES',
      contributionText: '10,000 KES',
      potText: '120,000 KES',
      stellarEquivalent: '≈ $930 USDC',
      cadence: 'Monthly • 12 Rounds',
      membersCurrent: 10,
      membersTotal: 12,
      status: 'Open',
    },
    {
      id: 'c-global-1',
      name: 'Pan-African Stellar Builders Reserve',
      location: 'Pan-African Sovereign',
      country: 'Global',
      flag: '⭐',
      category: 'USDC',
      contributionText: '$100 USDC',
      potText: '$1,000 USDC',
      stellarEquivalent: '1,000 Stellar USDC',
      cadence: 'Weekly • 10 Rounds',
      membersCurrent: 8,
      membersTotal: 10,
      status: 'Open',
    },
    {
      id: 'c-thies-1',
      name: 'Thiès Artisan Leather Guild',
      location: 'Thiès, Senegal',
      country: 'Senegal',
      flag: '🇸🇳',
      category: 'XOF',
      contributionText: '25,000 CFA',
      potText: '250,000 CFA',
      stellarEquivalent: '≈ $410 USDC',
      cadence: 'Weekly • 10 Rounds',
      membersCurrent: 10,
      membersTotal: 10,
      status: 'In Progress',
    },
  ];

  const filtered = activeFilter === 'ALL' ? circles : circles.filter((c) => c.category === activeFilter);

  return (
    <section id="circles" className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-gray-100">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
            Active Pan-African Circles on Stellar
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight">
            Browse Verified Community Pools
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium mt-2 max-w-xl">
            Join an existing trusted guild or launch your own private circle with market partners, protected by Stellar Soroban smart contracts.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap mt-6 md:mt-0">
          {[
            { id: 'ALL' as const, label: 'All Circles' },
            { id: 'XOF' as const, label: '🇸🇳 Senegal (XOF)' },
            { id: 'NGN' as const, label: '🇳🇬 Nigeria (NGN)' },
            { id: 'GHS' as const, label: '🇬🇭 Ghana (GHS)' },
            { id: 'KES' as const, label: '🇰🇪 Kenya (KES)' },
            { id: 'USDC' as const, label: '⭐ Stellar USDC' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-forest-800 text-lime-neon shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Circles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((circle) => (
          <div
            key={circle.id}
            className="rounded-[32px] bg-[#FAFBF6] border border-gray-200/90 p-7 shadow-soft hover:shadow-card hover:border-forest-700/40 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{circle.flag}</span>
                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                    circle.status === 'Open'
                      ? 'bg-emerald-100 text-emerald-800'
                      : circle.status === 'Starting Soon'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {circle.status}
                </span>
              </div>

              <h4 className="text-xl font-black text-gray-950 mb-1 leading-snug">{circle.name}</h4>
              <p className="text-xs text-gray-500 font-semibold mb-6">{circle.location}</p>

              {/* Pool Metrics Box */}
              <div className="bg-white rounded-2xl p-4 border border-gray-200/70 mb-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-gray-500">Weekly Pot:</span>
                  <span className="text-base font-black text-forest-900">{circle.potText}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-700 border-t border-gray-100 pt-2">
                  <span>Stellar Anchor Value:</span>
                  <span className="font-extrabold">{circle.stellarEquivalent}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-gray-500 border-t border-gray-100 pt-2">
                  <span>Contribution:</span>
                  <span className="font-bold text-gray-800">{circle.contributionText} / round</span>
                </div>
              </div>

              {/* Cadence & Members Progress */}
              <div className="flex items-center justify-between text-xs font-semibold text-gray-600 mb-2">
                <span className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-forest-800" />
                  <span>{circle.cadence}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-forest-800" />
                  <span>{circle.membersCurrent} / {circle.membersTotal}</span>
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden mb-6">
                <div
                  className="h-full bg-lime-neon rounded-full"
                  style={{ width: `${(circle.membersCurrent / circle.membersTotal) * 100}%` }}
                ></div>
              </div>
            </div>

            <button
              onClick={() => onJoinCircle(circle.id)}
              className="w-full h-12 rounded-xl bg-forest-800 hover:bg-forest-900 active:scale-95 text-lime-neon font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Join Circle on Stellar</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
