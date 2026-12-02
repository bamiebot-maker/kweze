import React, { useState } from 'react';
import { ShieldCheck, Globe, Users, CheckCircle2, HelpCircle, PlayCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Dialect } from '../types';

interface ProfileViewProps {
  selectedDialect: Dialect;
  onSelectDialect: (dialect: Dialect) => void;
  trustScore?: number;
  circlesDone?: number;
  userPhone?: string;
  onReplayWelcome?: () => void;
  onOpenAdmin?: () => void;
  onBackToWebsite?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  selectedDialect,
  onSelectDialect,
  trustScore = 98,
  circlesDone = 14,
  userPhone = '+221 77 452 8901',
  onReplayWelcome,
  onOpenAdmin,
  onBackToWebsite,
}) => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="flex-1 w-full min-w-0 overflow-x-hidden flex flex-col bg-[#F6F7F0] px-4 sm:px-5 pt-4 pb-28 select-none">
      <div className="mb-4">
        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
          My Merchant Profile
        </h3>
        <span className="text-xs font-medium text-gray-500">
          Community Trust Score &amp; Recovery Settings
        </span>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-5 border border-gray-200/80 shadow-soft mb-4 flex flex-col items-center text-center">
        <div className="relative mb-3">
          <img
            src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=200&auto=format&fit=crop&q=80"
            alt="Mama Aissatou"
            className="w-20 h-20 rounded-full object-cover border-4 border-[#F6F7F0] shadow-card"
          />
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-lime-neon rounded-full border-2 border-white flex items-center justify-center text-forest-900 font-extrabold text-xs">
            ✓
          </div>
        </div>

        <h3 className="text-lg font-black text-gray-900 leading-tight">Mama Aissatou</h3>
        <p className="text-xs font-medium text-gray-500 mt-0.5">
          Marché HLM &amp; Sandaga Fabric Merchants Guild
        </p>

        <div className="mt-2.5 px-3 py-1 bg-emerald-50 rounded-full text-[11px] font-bold text-emerald-800 border border-emerald-200">
          ✓ Verified Guild Member • {userPhone}
        </div>

        {/* Community Trust Score */}
        <div className="w-full grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-100">
          <div className="text-center">
            <span className="text-xs font-extrabold text-forest-800 block">{trustScore}/100</span>
            <span className="text-[10px] text-gray-500">Trust Score</span>
          </div>
          <div className="text-center border-x border-gray-100">
            <span className="text-xs font-extrabold text-forest-800 block">{circlesDone}</span>
            <span className="text-[10px] text-gray-500">Circles Done</span>
          </div>
          <div className="text-center">
            <span className="text-xs font-extrabold text-forest-800 block">0</span>
            <span className="text-[10px] text-gray-500">Missed Weeks</span>
          </div>
        </div>
      </div>

      {/* Language & Dialect Setting */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft mb-4">
        <div className="flex items-center space-x-2 mb-3">
          <Globe className="w-4 h-4 text-forest-800" />
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            My Voice Language
          </h4>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'wolof' as const, label: '🇸🇳 Wolof (Dakar)' },
            { id: 'pidgin' as const, label: '🇳🇬 Pidgin (Lagos)' },
            { id: 'french' as const, label: '🇫🇷 Français' },
            { id: 'swahili' as const, label: '🇰🇪 Kiswahili' },
          ].map((d) => (
            <button
              key={d.id}
              onClick={() => onSelectDialect(d.id)}
              className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-left flex items-center justify-between cursor-pointer ${
                selectedDialect === d.id
                  ? 'bg-forest-800 text-lime-neon border-forest-800'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <span>{d.label}</span>
              {selectedDialect === d.id && <CheckCircle2 className="w-3.5 h-3.5 text-lime-neon" />}
            </button>
          ))}
        </div>
      </div>

      {/* Peer Account Recovery (Zero Seed Phrase UX) */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Users className="w-4 h-4 text-forest-800" />
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Lost Phone Recovery Elders
          </h4>
        </div>
        <p className="text-[11px] text-gray-600 mb-3 leading-relaxed">
          No secret words to write down! If you ever lose your phone, these 2 trusted guild elders can unlock your account on a new phone:
        </p>

        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-xl">
            <span className="font-bold text-gray-800">Fatou Sène (Stall #12)</span>
            <span className="text-emerald-700 font-bold text-[11px]">✓ Verified</span>
          </div>
          <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-xl">
            <span className="font-bold text-gray-800">Cheikh Diop (Tailor)</span>
            <span className="text-emerald-700 font-bold text-[11px]">✓ Verified</span>
          </div>
        </div>
      </div>

      {/* Help & Getting Started Guide (UX Readiness) */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft space-y-2.5">
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="w-full flex items-center justify-between text-xs font-bold text-gray-900 cursor-pointer"
        >
          <span className="flex items-center space-x-2">
            <HelpCircle className="w-4 h-4 text-forest-800" />
            <span>Help &amp; Quick Market Guide</span>
          </span>
          {showHelp ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showHelp && (
          <div className="pt-2 border-t border-gray-100 text-[11px] text-gray-600 space-y-2 leading-relaxed">
            <p>
              <strong>1. How do I pay?</strong> Tap <em>Pay Share</em> on Home or press the green Microphone button to say how much you are sending via Wave, Orange Money, or OPay.
            </p>
            <p>
              <strong>2. What if someone won early?</strong> Every member puts down a refundable safety deposit, and 30% of Weeks 1–3 payouts stay in the safe to pay upcoming weeks automatically.
            </p>
            <p>
              <strong>3. Need cash sooner?</strong> Tap <em>Swap Week</em> to trade your payout week with a friend in your circle.
            </p>
          </div>
        )}

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
          {onReplayWelcome && (
            <button
              onClick={onReplayWelcome}
              className="flex-1 py-2 px-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800 flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Replay Welcome</span>
            </button>
          )}
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="flex-1 py-2 px-3 rounded-xl bg-forest-800 hover:bg-forest-900 text-xs font-bold text-lime-neon flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Guild Admin</span>
            </button>
          )}
        </div>

        {onBackToWebsite && (
          <button
            onClick={onBackToWebsite}
            className="w-full py-2 px-3 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-600 cursor-pointer"
          >
            Back to Kweze Home Website
          </button>
        )}
      </div>
    </div>
  );
};
