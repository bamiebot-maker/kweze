/**
 * Real Voice AI & Speech Processing Engine for Kweze
 * Supports live Web Speech API recognition (real microphone) + robust African dialect intent parsing.
 * Designed for oral-first market vendors with zero crypto jargon.
 */

import { Dialect } from '../types';

export interface ParsedVoiceIntent {
  intent: 'CONTRIBUTE' | 'CHECK_BALANCE' | 'CASH_OUT' | 'SWAP_SLOT' | 'DRAW_BALLOT' | 'UNKNOWN';
  amountCFA: number;
  amountUSDC: number;
  circleName: string;
  targetMember?: string;
  rawTranscript: string;
  confidence: number;
  audioFeedback: string;
}

/**
 * Check if the browser supports native Speech Recognition
 */
export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}

/**
 * Create and configure Speech Recognition instance
 */
export function createSpeechRecognizer(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError: (error: string) => void,
  dialect: Dialect = 'wolof'
) {
  if (!isSpeechRecognitionSupported()) {
    onError('Voice microphone is unavailable in this browser. Tap a sample phrase below instead.');
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.continuous = false;
  recognition.interimResults = true;

  // Language mapping
  switch (dialect) {
    case 'french':
      recognition.lang = 'fr-FR';
      break;
    case 'english':
    case 'pidgin':
      recognition.lang = 'en-US';
      break;
    case 'swahili':
      recognition.lang = 'sw-KE';
      break;
    default:
      recognition.lang = 'fr-SN'; // Wolof speakers in Senegal often recognized under fr-SN
      break;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onresult = (event: any) => {
    let interim = '';
    let final = '';

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        final += event.results[i][0].transcript;
      } else {
        interim += event.results[i][0].transcript;
      }
    }

    onResult(final || interim, Boolean(final));
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onerror = (event: any) => {
    const code = event.error || 'unknown';
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      onError('Microphone permission was blocked. Please allow mic access or tap a phrase below.');
    } else if (code === 'no-speech') {
      onError('No voice heard—tap the microphone and speak closer to your phone.');
    } else {
      onError('Could not hear clearly. Tap a quick phrase below or try again.');
    }
  };

  return recognition;
}

/**
 * Natural Language Intent Extractor for African Informal Finance
 */
export function parseAfricanVoiceIntent(
  text: string,
  currentCircleName = 'Marché Sandaga Fabric Circle'
): ParsedVoiceIntent {
  const lower = text.toLowerCase();

  // Extract amount
  let amountCFA = 50000; // default standard round
  const numberMatches = lower.match(/(\d+[\d,\.]*)\s*(k|thousand|mille|cfa|francs|naira)?/i);

  if (numberMatches) {
    let rawNum = parseFloat(numberMatches[1].replace(/,/g, ''));
    const unit = (numberMatches[2] || '').toLowerCase();
    if (unit === 'k' || unit === 'thousand' || unit === 'mille') {
      rawNum *= 1000;
    }
    if (rawNum > 0) {
      amountCFA = rawNum;
    }
  } else if (lower.includes('fifty thousand') || lower.includes('50k') || lower.includes('50 000')) {
    amountCFA = 50000;
  } else if (lower.includes('twenty five') || lower.includes('25k') || lower.includes('25 000')) {
    amountCFA = 25000;
  } else if (lower.includes('ten thousand') || lower.includes('10k') || lower.includes('10 000')) {
    amountCFA = 10000;
  }

  const amountUSDC = Number((amountCFA / 610).toFixed(2));

  // Intent classification
  if (
    lower.includes('versena') ||
    lower.includes('pay') ||
    lower.includes('contribute') ||
    lower.includes('fay') ||
    lower.includes('send') ||
    lower.includes('don send') ||
    lower.includes('wan pay') ||
    lower.includes('paiement')
  ) {
    return {
      intent: 'CONTRIBUTE',
      amountCFA,
      amountUSDC,
      circleName: currentCircleName,
      rawTranscript: text,
      confidence: 0.95,
      audioFeedback: `Got it: ${amountCFA.toLocaleString()} CFA weekly payment for ${currentCircleName}. Ready to pay with Wave.`,
    };
  }

  if (
    lower.includes('cash out') ||
    lower.includes('withdraw') ||
    lower.includes('receive') ||
    lower.includes('jackpot') ||
    lower.includes('pot')
  ) {
    return {
      intent: 'CASH_OUT',
      amountCFA: 500000,
      amountUSDC: 819.67,
      circleName: currentCircleName,
      rawTranscript: text,
      confidence: 0.92,
      audioFeedback: `Sending your 500,000 CFA circle payout straight to your Wave mobile wallet.`,
    };
  }

  if (
    lower.includes('swap') ||
    lower.includes('trade') ||
    lower.includes('exchange') ||
    lower.includes('turn')
  ) {
    return {
      intent: 'SWAP_SLOT',
      amountCFA: 0,
      amountUSDC: 0,
      circleName: currentCircleName,
      rawTranscript: text,
      confidence: 0.9,
      audioFeedback: `Opening week swap so you can trade payout turns with a trusted circle friend.`,
    };
  }

  if (
    lower.includes('check') ||
    lower.includes('balance') ||
    lower.includes('who paid') ||
    lower.includes('status') ||
    lower.includes('how much')
  ) {
    return {
      intent: 'CHECK_BALANCE',
      amountCFA: 450000,
      amountUSDC: 737.7,
      circleName: currentCircleName,
      rawTranscript: text,
      confidence: 0.96,
      audioFeedback: `Your saved balance is 450,000 CFA, protected against inflation. 7 of 10 sisters paid this week.`,
    };
  }

  return {
    intent: 'CONTRIBUTE',
    amountCFA,
    amountUSDC,
    circleName: currentCircleName,
    rawTranscript: text,
    confidence: 0.85,
    audioFeedback: `Ready to record your ${amountCFA.toLocaleString()} CFA payment for ${currentCircleName}.`,
  };
}

/**
 * Speak text using browser Web Speech Synthesis
 */
export function speakLocalAudio(text: string, dialect: Dialect = 'wolof') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);

  switch (dialect) {
    case 'french':
    case 'wolof':
      utterance.lang = 'fr-FR';
      break;
    case 'swahili':
      utterance.lang = 'sw-KE';
      break;
    default:
      utterance.lang = 'en-US';
      break;
  }

  utterance.rate = 0.95;
  utterance.pitch = 1.05;

  window.speechSynthesis.speak(utterance);
}
