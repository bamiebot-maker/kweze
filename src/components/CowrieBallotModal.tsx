import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CowrieToken } from '../types';

interface CowrieBallotModalProps {
  cowries: CowrieToken[];
  isOpen: boolean;
  onClose: () => void;
  onPickCowrie: (cowrieId: number) => void;
}

function playShellFlipChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.14); // G5
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Audio playback optional
  }
}

export const CowrieBallotModal: React.FC<CowrieBallotModalProps> = ({
  cowries,
  isOpen,
  onClose,
  onPickCowrie,
}) => {
  const existingUserPick = cowries.find((c) => c.pickedBy?.includes('You')) || null;
  const [selectedToken, setSelectedToken] = useState<CowrieToken | null>(existingUserPick);

  if (!isOpen) return null;

  const hasPicked = Boolean(existingUserPick);
  const displayedToken = selectedToken || existingUserPick;

  const handleSelect = (cowrie: CowrieToken) => {
    if (cowrie.isRevealed) {
      setSelectedToken(cowrie);
      return;
    }

    if (hasPicked) return;

    playShellFlipChime();
    confetti({
      particleCount: 85,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#D6F830', '#133E2B', '#AEE6E6', '#FFB800'],
    });

    onPickCowrie(cowrie.id);
    setSelectedToken({ ...cowrie, isRevealed: true, pickedBy: 'Mama Aissatou (You)' });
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
            {hasPicked ? (
              <Lock className="w-4 h-4 text-forest-800 flex-shrink-0 mt-0.5" />
            ) : (
              <Sparkles className="w-4 h-4 text-forest-800 flex-shrink-0 mt-0.5" />
            )}
            <p className="text-xs font-semibold leading-relaxed">
              {hasPicked ? (
                <>
                  <span className="font-extrabold">Your Turn Is Locked:</span> You opened Shell #
                  {existingUserPick?.id} (Week {existingUserPick?.assignedWeek}). One pick per member keeps the draw 100% fair!
                </>
              ) : (
                <>
                  <span className="font-extrabold">The One-Pick Rule:</span> Tap any closed shell once to open your payout week. Nobody can peek, redraw, or change your turn!
                </>
              )}
            </p>
          </div>
        </div>

        {/* Traditional Woven Raffia Mat Container for 10 Cowrie Shells */}
        <div
          className="rounded-3xl p-3.5 mb-5 border-2 border-[#CBB98A] shadow-inner"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, #EFE5C7 0px, #EFE5C7 8px, #E7D9B3 8px, #E7D9B3 16px)',
          }}
        >
          <div className="grid grid-cols-5 gap-2">
            {cowries.map((cowrie) => {
              const isUserPick = cowrie.pickedBy?.includes('You');
              const isDisabledUnpicked = !cowrie.isRevealed && hasPicked;
              return (
                <button
                  key={cowrie.id}
                  onClick={() => handleSelect(cowrie)}
                  disabled={isDisabledUnpicked}
                  className={`h-20 rounded-2xl flex flex-col items-center justify-center p-1.5 transition-all relative ${
                    isUserPick
                      ? 'bg-forest-800 text-lime-neon ring-4 ring-lime-neon/60 shadow-card scale-105 cursor-pointer'
                      : cowrie.isRevealed
                      ? 'bg-white/95 border border-[#CBB98A] text-gray-600 cursor-pointer'
                      : isDisabledUnpicked
                      ? 'bg-white/60 border border-[#CBB98A]/60 opacity-55 cursor-not-allowed'
                      : 'bg-white hover:bg-lime-subtle border-2 border-forest-800/30 active:scale-95 shadow-sm cursor-pointer'
                  }`}
                >
                  {cowrie.isRevealed ? (
                    <>
                      <span
                        className={`text-sm font-black mb-0.5 ${
                          isUserPick ? 'text-lime-neon' : 'text-gray-900'
                        }`}
                      >
                        W{cowrie.assignedWeek}
                      </span>
                      <span
                        className={`text-[8px] font-semibold truncate w-full text-center ${
                          isUserPick ? 'text-white' : 'text-gray-500'
                        }`}
                      >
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
        </div>

        {/* Result Card */}
        {displayedToken && (
          <div className="bg-white rounded-2xl p-4 border border-forest-700/20 shadow-soft mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                Payout Turn Assignment
              </span>
              <span className="text-xs font-extrabold text-forest-800 bg-forest-100 px-2.5 py-0.5 rounded-full">
                Week {displayedToken.assignedWeek}
              </span>
            </div>
            <h4 className="text-lg font-black text-gray-900">
              Pot Payout: 500,000 CFA
            </h4>
            <p className="text-xs text-gray-600 mt-1">
              Assigned to:{' '}
              <span className="font-bold text-forest-800">
                {displayedToken.pickedBy || 'Open'}
              </span>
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
