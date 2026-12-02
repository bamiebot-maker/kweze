import React from 'react';
import { Home, FileText, ShieldCheck, User, Mic } from 'lucide-react';

interface BottomNavBarProps {
  activeTab: 'home' | 'circles' | 'cards' | 'profile';
  onSelectTab: (tab: 'home' | 'circles' | 'cards' | 'profile') => void;
  onOpenVoice: () => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onSelectTab,
  onOpenVoice,
}) => {
  return (
    <div className="fixed md:absolute bottom-0 left-0 right-0 z-40 bg-[#F6F7F0]/95 backdrop-blur-md border-t border-gray-200/60 px-5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-between select-none">
      {/* Home Tab */}
      <button
        onClick={() => onSelectTab('home')}
        className={`flex flex-col items-center space-y-1 transition-all cursor-pointer ${
          activeTab === 'home' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-9 h-8 rounded-xl flex items-center justify-center ${
            activeTab === 'home' ? 'bg-forest-100 text-forest-800' : ''
          }`}
        >
          <Home className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold">Home</span>
      </button>

      {/* Activity & Schedule Tab */}
      <button
        onClick={() => onSelectTab('circles')}
        className={`flex flex-col items-center space-y-1 transition-all cursor-pointer ${
          activeTab === 'circles' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-9 h-8 rounded-xl flex items-center justify-center ${
            activeTab === 'circles' ? 'bg-forest-100 text-forest-800' : ''
          }`}
        >
          <FileText className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold">Turns</span>
      </button>

      {/* Center Floating Glowing Voice Action Button */}
      <div className="-mt-7 relative flex flex-col items-center">
        <button
          onClick={onOpenVoice}
          className="w-14 h-14 rounded-full bg-[#D6F830] hover:bg-lime-hover active:scale-95 text-forest-900 flex items-center justify-center shadow-neon border-4 border-[#F6F7F0] transition-all group cursor-pointer"
          title="Tap to speak in your language"
        >
          <div className="relative">
            <Mic className="w-6 h-6 stroke-[2.5] text-forest-900 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-forest-900 rounded-full animate-ping"></span>
          </div>
        </button>
        <span className="text-[9px] font-extrabold text-forest-900 mt-1 tracking-tight uppercase">
          Speak
        </span>
      </div>

      {/* Safe / Deposits Tab */}
      <button
        onClick={() => onSelectTab('cards')}
        className={`flex flex-col items-center space-y-1 transition-all cursor-pointer ${
          activeTab === 'cards' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-9 h-8 rounded-xl flex items-center justify-center ${
            activeTab === 'cards' ? 'bg-forest-100 text-forest-800' : ''
          }`}
        >
          <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold">Safe</span>
      </button>

      {/* Profile Tab */}
      <button
        onClick={() => onSelectTab('profile')}
        className={`flex flex-col items-center space-y-1 transition-all cursor-pointer ${
          activeTab === 'profile' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-9 h-8 rounded-xl flex items-center justify-center ${
            activeTab === 'profile' ? 'bg-forest-100 text-forest-800' : ''
          }`}
        >
          <User className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold">Profile</span>
      </button>
    </div>
  );
};
