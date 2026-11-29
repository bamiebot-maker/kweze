import React from 'react';
import { ShieldCheck, Lock, Users, Sparkles, Radio, CheckCircle2 } from 'lucide-react';

interface SecuritySectionProps {
  onOpenInspector: () => void;
}

export const SecuritySection: React.FC<SecuritySectionProps> = ({ onOpenInspector }) => {
  const securityPillars = [
    {
      step: '01',
      title: 'Upfront Security Bond',
      subtitle: 'Skin-in-the-game collateral in Soroban',
      description:
        'Every member locks a 1-round bond into the Soroban smart contract escrow before the circle starts. If someone defaults, their bond is automatically slashed on-chain and redistributed to the pool.',
      icon: Lock,
    },
    {
      step: '02',
      title: "The 'Garant' Protocol",
      subtitle: 'Digitizing African social collateral',
      description:
        'Early round winners (Weeks 1 to 3) must be co-signed on-chain by an established Late Round member. If the early winner defaults, the Guarantor’s future pot acts as secondary collateral.',
      icon: Users,
    },
    {
      step: '03',
      title: '70/30 Retention Buffer',
      subtitle: 'Self-collateralized early liquidity',
      description:
        'The Soroban contract automatically disburses 70% immediate liquidity to early pot winners, while holding 30% in smart escrow to fund their next 3 weekly contributions without risk.',
      icon: Sparkles,
    },
    {
      step: '04',
      title: 'SEP-30 & On-Chain Blacklist',
      subtitle: 'Keyless social recovery & identity locking',
      description:
        'Defaulters are permanently blacklisted across all African merchant nodes on Stellar. Honest members enjoy SEP-30 social recovery—if a phone is lost, trusted peers restore access.',
      icon: Radio,
    },
  ];

  return (
    <section id="security" className="w-full max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-gray-100">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-bold text-forest-800 uppercase tracking-wider block mb-2">
            Institutional Defense on Stellar
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.035em] text-[#0C1E17] leading-tight">
            Security by Design: The 5-Layer Shield
          </h2>
          <p className="text-sm sm:text-base text-gray-600 font-medium mt-2 max-w-xl">
            We solved the 'win-and-vanish' default risk that ruins traditional informal savings through game theory and Stellar Soroban smart contract time-locks.
          </p>
        </div>

        <button
          onClick={onOpenInspector}
          className="mt-6 md:mt-0 px-6 py-3 rounded-full bg-forest-800 hover:bg-forest-900 text-lime-neon font-black text-xs uppercase tracking-wider transition-all self-start md:self-auto shadow-sm flex items-center space-x-2 cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Inspect Soroban Smart Contract</span>
        </button>
      </div>

      {/* 4 Security Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {securityPillars.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.step}
              className="rounded-[32px] bg-[#FAFBF6] border border-gray-200/90 p-8 shadow-soft flex flex-col justify-between hover:border-forest-700/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-black text-forest-800 bg-white px-2.5 py-1 rounded-full border border-gray-200">
                    {p.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-forest-100 text-forest-800 flex items-center justify-center">
                    <Icon className="w-5 h-5 stroke-[2.2]" />
                  </div>
                </div>

                <h4 className="text-lg font-black text-gray-950 mb-1 leading-snug">{p.title}</h4>
                <span className="text-xs font-bold text-forest-700 block mb-3">{p.subtitle}</span>
                <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                  {p.description}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-200/60 mt-6 flex items-center space-x-1.5 text-[11px] font-extrabold text-forest-900">
                <CheckCircle2 className="w-3.5 h-3.5 text-lime-neon fill-forest-800" />
                <span>Audited Soroban Rule</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
