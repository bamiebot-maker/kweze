import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CowrieToken } from '../types';

interface CowrieBallotModalProps {
  cowries: CowrieToken[];
  isOpen: boolean;
  onClose: () => void;
  onPickCowrie: (cowrieId: number) => void;
}

export const CowrieBallotModal: React.FC<CowrieBallotModalProps> = ({
  cowries,
  isOpen,
  onClose,
  onPickCowrie,
}) => {
  const [selectedToken, setSelectedToken] = useState<CowrieToken | null>(null);
  const [hasPicked, setHasPicked] = useState(false);

  if (!isOpen) return null;

  const handleSelect = (cowrie: CowrieToken) => {
    if (cowrie.isRevealed) {
      setSelectedToken(cowrie);
      return;
    }

    if (hasPicked) return;

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#D6F830', '#133E2B', '#AEE6E6', '#FFB800'],
    });

    onPickCowrie(cowrie.id);
    setSelectedToken({ ...cowrie, isRevealed: true, pickedBy: 'Mama Aissatou (You)' });
    setHasPicked(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 select-none">
      <div className="w-full max-w-[400px] bg-[#F6F7F0] rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl border border-gray-200/50 flex flex-col max-h-[90vh] overflow-y-auto no-scrollbar animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🐚</span>
            <div>
              <h3 className="text-base font-extrabold text-gray-900 leading-tight">
                Fair Cowrie Shell Draw
              </h3>
              <span className="text-[11px] font-semibold text-forest-700">
                Tirage au Sort • Locked Fair Order
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Cowrie Draw"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Traditional Market Ballot Rule Banner */}
        <div className="bg-lime-subtle border border-lime-neon/60 rounded-2xl p-3 mb-4 text-forest-900">
          <div className="flex items-start space-x-2">
            <Sparkles className="w-4 h-4 text-forest-800 flex-shrink-0 mt-0.5" />
            <p className="text-xs font-semibold leading-relaxed">
              <span className="font-extrabold">The One-Pick Rule:</span> Tap any closed shell once to open your payout week. Nobody can peek, redraw, or change your turn!
            </p>
          </div>
        </div>

        {/* 10 Cowrie Shells Grid */}
        <div className="grid grid-cols-5 gap-2.5 mb-5">
          {cowries.map((cowrie) => {
            const isUserPick = cowrie.pickedBy?.includes('You');
            return (
              <button
                key={cowrie.id}
                onClick={() => handleSelect(cowrie)}
                disabled={cowrie.isRevealed && !isUserPick}
                className={`h-20 rounded-2xl flex flex-col items-center justify-center p-1.5 transition-all relative ${
                  isUserPick
                    ? 'bg-forest-800 text-lime-neon ring-4 ring-lime-neon/40 shadow-card scale-105 cursor-pointer'
                    : cowrie.isRevealed
                    ? 'bg-white border border-gray-200 opacity-75 text-gray-500'
                    : 'bg-white hover:bg-lime-subtle border-2 border-forest-800/20 active:scale-95 shadow-sm cursor-pointer'
                }`}
              >
                {cowrie.isRevealed ? (
                  <>
                    <span className={`text-sm font-black mb-0.5 ${isUserPick ? 'text-lime-neon' : 'text-gray-900'}`}>
                      W{cowrie.assignedWeek}
                    </span>
                    <span className={`text-[8px] font-semibold truncate w-full text-center ${isUserPick ? 'text-white' : 'text-gray-500'}`}>
                      {isUserPick ? 'YOU' : cowrie.pickedBy?.split(' ')[0]}
                    </span>
                    <div className="w-3 h-3 rounded-full bg-forest-700 text-white flex items-center justify-center text-[7px] mt-1">
                      ✓
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-2xl filter drop-shadow hover:scale-110 transition-transform">
                      🐚
                    </span>
                    <span className="text-[9px] font-extrabold text-forest-800 mt-1">
                      #{cowrie.id}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Result Card if Picked or Selected */}
        {selectedToken && (
          <div className="bg-white rounded-2xl p-4 border border-forest-700/20 shadow-soft mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                Payout Turn Result
              </span>
              <span className="text-xs font-extrabold text-forest-800 bg-forest-100 px-2.5 py-0.5 rounded-full">
                Week {selectedToken.assignedWeek}
              </span>
            </div>
            <h4 className="text-lg font-black text-gray-900">
              Pot Payout: 500,000 CFA
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              Assigned to: <span className="font-bold text-forest-800">{selectedToken.pickedBy || 'Open'}</span>
            </p>
          </div>
        )}

        {/* Plain-Language Fairness Guarantee */}
        <div className="bg-white/85 rounded-xl p-3 border border-gray-200/60 flex items-center space-x-2 text-[11px] text-gray-700 font-medium">
          <ShieldCheck className="w-4 h-4 text-forest-800 flex-shrink-0" />
          <span>
            100% Fair Draw Seal: Order is randomly shuffled and locked by the community safe—never controlled by one person.
          </span>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-4 h-12 bg-forest-800 hover:bg-forest-900 text-white rounded-full font-bold text-sm shadow-card cursor-pointer"
        >
          Confirm &amp; Close
        </button>
      </div>
    </div>
  );
};
