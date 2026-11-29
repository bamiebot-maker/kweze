import React from 'react';

interface TopBannerProps {
  onLearnMore?: () => void;
}

export const TopBanner: React.FC<TopBannerProps> = ({ onLearnMore }) => {
  return (
    <div className="w-full bg-[#E5FE40] text-[#111A14] py-2 px-4 text-center text-xs font-semibold tracking-tight border-b border-[#D2EB36] flex items-center justify-center space-x-1.5 select-none transition-colors">
      <span>⚡ Protecting community savings from inflation &amp; treasurer theft. Save in Sats, cash out to Wave &amp; OPay.</span>
      <button
        onClick={onLearnMore}
        className="underline font-extrabold hover:text-black transition-colors ml-1 cursor-pointer"
      >
        See how it works &gt;
      </button>
    </div>
  );
};
