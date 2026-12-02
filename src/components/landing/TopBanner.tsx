import React from 'react';

interface TopBannerProps {
  onLearnMore?: () => void;
}

export const TopBanner: React.FC<TopBannerProps> = ({ onLearnMore }) => {
  return (
    <div className="w-full bg-[#E5FE40] text-[#111A14] py-2 px-4 text-center text-[11px] sm:text-xs font-semibold tracking-tight border-b border-[#D2EB36] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 select-none transition-colors">
      <span>⭐ Protect community savings from inflation &amp; theft. Save in USDC, cash out via Wave &amp; OPay.</span>
      <button
        onClick={onLearnMore}
        className="underline font-extrabold hover:text-black transition-colors cursor-pointer"
      >
        Get Started &gt;
      </button>
    </div>
  );
};
