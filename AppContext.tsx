
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Theme, UserProfile, Transaction, Loan, Bill, TransactionStatus, TransactionType, CryptoBalance } from './types';
import { MOCK_TRANSACTIONS, MOCK_BILLS } from './constants';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, 'id' | 'date' | 'status'>) => void;
  loans: Loan[];
  bills: Bill[];
  addBill: (bill: Omit<Bill, 'id'>) => void;
  payBill: (billId: string) => void;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || Theme.DARK);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS as Transaction[]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [bills, setBills] = useState<Bill[]>(MOCK_BILLS as Bill[]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === Theme.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    // Simulate auth check
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const toggleTheme = () => setTheme(prev => prev === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);

  const login = (email: string) => {
    const mockUser: UserProfile = {
      name: 'Alexander Pierce',
      email: email,
      usdBalance: 12450.75,
      cryptoBalances: [
        { symbol: 'BTC', name: 'Bitcoin', amount: 1.45, usdValue: 92450.20, change24h: 2.5 },
        { symbol: 'ETH', name: 'Ethereum', amount: 12.8, usdValue: 3240.50, change24h: -1.2 },
        { symbol: 'USDT', name: 'Tether', amount: 5200.50, usdValue: 1.00, change24h: 0.01 },
        { symbol: 'SOL', name: 'Solana', amount: 145.2, usdValue: 142.30, change24h: 5.4 },
        { symbol: 'USDC', name: 'USD Coin', amount: 1200.0, usdValue: 1.00, change24h: 0.0 },
        { symbol: 'MATIC', name: 'Polygon', amount: 8400.0, usdValue: 0.72, change24h: -3.1 }
      ],
      avatar: 'https://picsum.photos/seed/alex/200',
      tier: 'Platinum',
      twoFactorEnabled: true
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const addTransaction = (t: Omit<Transaction, 'id' | 'date' | 'status'>) => {
    const newTx: Transaction = {
      ...t,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      status: TransactionStatus.COMPLETED
    };
    setTransactions(prev => [newTx, ...prev]);
    
    // Update balance
    if (user) {
      if (t.type === TransactionType.CRYPTO_SEND) {
        const updatedCrypto = user.cryptoBalances.map(asset => {
          if (asset.symbol === t.currency) {
            return { ...asset, amount: Math.max(0, asset.amount - t.amount) };
          }
          return asset;
        });
        setUser({ ...user, cryptoBalances: updatedCrypto });
      } else {
        const isDeduction = [TransactionType.WITHDRAWAL, TransactionType.TRANSFER, TransactionType.BILL_PAYMENT, TransactionType.CRYPTO_BUY].includes(t.type);
        const amountDiff = isDeduction ? -t.amount : t.amount;
        setUser({
          ...user,
          usdBalance: user.usdBalance + amountDiff
        });
      }
    }
  };

  const addBill = (bill: Omit<Bill, 'id'>) => {
    const newBill = { ...bill, id: Math.random().toString(36).substr(2, 9) };
    setBills(prev => [...prev, newBill]);
  };

  const payBill = (billId: string) => {
    const billToPay = bills.find(b => b.id === billId);
    if (billToPay) {
      addTransaction({
        type: TransactionType.BILL_PAYMENT,
        amount: billToPay.amount,
        currency: 'USD',
        recipient: billToPay.name
      });
      setBills(prev => prev.filter(b => b.id !== billId));
    }
  };

  return (
    <AppContext.Provider value={{
      theme, toggleTheme, user, setUser, transactions, addTransaction, loans, bills, addBill, payBill,
      isAuthenticated: !!user, login, logout, isLoading
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
