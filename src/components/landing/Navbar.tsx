import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onApplyNow: () => void;
  onOpenAdmin?: () => void;
  activeCurrency: 'XOF' | 'NGN' | 'USDC' | 'SATS';
  onChangeCurrency: (curr: 'XOF' | 'NGN' | 'USDC' | 'SATS') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onApplyNow,
  onOpenAdmin,
  activeCurrency,
  onChangeCurrency,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const currencyOptions = [
    { code: 'XOF' as const, label: 'Senegal (CFA)', flag: '🇸🇳' },
    { code: 'NGN' as const, label: 'Nigeria (NGN)', flag: '🇳🇬' },
    { code: 'USDC' as const, label: 'Stellar (USDC)', flag: '⭐' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all select-none">
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo - Bold geometric uppercase */}
        <div className="flex items-center space-x-10">
          <a
            href="#"
            className="flex items-center space-x-1 cursor-pointer group"
          >
            <span className="text-[26px] font-black tracking-[-0.04em] text-[#0C1E17] uppercase flex items-center">
              <span>KWEZE</span>
              <span className="inline-block w-2 h-2 bg-[#D6F830] rounded-full ml-1 group-hover:scale-125 transition-transform"></span>
            </span>
          </a>

          {/* Clean Production Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-[13px] font-bold text-[#4A5568]">
            <a href="#circles" className="hover:text-[#0C1E17] transition-colors">
              Circles
            </a>
            <a href="#compare" className="hover:text-[#0C1E17] transition-colors">
              Compare
            </a>
            <a href="#benefits" className="hover:text-[#0C1E17] transition-colors">
              Benefits
            </a>
            <a href="#reviews" className="hover:text-[#0C1E17] transition-colors">
              Reviews
            </a>
            <a href="#security" className="hover:text-[#0C1E17] transition-colors">
              Security
            </a>
            <a href="#contact" className="hover:text-[#0C1E17] transition-colors">
              Contact &amp; FAQ
            </a>
          </nav>
        </div>

        {/* Right CTA & Region Selector */}
        <div className="hidden sm:flex items-center space-x-4">
          {/* Region / Currency Dropdown Pill */}
          <div className="relative">
            <button
              onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
              className="h-10 px-4 rounded-full border border-gray-200 hover:border-gray-300 bg-white text-xs font-bold text-gray-800 flex items-center space-x-1.5 shadow-sm transition-all"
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
                    className={`w-full px-4 py-2 text-left text-xs font-bold flex items-center justify-between hover:bg-gray-50 transition-colors ${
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

          {/* Admin Console Pill */}
          {onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="h-10 px-3.5 rounded-full bg-forest-800/10 hover:bg-forest-800/20 text-[#0C231E] font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Admin Console</span>
            </button>
          )}

          {/* Primary Action Button */}
          <button
            onClick={onApplyNow}
            className="h-11 px-7 rounded-full bg-[#0C231E] hover:bg-[#071713] active:scale-95 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all flex items-center space-x-2 cursor-pointer"
          >
            <span>Launch App</span>
          </button>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="flex sm:hidden items-center space-x-2">
          <button
            onClick={onApplyNow}
            className="h-9 px-4 rounded-full bg-[#0C231E] text-white font-bold text-[11px] uppercase tracking-wider cursor-pointer"
          >
            Launch App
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
            <a href="#circles" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Circles Directory
            </a>
            <a href="#compare" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Compare Protocol
            </a>
            <a href="#benefits" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Benefits
            </a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Reviews &amp; Stories
            </a>
            <a href="#security" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Security Architecture
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1">
              Contact &amp; FAQ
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
        </div>
      )}
    </header>
  );
};
