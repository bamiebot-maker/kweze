import React, { useState, useEffect } from 'react';
import { X, Mic, Volume2, Sparkles, ArrowRight, Radio } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Dialect } from '../types';
import {
  createSpeechRecognizer,
  isSpeechRecognitionSupported,
  parseAfricanVoiceIntent,
  speakLocalAudio,
  ParsedVoiceIntent,
} from '../services/voiceAi';
import {
  getOrCreateNostrIdentity,
  createContributionEvent,
  publishToNostrRelays,
} from '../services/nostr';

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
  const [isLiveMic, setIsLiveMic] = useState(false);
  const [nostrPublishNotice, setNostrPublishNotice] = useState<string | null>(null);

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
    if (!isSpeechRecognitionSupported()) {
      handleSimulatePrompt(sampleVoicePrompts[0].text);
      return;
    }

    setIsLiveMic(true);
    setIsListening(true);
    setTranscript('');
    setParsedIntent(null);
    setNostrPublishNotice(null);

    const recognizer = createSpeechRecognizer(
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          setIsListening(false);
          setIsProcessing(true);
          const intent = parseAfricanVoiceIntent(text);
          setParsedIntent(intent);
          setIsProcessing(false);
        }
      },
      (error) => {
        console.warn('Speech error:', error);
        setIsListening(false);
      },
      selectedDialect
    );

    if (recognizer) {
      try {
        recognizer.start();
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const handleSimulatePrompt = (promptText: string) => {
    setIsLiveMic(false);
    setIsListening(true);
    setTranscript('');
    setParsedIntent(null);
    setNostrPublishNotice(null);

    // Speak audio prompt using browser speech synthesis
    speakLocalAudio(promptText, selectedDialect);

    setTimeout(() => {
      setTranscript(promptText);
      setIsListening(false);
      setIsProcessing(true);

      setTimeout(() => {
        setIsProcessing(false);
        const intent = parseAfricanVoiceIntent(promptText);
        setParsedIntent(intent);
      }, 600);
    }, 1100);
  };

  const handleConfirmAndPay = async () => {
    if (!parsedIntent) return;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D6F830', '#133E2B', '#AEE6E6'],
    });

    // 1. Real Nostr Event creation & signing!
    const identity = getOrCreateNostrIdentity();
    const event = await createContributionEvent(
      'sandaga_circle_1',
      parsedIntent.amountCFA,
      `ln_hash_${Date.now()}`,
      'Wave Mobile Money',
      identity
    );

    setNostrPublishNotice(`⚡ Nostr Kind 1059 event signed & broadcasting...`);

    // 2. Publish to live Nostr relays in background
    publishToNostrRelays(event).then((results) => {
      const okCount = results.filter((r) => r.status === 'ok').length;
      setNostrPublishNotice(`🟣 Published to ${okCount} Nostr relays (wss://nos.lol, wss://relay.damus.io)`);
    });

    // 3. Audio voice response back
    const responseAudio =
      selectedDialect === 'wolof'
        ? 'Sa fay bi jotna. 7 ci 10 nit fay nañu.'
        : 'Payment confirmed. 7 of 10 members paid.';
    speakLocalAudio(responseAudio, selectedDialect);

    onPaymentSuccess(parsedIntent.amountCFA, parsedIntent.circleName);

    setTimeout(() => {
      onClose();
    }, 1800);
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
                Kweze Voice Assistant
              </h3>
              <span className="text-[11px] font-semibold text-forest-700">
                Real Web Speech AI & Nostr Event Signing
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

        {/* Central Pulsating Voice Orb / Wave */}
        <div className="w-full flex flex-col items-center justify-center py-6 bg-white rounded-3xl border border-gray-200/80 shadow-soft mb-4">
          <div className="relative flex items-center justify-center">
            {/* Animated rings */}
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

            {/* Main Microphone Button */}
            <button
              onClick={handleStartLiveMic}
              className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center shadow-card transition-all active:scale-95 ${
                isListening
                  ? 'bg-lime-neon text-forest-900 ring-4 ring-forest-800'
                  : 'bg-forest-800 hover:bg-forest-900 text-lime-neon'
              }`}
              title="Click to speak with your real microphone"
            >
              <Mic className="w-7 h-7 stroke-[2.5]" />
            </button>
          </div>

          <span className="text-xs font-bold text-gray-700 mt-4">
            {isListening
              ? '🎙️ Listening to real microphone...'
              : isProcessing
              ? '⚡ AI parsing intent into Nostr event...'
              : 'Tap mic to speak with real audio or test below'}
          </span>

          {transcript && (
            <div className="mt-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-2xl max-w-[320px] text-center">
              <span className="text-[11px] font-semibold text-gray-800 italic">
                "{transcript}"
              </span>
            </div>
          )}
        </div>

        {/* Quick Click-to-Test Dialect Prompts */}
        <div className="mb-4">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Try African Voice Prompts:
          </span>
          <div className="space-y-1.5">
            {sampleVoicePrompts.map((p) => (
              <button
                key={p.dialect}
                onClick={() => handleSimulatePrompt(p.text)}
                className="w-full text-left px-3.5 py-2.5 bg-white hover:bg-lime-subtle/80 active:scale-[0.99] border border-gray-200/80 rounded-2xl flex items-center justify-between text-xs transition-all shadow-sm group"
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
                <span>Extracted Action: {parsedIntent.intent}</span>
              </div>
              <span className="text-[10px] font-extrabold bg-forest-800 text-lime-neon px-2 py-0.5 rounded-full">
                {Math.round(parsedIntent.confidence * 100)}% Match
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
                  <span className="text-[10px] font-medium text-forest-800">
                    (≈ {parsedIntent.amountSats.toLocaleString()} sats)
                  </span>
                </span>
              </div>
            </div>

            {nostrPublishNotice && (
              <div className="text-[10px] font-mono text-forest-900 bg-white/70 p-2 rounded-xl mb-3 flex items-center space-x-1.5">
                <Radio className="w-3.5 h-3.5 text-forest-800 animate-pulse" />
                <span>{nostrPublishNotice}</span>
              </div>
            )}

            <button
              onClick={handleConfirmAndPay}
              className="w-full h-12 bg-forest-800 hover:bg-forest-900 text-white rounded-full font-bold text-xs flex items-center justify-center space-x-2 shadow-card active:scale-95 transition-all"
            >
              <span>Sign Nostr Event & Pay {parsedIntent.amountCFA.toLocaleString()} CFA</span>
              <ArrowRight className="w-4 h-4 text-lime-neon" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
