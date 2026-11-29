import React, { useState } from 'react';
import { ArrowRight, Users, Zap, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';

interface CircleItem {
  id: string;
  name: string;
  location: string;
  country: string;
  flag: string;
  category: 'XOF' | 'NGN' | 'GHS' | 'KES' | 'SATS';
  contributionText: string;
  potText: string;
  satsEquivalent: string;
  cadence: string;
  membersCurrent: number;
  membersTotal: number;
  status: 'Open' | 'Starting Soon' | 'In Progress';
}

interface CirclesDirectorySectionProps {
  onJoinCircle: (circleId: string) => void;
}

export const CirclesDirectorySection: React.FC<CirclesDirectorySectionProps> = ({ onJoinCircle }) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'XOF' | 'NGN' | 'GHS' | 'KES' | 'SATS'>('ALL');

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
      satsEquivalent: '≈ 369,000 sats',
      cadence: 'Weekly • 10 Rounds',
      membersCurrent: 8,
      membersTotal: 10,
      status: 'Open',
    },
    {
      id: 'c-lagos-1',
      name: 'Computer Village Tech Ajo',
      location: 'Ikeja, Lagos',
      country: 'Nigeria',
      flag: '🇳🇬',
      category: 'NGN',
      contributionText: '₦100,000 NGN',
      potText: '₦1,000,000 NGN',
      satsEquivalent: '≈ 742,000 sats',
      cadence: 'Weekly • 10 Rounds',
      membersCurrent: 9,
      membersTotal: 10,
      status: 'Open',
    },
    {
      id: 'c-kumasi-1',
      name: 'Kejetia Market Traders Susu',
      location: 'Kumasi, Ghana',
      country: 'Ghana',
      flag: '🇬🇭',
      category: 'GHS',
      contributionText: '1,000 GHS',
      potText: '10,000 GHS',
      satsEquivalent: '≈ 410,000 sats',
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
      satsEquivalent: '≈ 520,000 sats',
      cadence: 'Monthly • 12 Rounds',
      membersCurrent: 10,
      membersTotal: 12,
      status: 'Open',
    },
    {
      id: 'c-global-1',
      name: 'African Bitcoin Builders Reserve',
      location: 'Pan-African Sovereign',
      country: 'Global',
      flag: '⚡',
      category: 'SATS',
      contributionText: '50,000 sats',
      potText: '400,000 sats',
      satsEquivalent: '$365 USD',
      cadence: 'Weekly • 8 Rounds',
      membersCurrent: 6,
      membersTotal: 8,
      status: 'Open',
    },
    {
      id: 'c-thies-1',
      name: 'Thiès Artisan Leather Cooperative',
      location: 'Thiès, Senegal',
      country: 'Senegal',
      flag: '🇸🇳',
      category: 'XOF',
      contributionText: '25,000 CFA',
      potText: '250,000 CFA',
      satsEquivalent: '≈ 184,500 sats',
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
            Active Pan-African Circles
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight">
            Browse Verified Community Pools
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium mt-2 max-w-xl">
            Join an existing trusted guild or start your own private circle with friends, market associates, or trade unions.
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
            { id: 'SATS' as const, label: '⚡ Sats (BTC)' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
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
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{circle.flag}</span>
                  <div>
                    <h4 className="text-base font-black text-gray-950 leading-tight">
                      {circle.name}
                    </h4>
                    <span className="text-[11px] text-gray-500 font-medium">
                      {circle.location}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                    circle.status === 'Open'
                      ? 'bg-lime-subtle text-forest-900 border border-lime-neon'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {circle.status}
                </span>
              </div>

              {/* Pool Financial Details */}
              <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-5">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide block">
                      Weekly Deposit
                    </span>
                    <span className="text-sm font-black text-gray-900 block">
                      {circle.contributionText}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide block">
                      Payout Jackpot
                    </span>
                    <span className="text-sm font-black text-forest-800 block">
                      {circle.potText}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between text-[11px]">
                  <span className="text-gray-500 font-medium">{circle.cadence}</span>
                  <span className="font-extrabold text-amber-600 font-mono">
                    {circle.satsEquivalent}
                  </span>
                </div>
              </div>

              {/* Members Capacity Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                  <span className="flex items-center space-x-1">
                    <Users className="w-3.5 h-3.5 text-forest-800" />
                    <span>Members Joined</span>
                  </span>
                  <span>
                    {circle.membersCurrent} / {circle.membersTotal}
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-forest-800 rounded-full"
                    style={{
                      width: `${(circle.membersCurrent / circle.membersTotal) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Action */}
            <button
              onClick={() => onJoinCircle(circle.id)}
              className="w-full h-12 bg-forest-800 hover:bg-forest-900 active:scale-95 text-white rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-sm transition-all"
            >
              <span>Join Circle</span>
              <ArrowRight className="w-3.5 h-3.5 text-lime-neon" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
