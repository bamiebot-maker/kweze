import React, { useState } from 'react';
import { ChevronDown, Menu, X, Zap, Globe, Sparkles } from 'lucide-react';

interface NavbarProps {
  onLaunchApp: () => void;
  onOpenInspector: () => void;
  activeCurrency: 'XOF' | 'NGN' | 'SATS';
  onChangeCurrency: (curr: 'XOF' | 'NGN' | 'SATS') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onLaunchApp,
  onOpenInspector,
  activeCurrency,
  onChangeCurrency,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const currencyOptions = [
    { code: 'XOF' as const, label: 'Senegal (CFA)', flag: '🇸🇳' },
    { code: 'NGN' as const, label: 'Nigeria (NGN)', flag: '🇳🇬' },
    { code: 'SATS' as const, label: 'Global (Sats)', flag: '⚡' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo - Styled in the bold geometric look of VERTEX */}
        <div className="flex items-center space-x-8">
          <div
            onClick={onLaunchApp}
            className="flex items-center space-x-1.5 cursor-pointer group"
          >
            <span className="text-2xl font-black tracking-[-0.04em] text-[#0C1E17] uppercase flex items-center">
              <span className="text-[#0C1E17]">K</span>
              <span className="text-[#0C1E17] tracking-tight">WEZE</span>
              <span className="inline-block w-2 h-2 bg-[#D6F830] rounded-full ml-1 group-hover:scale-125 transition-transform"></span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-sm font-semibold text-[#4A5568]">
            <a href="#circles" className="hover:text-[#0C1E17] transition-colors">
              Circles
            </a>
            <a href="#how-it-works" className="hover:text-[#0C1E17] transition-colors">
              How It Works
            </a>
            <a href="#benefits" className="hover:text-[#0C1E17] transition-colors">
              Benefits
            </a>
            <a href="#security" className="hover:text-[#0C1E17] transition-colors">
              Security
            </a>
            <a href="#relays" className="hover:text-[#0C1E17] transition-colors">
              Nostr Relays
            </a>
            <button
              onClick={onOpenInspector}
              className="text-xs font-bold text-forest-700 bg-lime-subtle/80 hover:bg-lime-neon px-2.5 py-1 rounded-full border border-forest-800/20 transition-all flex items-center space-x-1"
            >
              <span>⚡ Inspector</span>
            </button>
          </nav>
        </div>

        {/* Right CTA & Region Selector */}
        <div className="hidden sm:flex items-center space-x-4">
          {/* Region / Currency Dropdown Pill */}
          <div className="relative">
            <button
              onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
              className="h-10 px-3.5 rounded-full border border-gray-200 hover:border-gray-300 bg-white text-xs font-bold text-gray-800 flex items-center space-x-1.5 shadow-sm transition-all"
            >
              <span>{currencyOptions.find((c) => c.code === activeCurrency)?.flag}</span>
              <span>{currencyOptions.find((c) => c.code === activeCurrency)?.label}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>

            {currencyDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                {currencyOptions.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => {
                      onChangeCurrency(opt.code);
                      setCurrencyDropdownOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs font-bold flex items-center justify-between hover:bg-gray-50 transition-colors ${
                      activeCurrency === opt.code ? 'text-forest-800 bg-lime-subtle/40' : 'text-gray-700'
                    }`}
                  >
                    <span>{opt.flag} {opt.label}</span>
                    {activeCurrency === opt.code && <span className="text-lime-neon font-black">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Primary Action Button (Matches Dark Pill in Mockup) */}
          <button
            onClick={onLaunchApp}
            className="h-11 px-6 rounded-full bg-[#0C231E] hover:bg-[#071713] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center space-x-2"
          >
            <span>Launch App</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6F830]"></span>
          </button>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="flex sm:hidden items-center space-x-2">
          <button
            onClick={onLaunchApp}
            className="h-9 px-4 rounded-full bg-[#0C231E] text-white font-bold text-[11px] uppercase tracking-wider"
          >
            App
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-white border-b border-gray-200 px-6 py-4 space-y-3">
          <nav className="flex flex-col space-y-2 text-sm font-bold text-gray-800">
            <a
              href="#circles"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1"
            >
              Community Circles
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1"
            >
              How It Works
            </a>
            <a
              href="#benefits"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1"
            >
              Benefits
            </a>
            <a
              href="#security"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1"
            >
              Security Architecture
            </a>
          </nav>

          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">Currency:</span>
            <div className="flex items-center space-x-1">
              {currencyOptions.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => onChangeCurrency(opt.code)}
                  className={`px-2 py-1 rounded-full text-xs font-bold ${
                    activeCurrency === opt.code
                      ? 'bg-forest-800 text-lime-neon'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {opt.flag} {opt.code}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenInspector();
            }}
            className="w-full py-2.5 rounded-xl bg-forest-100 text-forest-800 font-bold text-xs"
          >
            🔍 Protocol & Cryptography Inspector
          </button>
        </div>
      )}
    </header>
  );
};
