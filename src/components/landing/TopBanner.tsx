import React from 'react';

interface TopBannerProps {
  onLearnMore?: () => void;
}

export const TopBanner: React.FC<TopBannerProps> = ({ onLearnMore }) => {
  return (
    <div className="w-full bg-[#E5FE40] text-[#111A14] py-2 px-4 text-center text-xs font-semibold tracking-tight border-b border-[#D2EB36] flex items-center justify-center space-x-1.5 select-none transition-colors">
      <span>⭐ Sovereign African Community Savings on Stellar &amp; Soroban. Save in stable USDC, cash out instantly to Wave &amp; Orange Money.</span>
      <button
        onClick={onLearnMore}
        className="underline font-extrabold hover:text-black transition-colors ml-1 cursor-pointer"
      >
        Explore Soroban Protocol &gt;
      </button>
    </div>
  );
};
