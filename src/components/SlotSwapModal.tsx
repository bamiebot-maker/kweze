import React, { useState } from 'react';
import { X, Repeat, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CircleMember } from '../types';

interface SlotSwapModalProps {
  isOpen: boolean;
  onClose: () => void;
  members: CircleMember[];
  userTurnWeek: number;
  onConfirmSwap: (targetMemberName: string, targetWeek: number, bonusSats: number) => void;
}

export const SlotSwapModal: React.FC<SlotSwapModalProps> = ({
  isOpen,
  onClose,
  members,
  userTurnWeek,
  onConfirmSwap,
}) => {
  const [selectedMember, setSelectedMember] = useState<CircleMember | null>(null);
  const [bonusSats, setBonusSats] = useState<number>(1000);
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const eligibleMembers = members.filter((m) => !m.hasWon && m.turnWeek !== userTurnWeek);

  const handleSendSwap = () => {
    if (!selectedMember) return;

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#D6F830', '#133E2B', '#FFA500'],
    });

    setIsSent(true);
    onConfirmSwap(selectedMember.name, selectedMember.turnWeek, bonusSats);

    setTimeout(() => {
      setIsSent(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 select-none">
      <div className="w-full max-w-[400px] bg-[#F6F7F0] rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl border border-gray-200/50 flex flex-col max-h-[90vh] overflow-y-auto no-scrollbar animate-in slide-in-from-bottom duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-forest-800 text-lime-neon flex items-center justify-center">
              <Repeat className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-gray-900 leading-tight">
                Peer-to-Peer Slot Swap
              </h3>
              <span className="text-[11px] font-semibold text-forest-700">
                Trade your payout turn with a member
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Current Slot Info */}
        <div className="bg-white rounded-2xl p-3 border border-gray-200/80 shadow-soft mb-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
              Your Current Slot
            </span>
            <span className="text-sm font-black text-forest-900">
              Week {userTurnWeek} • 500,000 CFA
            </span>
          </div>
          <span className="bg-forest-100 text-forest-800 font-extrabold text-xs px-2.5 py-1 rounded-full">
            Active
          </span>
        </div>

        {/* Member Selector */}
        <div className="mb-4">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Select Member to Swap With:
          </span>
          <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
            {eligibleMembers.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMember(m)}
                className={`w-full p-2.5 rounded-2xl border flex items-center justify-between text-left transition-all ${
                  selectedMember?.id === m.id
                    ? 'bg-lime-subtle border-forest-800 ring-1 ring-forest-800 shadow-sm'
                    : 'bg-white border-gray-200/80 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <img src={m.avatar} alt={m.name} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <h5 className="text-xs font-bold text-gray-900">{m.name}</h5>
                    <span className="text-[10px] text-gray-500">Scheduled: Week {m.turnWeek}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-extrabold text-forest-800 bg-white px-2 py-0.5 rounded-full border border-gray-200">
                    Week {m.turnWeek}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Optional Sats Sweetener / Bounty */}
        <div className="bg-white rounded-2xl p-3 border border-gray-200/80 shadow-soft mb-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-gray-800 flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Offer Sats Bonus (Incentive):</span>
            </span>
            <span className="text-xs font-black text-forest-900">
              +{bonusSats.toLocaleString()} sats
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {[500, 1000, 2500, 5000].map((sats) => (
              <button
                key={sats}
                onClick={() => setBonusSats(sats)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                  bonusSats === sats
                    ? 'bg-forest-800 text-lime-neon border-forest-800'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                +{sats} sats
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleSendSwap}
          disabled={!selectedMember || isSent}
          className={`w-full h-14 rounded-full font-bold text-sm flex items-center justify-center space-x-2 shadow-card transition-all ${
            selectedMember
              ? 'bg-forest-800 hover:bg-forest-900 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isSent ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-lime-neon" />
              <span>Swap Offer Broadcast on Nostr!</span>
            </>
          ) : (
            <>
              <span>Propose Swap with {selectedMember ? selectedMember.name.split(' ')[0] : '...'}</span>
              <ArrowRight className="w-4 h-4 text-lime-neon" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
