import React from 'react';
import { User, ShieldCheck, Globe, Key, QrCode, ExternalLink, Award, CheckCircle2 } from 'lucide-react';
import { Dialect } from '../types';

interface ProfileViewProps {
  selectedDialect: Dialect;
  onSelectDialect: (dialect: Dialect) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ selectedDialect, onSelectDialect }) => {
  return (
    <div className="flex-1 flex flex-col bg-[#F6F7F0] px-5 pt-3 pb-24 select-none">
      <div className="mb-4">
        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
          Sovereign Profile
        </h3>
        <span className="text-xs font-medium text-gray-500">
          Nostr Identity & Community Web of Trust
        </span>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-5 border border-gray-200/80 shadow-soft mb-5 flex flex-col items-center text-center">
        <div className="relative mb-3">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
            alt="Mama Aissatou"
            className="w-20 h-20 rounded-full object-cover border-4 border-[#F6F7F0] shadow-card"
          />
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-lime-neon rounded-full border-2 border-white flex items-center justify-center text-forest-900 font-extrabold text-xs">
            ✓
          </div>
        </div>

        <h3 className="text-lg font-black text-gray-900 leading-tight">Mama Aissatou</h3>
        <p className="text-xs font-medium text-gray-500 mt-0.5">
          Marché HLM & Sandaga Fabric Merchants Guild
        </p>

        {/* Nostr Npub Chip */}
        <div className="mt-3 px-3 py-1 bg-gray-100 rounded-full text-[11px] font-mono text-gray-600 flex items-center space-x-1 border border-gray-200">
          <Key className="w-3 h-3 text-forest-800" />
          <span>npub1aissatou...7x8d</span>
        </div>

        {/* Web of Trust Score */}
        <div className="w-full grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-100">
          <div className="text-center">
            <span className="text-xs font-extrabold text-forest-800 block">98/100</span>
            <span className="text-[10px] text-gray-400">WoT Score</span>
          </div>
          <div className="text-center border-x border-gray-100">
            <span className="text-xs font-extrabold text-forest-800 block">14</span>
            <span className="text-[10px] text-gray-400">Circles Done</span>
          </div>
          <div className="text-center">
            <span className="text-xs font-extrabold text-forest-800 block">0</span>
            <span className="text-[10px] text-gray-400">Defaults</span>
          </div>
        </div>
      </div>

      {/* Language & Dialect Setting */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft mb-4">
        <div className="flex items-center space-x-2 mb-3">
          <Globe className="w-4 h-4 text-forest-800" />
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Voice AI Dialect
          </h4>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'wolof' as const, label: '🇸🇳 Wolof (Dakar)' },
            { id: 'pidgin' as const, label: '🇳🇬 Pidgin (Lagos)' },
            { id: 'french' as const, label: '🇫🇷 Français' },
            { id: 'english' as const, label: '🇬🇧 English' },
          ].map((d) => (
            <button
              key={d.id}
              onClick={() => onSelectDialect(d.id)}
              className={`p-2 rounded-xl text-xs font-bold border transition-all text-left flex items-center justify-between ${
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

      {/* Nostr Relays Active */}
      <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft">
        <div className="flex items-center space-x-2 mb-2">
          <ShieldCheck className="w-4 h-4 text-forest-800" />
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
            Connected Nostr Relays
          </h4>
        </div>

        <div className="space-y-1.5 text-[11px] text-gray-600 font-mono">
          <div className="flex items-center justify-between">
            <span>wss://relay.damus.io</span>
            <span className="text-forest-700 font-sans font-bold">🟢 Connected</span>
          </div>
          <div className="flex items-center justify-between">
            <span>wss://nos.lol</span>
            <span className="text-forest-700 font-sans font-bold">🟢 Connected</span>
          </div>
          <div className="flex items-center justify-between">
            <span>wss://relay.snort.social</span>
            <span className="text-forest-700 font-sans font-bold">🟢 Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
};
