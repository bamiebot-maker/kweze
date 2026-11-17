import React from 'react';
import { Home, FileText, CreditCard, User, Mic } from 'lucide-react';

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
    <div className="absolute bottom-0 left-0 right-0 z-40 bg-[#F6F7F0]/95 backdrop-blur-md border-t border-gray-200/60 px-6 py-2 flex items-center justify-between select-none">
      {/* Home Tab */}
      <button
        onClick={() => onSelectTab('home')}
        className={`flex flex-col items-center space-y-1 transition-all ${
          activeTab === 'home' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center ${
            activeTab === 'home' ? 'bg-forest-100 text-forest-800' : ''
          }`}
        >
          <Home className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold">Home</span>
      </button>

      {/* Transactions / Circles Tab */}
      <button
        onClick={() => onSelectTab('circles')}
        className={`flex flex-col items-center space-y-1 transition-all ${
          activeTab === 'circles' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center ${
            activeTab === 'circles' ? 'bg-forest-100 text-forest-800' : ''
          }`}
        >
          <FileText className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold">Transactions</span>
      </button>

      {/* Center Floating Glowing Action Button (Matches the glowing lime circle in mockup) */}
      <div className="-mt-7 relative flex flex-col items-center">
        <button
          onClick={onOpenVoice}
          className="w-14 h-14 rounded-full bg-[#D6F830] hover:bg-lime-hover active:scale-95 text-forest-900 flex items-center justify-center shadow-neon border-4 border-[#F6F7F0] transition-all group"
          title="Hold to speak or tap for Voice AI"
        >
          <div className="relative">
            <Mic className="w-6 h-6 stroke-[2.5] text-forest-900 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-forest-900 rounded-full animate-ping"></span>
          </div>
        </button>
        <span className="text-[9px] font-extrabold text-forest-900 mt-1 tracking-tight uppercase">
          Voice AI
        </span>
      </div>

      {/* Cards / Vault Tab */}
      <button
        onClick={() => onSelectTab('cards')}
        className={`flex flex-col items-center space-y-1 transition-all ${
          activeTab === 'cards' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center ${
            activeTab === 'cards' ? 'bg-forest-100 text-forest-800' : ''
          }`}
        >
          <CreditCard className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className="text-[10px] font-bold">Cards</span>
      </button>

      {/* Profile / Nostr WoT Tab */}
      <button
        onClick={() => onSelectTab('profile')}
        className={`flex flex-col items-center space-y-1 transition-all ${
          activeTab === 'profile' ? 'text-forest-800' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center ${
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
