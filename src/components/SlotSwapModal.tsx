import React, { useState } from 'react';
import { X, Repeat, ArrowRight, Gift, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CircleMember } from '../types';

interface SlotSwapModalProps {
  isOpen: boolean;
  onClose: () => void;
  members: CircleMember[];
  userTurnWeek: number;
  onConfirmSwap: (targetMemberName: string, targetWeek: number, bonusCFA: number) => void;
}

export const SlotSwapModal: React.FC<SlotSwapModalProps> = ({
  isOpen,
  onClose,
  members,
  userTurnWeek,
  onConfirmSwap,
}) => {
  const [selectedMember, setSelectedMember] = useState<CircleMember | null>(null);
  const [bonusCFA, setBonusCFA] = useState<number>(1000);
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
    onConfirmSwap(selectedMember.name, selectedMember.turnWeek, bonusCFA);

    setTimeout(() => {
      setIsSent(false);
      setSelectedMember(null);
      onClose();
    }, 1400);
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
                Swap Payout Week
              </h3>
              <span className="text-[11px] font-semibold text-forest-700">
                Need cash sooner? Trade turns with a circle friend
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Swap Week"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Current Slot Info */}
        <div className="bg-white rounded-2xl p-3 border border-gray-200/80 shadow-soft mb-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
              Your Current Payout Week
            </span>
            <span className="text-sm font-black text-forest-900">
              Week {userTurnWeek} • 500,000 CFA
            </span>
          </div>
          <span className="bg-forest-100 text-forest-800 font-extrabold text-xs px-2.5 py-1 rounded-full">
            Scheduled
          </span>
        </div>

        {/* Member Selector */}
        <div className="mb-4">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Choose a Circle Friend to Swap With:
          </span>
          <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
            {eligibleMembers.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMember(m)}
                className={`w-full p-2.5 rounded-2xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                  selectedMember?.id === m.id
                    ? 'bg-lime-subtle border-forest-800 ring-1 ring-forest-800 shadow-sm'
                    : 'bg-white border-gray-200/80 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <img src={m.avatar} alt={m.name} className="w-9 h-9 rounded-full object-cover" />
                  <div>
                    <h5 className="text-xs font-bold text-gray-900">{m.name}</h5>
                    <span className="text-[10px] text-gray-500">Current Turn: Week {m.turnWeek}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-extrabold text-forest-800 bg-white px-2.5 py-0.5 rounded-full border border-gray-200">
                    Week {m.turnWeek}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Optional Thank-You Gift in CFA */}
        <div className="bg-white rounded-2xl p-3 border border-gray-200/80 shadow-soft mb-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-gray-800 flex items-center space-x-1">
              <Gift className="w-3.5 h-3.5 text-amber-600" />
              <span>Optional Thank-You Gift:</span>
            </span>
            <span className="text-xs font-black text-forest-900">
              {bonusCFA === 0 ? 'No extra gift' : `+${bonusCFA.toLocaleString()} CFA`}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {[0, 500, 1000, 2500].map((val) => (
              <button
                key={val}
                onClick={() => setBonusCFA(val)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                  bonusCFA === val
                    ? 'bg-forest-800 text-lime-neon border-forest-800'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {val === 0 ? 'Free' : `+${val.toLocaleString()} CFA`}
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
              ? 'bg-forest-800 hover:bg-forest-900 text-white cursor-pointer'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isSent ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-lime-neon" />
              <span>Swap Request Sent!</span>
            </>
          ) : (
            <>
              <span>Ask {selectedMember ? selectedMember.name.split(' ')[0] : 'Friend'} to Swap</span>
              <ArrowRight className="w-4 h-4 text-lime-neon" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
