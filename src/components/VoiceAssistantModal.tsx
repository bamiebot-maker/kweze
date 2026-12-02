import React, { useState } from 'react';
import { X, Mic, Volume2, Sparkles, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Dialect } from '../types';
import {
  createSpeechRecognizer,
  isSpeechRecognitionSupported,
  parseAfricanVoiceIntent,
  speakLocalAudio,
  ParsedVoiceIntent,
} from '../services/voiceAi';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDialect: Dialect;
  onDialectChange: (dialect: Dialect) => void;
  onPaymentSuccess: (amount: number, circleName: string) => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  selectedDialect,
  onPaymentSuccess,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedIntent, setParsedIntent] = useState<ParsedVoiceIntent | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [receiptNotice, setReceiptNotice] = useState<string | null>(null);

  const sampleVoicePrompts: { dialect: Dialect; text: string; label: string; flag: string }[] = [
    {
      dialect: 'wolof',
      label: 'Wolof (Dakar)',
      flag: '🇸🇳',
      text: 'Mame Diarra, versena 50,000 CFA ci tontine bi.',
    },
    {
      dialect: 'pidgin',
      label: 'Pidgin (Lagos)',
      flag: '🇳🇬',
      text: 'I wan pay my 50k weekly contribution for Sandaga Circle.',
    },
    {
      dialect: 'french',
      label: 'Français',
      flag: '🇫🇷',
      text: 'Paiement de 50 000 francs effectué pour la tontine Sandaga.',
    },
    {
      dialect: 'english',
      label: 'English',
      flag: '🇬🇧',
      text: 'Contribute 50,000 CFA to Sandaga Market Circle with Wave.',
    },
  ];

  if (!isOpen) return null;

  const handleStartLiveMic = () => {
    setMicError(null);
    if (!isSpeechRecognitionSupported()) {
      setMicError('Live voice microphone is not available in this browser. Tap any phrase below to test.');
      handleSimulatePrompt(sampleVoicePrompts[0].text);
      return;
    }

    setIsListening(true);
    setTranscript('');
    setParsedIntent(null);
    setReceiptNotice(null);

    const recognizer = createSpeechRecognizer(
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          setIsListening(false);
          setIsProcessing(true);
          const intent = parseAfricanVoiceIntent(text);
          setParsedIntent(intent);
          setIsProcessing(false);
          speakLocalAudio(intent.audioFeedback, selectedDialect);
        }
      },
      (error) => {
        setMicError(error);
        setIsListening(false);
      },
      selectedDialect
    );

    if (recognizer) {
      try {
        recognizer.start();
      } catch {
        setMicError('Could not open microphone. Tap a sample phrase below.');
        setIsListening(false);
      }
    }
  };

  const handleSimulatePrompt = (promptText: string) => {
    setMicError(null);
    setIsListening(true);
    setTranscript('');
    setParsedIntent(null);
    setReceiptNotice(null);

    speakLocalAudio(promptText, selectedDialect);

    setTimeout(() => {
      setTranscript(promptText);
      setIsListening(false);
      setIsProcessing(true);

      setTimeout(() => {
        setIsProcessing(false);
        const intent = parseAfricanVoiceIntent(promptText);
        setParsedIntent(intent);
      }, 500);
    }, 900);
  };

  const handleConfirmAndPay = async () => {
    if (!parsedIntent) return;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D6F830', '#133E2B', '#AEE6E6'],
    });

    setReceiptNotice('Saving your receipt inside your Community Safe...');

    const responseAudio =
      selectedDialect === 'wolof'
        ? 'Sa fay bi jotna! Jërëjëf.'
        : 'Payment confirmed! Receipt saved in your Community Safe.';
    speakLocalAudio(responseAudio, selectedDialect);

    onPaymentSuccess(parsedIntent.amountCFA, parsedIntent.circleName);

    setTimeout(() => {
      setReceiptNotice(null);
      setParsedIntent(null);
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
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-gray-900 leading-tight">
                Kweze Voice Helper
              </h3>
              <span className="text-[11px] font-semibold text-forest-700">
                Speak naturally in Wolof, Pidgin, or French
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Voice Helper"
            className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 shadow-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Central Pulsating Voice Orb */}
        <div className="w-full flex flex-col items-center justify-center py-6 bg-white rounded-3xl border border-gray-200/80 shadow-soft mb-4">
          <div className="relative flex items-center justify-center">
            <div
              className={`absolute w-32 h-32 rounded-full bg-lime-neon/20 transition-all duration-700 ${
                isListening ? 'scale-125 animate-ping opacity-75' : 'scale-100'
              }`}
            ></div>
            <div
              className={`absolute w-24 h-24 rounded-full bg-forest-800/10 transition-all duration-500 ${
                isListening ? 'scale-110' : 'scale-95'
              }`}
            ></div>

            <button
              onClick={handleStartLiveMic}
              className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-card transition-all active:scale-95 cursor-pointer ${
                isListening
                  ? 'bg-lime-neon text-forest-900 ring-4 ring-forest-800'
                  : 'bg-forest-800 hover:bg-forest-900 text-lime-neon'
              }`}
              title="Tap to speak with your microphone"
            >
              <Mic className="w-7 h-7 stroke-[2.5]" />
            </button>
          </div>

          <span className="text-xs font-bold text-gray-700 mt-4 text-center px-4">
            {isListening
              ? '🎙️ Listening to your voice...'
              : isProcessing
              ? 'Understanding what you asked...'
              : 'Tap the green microphone to speak, or tap a phrase below'}
          </span>

          {transcript && (
            <div className="mt-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-2xl max-w-[320px] text-center">
              <span className="text-[11px] font-semibold text-gray-800 italic">
                "{transcript}"
              </span>
            </div>
          )}
        </div>

        {/* Clear Friendly Mic Error Notice */}
        {micError && (
          <div className="mb-4 p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-bold flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
            <span>{micError}</span>
          </div>
        )}

        {/* Quick Click-to-Test Dialect Prompts */}
        <div className="mb-4">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Try Speaking Phrases:
          </span>
          <div className="space-y-1.5">
            {sampleVoicePrompts.map((p) => (
              <button
                key={p.dialect}
                onClick={() => handleSimulatePrompt(p.text)}
                className="w-full text-left px-3.5 py-2.5 bg-white hover:bg-lime-subtle/80 active:scale-[0.99] border border-gray-200/80 rounded-2xl flex items-center justify-between text-xs transition-all shadow-sm group cursor-pointer"
              >
                <div className="flex items-center space-x-2 truncate">
                  <span className="text-base">{p.flag}</span>
                  <div className="truncate">
                    <span className="font-bold text-gray-900 block leading-tight">
                      {p.label}
                    </span>
                    <span className="text-[11px] text-gray-500 truncate block">
                      "{p.text}"
                    </span>
                  </div>
                </div>
                <Volume2 className="w-4 h-4 text-forest-700 group-hover:text-forest-900 flex-shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>

        {/* Parsed Intent Result Card */}
        {parsedIntent && (
          <div className="bg-lime-subtle border-2 border-forest-800/30 rounded-3xl p-4 shadow-card mb-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1.5 text-forest-900 font-extrabold text-xs">
                <Sparkles className="w-4 h-4 text-forest-800" />
                <span>Ready to Pay</span>
              </div>
              <span className="text-[10px] font-extrabold bg-forest-800 text-lime-neon px-2 py-0.5 rounded-full">
                Understood ({Math.round(parsedIntent.confidence * 100)}%)
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-forest-950 mb-3">
              <div className="flex justify-between">
                <span className="text-forest-900/70">Circle:</span>
                <span className="font-bold">{parsedIntent.circleName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-forest-900/70">Amount:</span>
                <span className="font-black text-sm">
                  {parsedIntent.amountCFA.toLocaleString()} CFA{' '}
                  <span className="text-[10px] font-semibold text-forest-800">
                    (${parsedIntent.amountUSDC} USD protected)
                  </span>
                </span>
              </div>
            </div>

            {receiptNotice && (
              <div className="text-[11px] font-bold text-forest-900 bg-white/80 p-2.5 rounded-xl mb-3 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-forest-800 animate-pulse" />
                <span>{receiptNotice}</span>
              </div>
            )}

            <button
              onClick={handleConfirmAndPay}
              className="w-full h-12 bg-forest-800 hover:bg-forest-900 text-white rounded-full font-bold text-xs flex items-center justify-center space-x-2 shadow-card active:scale-95 transition-all cursor-pointer"
            >
              <span>Confirm &amp; Pay {parsedIntent.amountCFA.toLocaleString()} CFA with Wave</span>
              <ArrowRight className="w-4 h-4 text-lime-neon" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
