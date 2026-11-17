import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface MobileFrameProps {
  children: React.ReactNode;
}

export const MobileFrame: React.FC<MobileFrameProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#E5E8DD] flex items-center justify-center p-0 md:p-6 font-sans">
      {/* Outer Phone Shell */}
      <div className="w-full md:max-w-[412px] h-screen md:h-[870px] bg-[#F6F7F0] md:rounded-[48px] shadow-2xl flex flex-col relative overflow-hidden border-0 md:border-[10px] md:border-[#1E2320]">
        
        {/* Dynamic Island / Speaker Notch (visible on mobile layout) */}
        <div className="sticky top-0 z-50 bg-[#F6F7F0]/95 backdrop-blur-md pt-3 px-6 pb-2 flex items-center justify-between text-gray-900 select-none">
          <span className="text-sm font-bold tracking-tight text-gray-800">9:41</span>
          
          {/* Dynamic Island pill */}
          <div className="hidden md:flex items-center justify-center w-24 h-5 bg-black rounded-full space-x-2">
            <div className="w-2.5 h-2.5 bg-[#143E2C] rounded-full border border-forest-600 animate-pulse"></div>
            <div className="w-1.5 h-1.5 bg-lime-neon rounded-full"></div>
          </div>

          <div className="flex items-center space-x-1.5 text-gray-800">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Scrollable Screen Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="w-full flex justify-center py-2 bg-[#F6F7F0] select-none">
          <div className="w-32 h-1 bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};
