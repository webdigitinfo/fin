
import React from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  ArrowRightLeft, 
  Download, 
  Upload, 
  Banknote, 
  CreditCard, 
  BarChart3, 
  MessageSquare, 
  Settings, 
  User, 
  HelpCircle,
  IdCard
} from 'lucide-react';

export const NAVIGATION_ITEMS = [
  { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
  { name: 'Wallet', path: '/wallet', icon: <Wallet size={20} /> },
  { name: 'Cards', path: '/cards', icon: <IdCard size={20} /> },
  { name: 'Transactions', path: '/transactions', icon: <ArrowRightLeft size={20} /> },
  { name: 'Loans', path: '/loans', icon: <Banknote size={20} /> },
  { name: 'Bill Payments', path: '/bills', icon: <CreditCard size={20} /> },
  { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
  { name: 'AI Assistant', path: '/ai', icon: <MessageSquare size={20} /> },
  { name: 'Support', path: '/support', icon: <HelpCircle size={20} /> },
  { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  { name: 'Profile', path: '/profile', icon: <User size={20} /> },
];

export const MOCK_TRANSACTIONS = [
  { id: '1', type: 'transfer', amount: 150.00, currency: 'USD', recipient: 'Amazon Inc.', date: '2024-05-20', status: 'completed' },
  { id: '2', type: 'deposit', amount: 2400.00, currency: 'USD', recipient: 'Salary Deposit', date: '2024-05-18', status: 'completed' },
  { id: '3', type: 'crypto_buy', amount: 0.0045, currency: 'BTC', recipient: 'Coinbase', date: '2024-05-15', status: 'pending' },
  { id: '4', type: 'bill_payment', amount: 85.20, currency: 'USD', recipient: 'Comcast', date: '2024-05-14', status: 'completed' },
  { id: '5', type: 'withdrawal', amount: 200.00, currency: 'USD', recipient: 'ATM Withdrawal', date: '2024-05-10', status: 'failed' },
];

export const MOCK_BILLS = [
  { id: 'b1', name: 'Netflix Subscription', amount: 19.99, dueDate: '2024-06-01', category: 'Subscription' },
  { id: 'b2', name: 'Electricity Bill', amount: 124.50, dueDate: '2024-06-05', category: 'Utilities' },
  { id: 'b3', name: 'Gigabit Fiber', amount: 79.99, dueDate: '2024-06-10', category: 'Internet' },
];
