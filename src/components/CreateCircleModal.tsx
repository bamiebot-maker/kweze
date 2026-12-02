import React, { useState } from 'react';
import { X, Users, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Circle } from '../types';

interface CreateCircleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCircle: (newCircle: {
    name: string;
    category: Circle['category'];
    weeklyAmount: number;
    totalRounds: number;
  }) => void;
}

export const CreateCircleModal: React.FC<CreateCircleModalProps> = ({
  isOpen,
  onClose,
  onCreateCircle,
}) => {
  const [name, setName] = useState('Marché HLM Tailors Guild');
  const [category, setCategory] = useState<Circle['category']>('Tontine');
  const [weeklyAmount, setWeeklyAmount] = useState<number>(25000);
  const [totalRounds, setTotalRounds] = useState<number>(8);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const totalPot = weeklyAmount * totalRounds;
  const potUsd = (totalPot / 610).toFixed(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a name for your savings circle.');
      return;
    }
    if (weeklyAmount < 1000) {
      setError('Weekly share must be at least 1,000 CFA.');
      return;
    }

    confetti({
      particleCount: 75,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#D6F830', '#133E2B', '#AEE6E6'],
    });

    onCreateCircle({
      name: name.trim(),
      category,
      weeklyAmount,
      totalRounds,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 select-none">
      <div className="w-full max-w-[400px] bg-[#F6F7F0] rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl border border-gray-200/50 flex flex-col max-h-[90vh] overflow-y-auto no-scrollbar animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-forest-800 text-lime-neon flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-gray-900 leading-tight">
                Start a New Savings Circle
              </h3>
              <span className="text-[11px] font-semibold text-forest-700">
                Create a safe pool for your guild or friends
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Create Circle"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Circle Name */}
          <div className="bg-white rounded-2xl p-3.5 border border-gray-200/80 shadow-soft">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Circle / Guild Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setError(null);
                setName(e.target.value);
              }}
              placeholder="e.g. Marché HLM Tailors"
              className="w-full text-sm font-extrabold text-gray-900 bg-transparent focus:outline-none"
            />
          </div>

          {/* Circle Type */}
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
              Tradition Type
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {(['Tontine', 'Esusu', 'Susu', 'Ajo'] as const).map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setCategory(type)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    category === type
                      ? 'bg-forest-800 text-lime-neon border-forest-800 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Weekly Amount */}
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
              Weekly Share Per Sister/Friend
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[10000, 25000, 50000].map((amt) => (
                <button
                  type="button"
                  key={amt}
                  onClick={() => setWeeklyAmount(amt)}
                  className={`py-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                    weeklyAmount === amt
                      ? 'bg-forest-800 text-lime-neon border-forest-800 shadow-sm'
                      : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {amt.toLocaleString()} CFA
                </button>
              ))}
            </div>
          </div>

          {/* Members / Rounds */}
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">
              Number of Members (Weeks)
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[5, 8, 10].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setTotalRounds(num)}
                  className={`py-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                    totalRounds === num
                      ? 'bg-forest-800 text-lime-neon border-forest-800 shadow-sm'
                      : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {num} Members
                </button>
              ))}
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-[#D6F830] rounded-2xl p-4 border border-forest-900/15 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-forest-900">
              <span className="flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Total Weekly Pot:</span>
              </span>
              <span className="text-base font-black">{totalPot.toLocaleString()} CFA</span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-forest-900/80">
              <span>USD-Protected Equivalent:</span>
              <span>≈ ${potUsd} USD</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[10px] font-bold text-forest-900 pt-1 border-t border-forest-900/15">
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Protected with 1-week refundable deposit &amp; Fair Cowrie Draw</span>
            </div>
          </div>

          {error && <p className="text-xs font-bold text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full h-13 py-3.5 bg-forest-800 hover:bg-forest-900 active:scale-[0.98] text-white rounded-full font-bold text-sm flex items-center justify-center space-x-2 shadow-card transition-all cursor-pointer"
          >
            <span>Launch Circle &amp; Invite Friends</span>
            <ArrowRight className="w-4 h-4 text-lime-neon" />
          </button>
        </form>
      </div>
    </div>
  );
};
