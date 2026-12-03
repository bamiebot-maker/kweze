import React from 'react';

interface FooterSectionProps {
  onOpenInspector: () => void;
  onLaunchApp: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenInspector, onLaunchApp }) => {
  return (
    <footer className="w-full bg-[#07130F] text-white pt-20 pb-12 border-t border-forest-800/40 select-none">
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-14 border-b border-white/10">
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-1.5 mb-4">
              <span className="text-3xl font-black tracking-[-0.04em] text-white uppercase">
                KWEZE
              </span>
              <span className="w-2.5 h-2.5 bg-[#D6F830] rounded-full"></span>
            </div>
            <p className="text-sm sm:text-base text-gray-400 font-medium max-w-md mb-6 leading-relaxed">
              The sovereign African community savings protocol on Stellar. Protecting rotating tontines, esusu, and chamas with Soroban smart contracts, Yellow Card anchors, and local Voice AI.
            </p>
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#D6F830]">
              <span>Issued on Stellar Network &amp; Soroban Smart Contracts</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-4">
              Protocol Solutions
            </h5>
            <ul className="space-y-3 text-sm font-medium text-gray-400">
              <li>
                <button onClick={onLaunchApp} className="hover:text-white transition-colors cursor-pointer">
                  Provably Fair Cowrie Draw
                </button>
              </li>
              <li>
                <button onClick={onLaunchApp} className="hover:text-white transition-colors cursor-pointer">
                  Community Circles (Tontine)
                </button>
              </li>
              <li>
                <button onClick={onLaunchApp} className="hover:text-white transition-colors cursor-pointer">
                  Soroban Smart Escrow
                </button>
              </li>
              <li>
                <button onClick={onLaunchApp} className="hover:text-white transition-colors cursor-pointer">
                  Wave &amp; MoneyGram Anchors
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Trust */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-4">
              Resources
            </h5>
            <ul className="space-y-3 text-sm font-medium text-gray-400">
              <li>
                <a href="#benefits" className="hover:text-white transition-colors">
                  The 4 Guarantees
                </a>
              </li>
              <li>
                <a href="#security" className="hover:text-white transition-colors">
                  Security Architecture
                </a>
              </li>
              <li>
                <button onClick={onOpenInspector} className="hover:text-white transition-colors cursor-pointer">
                  Soroban Protocol Inspector
                </button>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact &amp; Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-xs text-gray-500 font-medium gap-3">
          <p>© 2026 Kweze Protocol. Built on Stellar &amp; Soroban. Open-source FOSS.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-2.5 gap-y-1 text-[11px]">
            <span className="whitespace-nowrap">Non-Custodial</span>
            <span>•</span>
            <span className="whitespace-nowrap">Soroban WASM</span>
            <span>•</span>
            <span className="whitespace-nowrap">4-Sec Finality</span>
            <span>•</span>
            <span className="whitespace-nowrap">0.00001 XLM Fees</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
