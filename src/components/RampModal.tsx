import React, { useState } from 'react';
import { X, ArrowDownLeft, ArrowUpRight, Sparkles, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RampModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'deposit' | 'withdraw';
  onCompleteRamp: (amount: number, rail: string, isDeposit: boolean) => void;
}

export const RampModal: React.FC<RampModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'deposit',
  onCompleteRamp,
}) => {
  const [mode, setMode] = useState<'deposit' | 'withdraw'>(initialMode);
  const [amount, setAmount] = useState<number>(50000);
  const [selectedRail, setSelectedRail] = useState<'wave' | 'orange' | 'opay' | 'moneygram'>('wave');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Real-time Stellar USDC conversion (610 CFA = 1 USDC)
  const computedUSDC = (amount / 610).toFixed(2);

  const rails = [
    { id: 'wave' as const, name: 'Wave', label: 'Senegal & Côte d’Ivoire', badge: 'Yellow Card Anchor', iconColor: 'bg-blue-500 text-white' },
    { id: 'orange' as const, name: 'Orange Money', label: 'West Africa (USSD)', badge: 'Instant 4-Sec', iconColor: 'bg-orange-500 text-white' },
    { id: 'opay' as const, name: 'OPay / Bank', label: 'Nigeria (NGN Transfer)', badge: 'Fast Anchor', iconColor: 'bg-emerald-600 text-white' },
    { id: 'moneygram' as const, name: 'MoneyGram Access', label: 'Over 400k Retail Agent Counters', badge: 'Cash-In/Out', iconColor: 'bg-amber-500 text-white' },
  ];

  const handleExecute = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D6F830', '#133E2B', '#AEE6E6'],
      });

      onCompleteRamp(amount, selectedRail.toUpperCase(), mode === 'deposit');

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 select-none">
      <div className="w-full max-w-[400px] bg-[#F6F7F0] rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl border border-gray-200/50 flex flex-col max-h-[90vh] overflow-y-auto no-scrollbar animate-in slide-in-from-bottom duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-forest-800 text-lime-neon flex items-center justify-center">
              {mode === 'deposit' ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="text-base font-extrabold text-gray-900 leading-tight">
                {mode === 'deposit' ? 'Top Up Circle / Vault' : 'Cash Out to Mobile Money'}
              </h3>
              <span className="text-[11px] font-semibold text-forest-700">
                Stellar Anchors (Yellow Card &amp; MoneyGram)
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Toggle: Top Up vs Cash Out */}
        <div className="grid grid-cols-2 p-1 bg-white rounded-2xl border border-gray-200/80 mb-4 shadow-sm">
          <button
            onClick={() => setMode('deposit')}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              mode === 'deposit'
                ? 'bg-forest-800 text-lime-neon shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Top Up (Deposit)
          </button>
          <button
            onClick={() => setMode('withdraw')}
            className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              mode === 'withdraw'
                ? 'bg-forest-800 text-lime-neon shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Cash Out (Send)
          </button>
        </div>

        {/* Amount Input & Conversion Card */}
        <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-soft mb-4">
          <div className="flex items-center justify-between text-xs text-gray-500 font-semibold mb-1">
            <span>Enter Amount</span>
            <span>Currency: CFA (XOF)</span>
          </div>

          <div className="flex items-baseline space-x-1 mb-2">
            <span className="text-3xl font-black text-gray-900">
              {amount.toLocaleString()}
            </span>
            <span className="text-sm font-bold text-gray-500">CFA</span>
          </div>

          {/* Quick Amount Chips */}
          <div className="flex items-center gap-1.5 flex-wrap mb-3">
            {[10000, 25000, 50000, 100000].map((val) => (
              <button
                key={val}
                onClick={() => setAmount(val)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                  amount === val
                    ? 'bg-forest-800 text-white border-forest-800'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                +{val.toLocaleString()}
              </button>
            ))}
          </div>

          {/* Real-time Stellar USDC Conversion Badge */}
          <div className="bg-[#FAFBF6] rounded-2xl p-2.5 border border-forest-800/10 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-1.5">
              <span className="text-sm">⭐</span>
              <span className="font-extrabold text-forest-900">
                ${computedUSDC} Stellar USDC
              </span>
            </div>
            <span className="text-emerald-700 font-bold text-[11px]">Fee: 0.00001 XLM</span>
          </div>
        </div>

        {/* Select Payment Rail */}
        <div className="mb-4">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Select Stellar Anchor Rail:
          </span>
          <div className="space-y-2">
            {rails.map((rail) => (
              <button
                key={rail.id}
                onClick={() => setSelectedRail(rail.id)}
                className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                  selectedRail === rail.id
                    ? 'bg-lime-subtle/80 border-forest-800 shadow-sm ring-1 ring-forest-800'
                    : 'bg-white border-gray-200/80 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-sm ${rail.iconColor}`}>
                    {rail.id === 'moneygram' ? '⭐' : rail.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 leading-tight">{rail.name}</h5>
                    <span className="text-[10px] text-gray-500">{rail.label}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-extrabold bg-white px-2 py-0.5 rounded-full border border-gray-200 text-gray-700">
                    {rail.badge}
                  </span>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedRail === rail.id ? 'border-forest-800 bg-forest-800' : 'border-gray-300'
                  }`}>
                    {selectedRail === rail.id && <div className="w-1.5 h-1.5 bg-lime-neon rounded-full" />}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleExecute}
          disabled={isProcessing || isSuccess}
          className="w-full h-14 bg-forest-800 hover:bg-forest-900 active:scale-[0.98] text-white rounded-full font-bold text-sm flex items-center justify-center space-x-2 shadow-card transition-all cursor-pointer"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-lime-neon" />
              <span>Routing through Stellar Anchor...</span>
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-lime-neon" />
              <span>Settled in 3.5s!</span>
            </>
          ) : (
            <span>
              {mode === 'deposit'
                ? `Deposit ${amount.toLocaleString()} CFA via ${rails.find((r) => r.id === selectedRail)?.name}`
                : `Cash Out ${amount.toLocaleString()} CFA to ${rails.find((r) => r.id === selectedRail)?.name}`}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
