
export enum Theme {
  LIGHT = 'light',
  DARK = 'dark'
}

export enum TransactionStatus {
  COMPLETED = 'completed',
  PENDING = 'pending',
  FAILED = 'failed'
}

export enum TransactionType {
  DEPOSIT = 'deposit',
  WITHDRAWAL = 'withdrawal',
  TRANSFER = 'transfer',
  BILL_PAYMENT = 'bill_payment',
  CRYPTO_BUY = 'crypto_buy',
  CRYPTO_SELL = 'crypto_sell',
  CRYPTO_SEND = 'crypto_send',
  CRYPTO_RECEIVE = 'crypto_receive'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  currency: string;
  recipient: string;
  date: string;
  status: TransactionStatus;
}

export interface CryptoBalance {
  symbol: string;
  name: string;
  amount: number;
  usdValue: number;
  change24h: number;
}

export interface UserProfile {
  name: string;
  email: string;
  usdBalance: number;
  cryptoBalances: CryptoBalance[];
  avatar: string;
  tier: string;
  twoFactorEnabled: boolean;
}

export interface Loan {
  id: string;
  amount: number;
  interestRate: number;
  term: number; // months
  remainingBalance: number;
  status: 'active' | 'paid' | 'pending';
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: 'Utilities' | 'Internet' | 'Subscription' | 'Other';
}
