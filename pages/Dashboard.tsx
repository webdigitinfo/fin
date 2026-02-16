
import React from 'react';
import { useAppContext } from '../AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, ArrowUpRight, ArrowDownLeft, 
  CreditCard, Wallet, Banknote, MoreHorizontal, IdCard
} from 'lucide-react';
import { TransactionType, Theme } from '../types';

const Dashboard: React.FC = () => {
  const { user, transactions, theme } = useAppContext();
  const navigate = useNavigate();

  const purpleAccent = theme === Theme.DARK ? '#FF2EFF' : '#800080';

  const chartData = [
    { name: 'Mon', income: 4000, expense: 2400 },
    { name: 'Tue', income: 3000, expense: 1398 },
    { name: 'Wed', income: 2000, expense: 9800 },
    { name: 'Thu', income: 2780, expense: 3908 },
    { name: 'Fri', income: 1890, expense: 4800 },
    { name: 'Sat', income: 2390, expense: 3800 },
    { name: 'Sun', income: 3490, expense: 4300 },
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Balance Card */}
        <div className="col-span-1 md:col-span-2 custom-gradient p-8 rounded-3xl text-white shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <Wallet size={120} />
          </div>
          <div className="relative z-10">
            <p className="text-purple-100 text-sm font-medium mb-1">Total Balance</p>
            <h2 className="text-4xl font-bold mb-8">${user?.usdBalance.toLocaleString()}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-effect p-4 rounded-2xl bg-white/10">
                <p className="text-xs text-purple-100 mb-1">Monthly Income</p>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold">$8,450.00</span>
                  <TrendingUp size={16} className="text-purple-300" />
                </div>
              </div>
              <div className="glass-effect p-4 rounded-2xl bg-white/10">
                <p className="text-xs text-purple-100 mb-1">Monthly Spending</p>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold">$3,120.50</span>
                  <TrendingDown size={16} className="text-red-300" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access Card */}
        <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-500">
                <IdCard size={24} />
              </div>
              <button onClick={() => navigate('/cards')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">Virtual Cards</p>
            <h2 className="text-2xl font-bold mb-1 dark:text-white">Active Cards</h2>
            <p className="text-purple-500 text-sm font-medium mb-4">2 Cards Linked</p>
          </div>
          <button 
            onClick={() => navigate('/cards')}
            className="w-full bg-gray-100 dark:bg-gray-800 py-3 rounded-xl text-sm font-black uppercase tracking-widest dark:text-white transition-all hover:bg-purple-500 hover:text-white"
          >
            Manage Cards
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-6 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg dark:text-white">Income vs Expense</h3>
            <select className="bg-gray-50 dark:bg-gray-900 border-none rounded-lg text-sm px-3 py-2 outline-none dark:text-gray-300">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={purpleAccent} stopOpacity={0.1}/>
                    <stop offset="95%" stopColor={purpleAccent} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888822" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Area type="monotone" dataKey="income" stroke={purpleAccent} fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
                <Area type="monotone" dataKey="expense" stroke="#f43f5e" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-6 rounded-3xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg dark:text-white">Recent Activity</h3>
            <button className="text-purple-500 text-sm font-semibold hover:underline">See All</button>
          </div>
          <div className="space-y-4">
            {transactions.slice(0, 5).map(tx => (
              <div key={tx.id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-2xl transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    tx.type === TransactionType.DEPOSIT ? 'bg-purple-50 text-purple-500 dark:bg-purple-900/20' : 'bg-red-50 text-red-500 dark:bg-red-900/20'
                  }`}>
                    {tx.type === TransactionType.DEPOSIT ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold dark:text-white line-clamp-1">{tx.recipient}</p>
                    <p className="text-xs text-gray-400 capitalize">{tx.type.replace('_', ' ')}</p>
                  </div>
                </div>
                <p className={`text-sm font-bold ${tx.type === TransactionType.DEPOSIT ? 'text-purple-500' : 'dark:text-white'}`}>
                  {tx.type === TransactionType.DEPOSIT ? '+' : '-'}${tx.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
