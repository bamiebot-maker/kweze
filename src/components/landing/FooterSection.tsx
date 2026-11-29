import React from 'react';
import { Zap, ShieldCheck } from 'lucide-react';

interface FooterSectionProps {
  onOpenInspector: () => void;
  onLaunchApp: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenInspector, onLaunchApp }) => {
  return (
    <footer className="w-full bg-[#07130F] text-white pt-16 pb-12 border-t border-forest-800/40 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Hackathon Tag */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-1.5 mb-3">
              <span className="text-2xl font-black tracking-[-0.04em] text-white uppercase">
                KWEZE
              </span>
              <span className="w-2 h-2 bg-[#D6F830] rounded-full"></span>
            </div>
            <p className="text-sm text-gray-400 font-medium max-w-sm mb-4 leading-relaxed">
              The sovereign African community savings protocol. Powered by Bitcoin Lightning, Nostr relays, local language voice AI, and non-custodial mobile money rails.
            </p>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#D6F830]">
              <span>Dakar Bitcoin Days • Btrust Hackathon 2026</span>
            </div>
          </div>

          {/* Col 2: Protocol & Tech */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-3">
              Architecture
            </h5>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li>
                <button onClick={onOpenInspector} className="hover:text-white transition-colors">
                  Bitcoin Mempool API
                </button>
              </li>
              <li>
                <button onClick={onOpenInspector} className="hover:text-white transition-colors">
                  Nostr NIP-33 Circle State
                </button>
              </li>
              <li>
                <button onClick={onOpenInspector} className="hover:text-white transition-colors">
                  Provably Fair Cowrie Draw
                </button>
              </li>
              <li>
                <button onClick={onLaunchApp} className="hover:text-white transition-colors">
                  Wave &amp; Orange Money Rails
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Hackathon Criteria & Docs */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-3">
              Submissions
            </h5>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li>
                <span className="text-white">Kelvin Isievwore (Btrust)</span>
              </li>
              <li>
                <span className="text-white">Mouhamadou Kouta (Banxaas)</span>
              </li>
              <li>
                <span className="text-white">Peter Tyonum (Btrust)</span>
              </li>
              <li>
                <span className="text-white">Yogen Ghodke (AI Solutions)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-medium">
          <p>© 2026 Kweze Protocol. Open Source FOSS. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-3 sm:mt-0">
            <span>Non-Custodial</span>
            <span>•</span>
            <span>BIP-340 Schnorr Signed</span>
            <span>•</span>
            <span>Lightning Zero-Conf</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
