import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ children }) => {
  return (
    <div className="w-full max-w-full min-h-[100dvh] md:min-h-0 bg-[#F6F7F0] md:bg-transparent flex items-center justify-center p-0 font-sans overflow-x-hidden">
      {/* Mobile: pure full-bleed 100dvh shell. Desktop: centered 412px phone preview */}
      <div className="w-full max-w-full md:w-[412px] md:max-w-[412px] h-[100dvh] md:h-[850px] bg-[#F6F7F0] md:rounded-[48px] md:shadow-2xl flex flex-col relative overflow-hidden border-0 md:border-[10px] md:border-[#1E2320] min-w-0">
        
        {/* Desktop-only simulated phone status bar (hidden on real phones so no double notch!) */}
        <div className="hidden md:flex sticky top-0 z-50 bg-[#F6F7F0]/95 backdrop-blur-md pt-3 px-6 pb-2 items-center justify-between text-gray-900 select-none flex-shrink-0">
          <span className="text-sm font-bold tracking-tight text-gray-800">9:41</span>
          
          <div className="flex items-center justify-center w-24 h-5 bg-black rounded-full space-x-2">
            <div className="w-2.5 h-2.5 bg-[#143E2C] rounded-full border border-forest-600 animate-pulse"></div>
            <div className="w-1.5 h-1.5 bg-lime-neon rounded-full"></div>
          </div>

          <div className="flex items-center space-x-1.5 text-gray-800">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Scrollable Screen Content — min-w-0 + overflow-x-hidden stops carousels from expanding parent width */}
        <div className="flex-1 w-full min-w-0 overflow-y-auto overflow-x-hidden no-scrollbar relative flex flex-col">
          {children}
        </div>

        {/* Desktop-only home indicator bar */}
        <div className="hidden md:flex w-full justify-center py-2 bg-[#F6F7F0] select-none flex-shrink-0">
          <div className="w-32 h-1 bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
