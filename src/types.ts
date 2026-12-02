export type Dialect = 'wolof' | 'pidgin' | 'french' | 'english' | 'swahili';

export interface CircleMember {
  id: string;
  name: string;
  avatar: string;
  accountCode: string; // Masked Stellar account / guild ID
  phoneOrHandle: string;
  status: 'paid' | 'pending' | 'winner' | 'guarantor';
  turnWeek: number;
  hasWon: boolean;
  securityBondLocked: boolean;
  retainedBufferCFA?: number;
  guarantorName?: string;
  reputationScore: number; // 0 - 100
}

export interface GuildApplicant {
  id: string;
  name: string;
  stall: string;
  phone: string;
  avatar: string;
  vouchedBy: string;
}

export interface Circle {
  id: string;
  name: string;
  category: 'Tontine' | 'Esusu' | 'Susu' | 'Chama' | 'Ajo';
  currency: 'XOF' | 'NGN' | 'GHS' | 'KES';
  symbol: string;
  weeklyAmount: number;
  usdcEquivalent: number;
  totalPot: number;
  currentRound: number;
  totalRounds: number;
  nextPayoutDate: string;
  recipientMemberId: string;
  status: 'active' | 'ballot_pending' | 'completed';
  cardColor: 'mint' | 'forest' | 'sage' | 'lime';
  members: CircleMember[];
  roundHistory: {
    round: number;
    winnerName: string;
    amount: number;
    payoutRail: 'Wave' | 'Orange Money' | 'OPay' | 'MoneyGram';
    timestamp: string;
    txHash: string;
    status: 'settled' | 'current' | 'upcoming';
  }[];
}

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  currency: string;
  usdcAmount: number;
  type: 'contribution' | 'payout' | 'bond' | 'swap' | 'onramp';
  isCredit: boolean;
  date: string;
  iconType: 'wave' | 'orange' | 'opay' | 'moneygram' | 'bond' | 'safe';
  status: 'confirmed' | 'pending';
}

export interface CowrieToken {
  id: number;
  assignedWeek: number;
  pickedBy: string | null;
  isRevealed: boolean;
}
