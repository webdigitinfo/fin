
import React, { useMemo } from 'react';
import { useAppContext } from '../AppContext';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  AreaChart, Area
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  ArrowUpRight, 
  DollarSign, 
  PieChart as PieIcon,
  Filter
} from 'lucide-react';
import { TransactionType, Theme } from '../types';

const Analytics: React.FC = () => {
  const { transactions, user, theme } = useAppContext();

  const purpleAccent = theme === Theme.DARK ? '#FF2EFF' : '#800080';

  const categoryData = useMemo(() => {
    const data = [
      { name: 'Shopping', value: 1200, color: purpleAccent },
      { name: 'Food', value: 850, color: '#3b82f6' },
      { name: 'Crypto', value: 3400, color: '#f59e0b' },
      { name: 'Rent', value: 2100, color: '#6366f1' },
      { name: 'Bills', value: 450, color: '#f43f5e' },
    ];
    return data;
  }, [purpleAccent]);

  const monthlyHistory = [
    { month: 'Jan', income: 4500, expense: 3200 },
    { month: 'Feb', income: 5200, expense: 3400 },
    { month: 'Mar', income: 4800, expense: 4100 },
    { month: 'Apr', income: 6100, expense: 3800 },
    { month: 'May', income: 5900, expense: 3120 },
    { month: 'Jun', income: 7200, expense: 4500 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-[#1a1a1a] p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 outline-none">
          <p className="text-sm font-bold dark:text-white mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-gray-500 dark:text-gray-400">{entry.name}:</span>
              <span className="font-bold dark:text-white">${entry.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold dark:text-white">Financial Analytics</h2>
          <p className="text-gray-500 dark:text-gray-400">Deep dive into your spending habits and wealth growth.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-xl text-sm font-bold dark:text-white hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
            <Filter size={18} /> Last 6 Months
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Savings Rate', value: '42%', trend: '+5.2%', up: true, icon: <Target className="text-purple-500" /> },
          { label: 'Avg Monthly Spend', value: '$3,450', trend: '-12%', up: true, icon: <TrendingDown className="text-purple-500" /> },
          { label: 'Investment ROI', value: '18.4%', trend: '+2.1%', up: true, icon: <TrendingUp className="text-purple-500" /> },
          { label: 'Daily Average', value: '$114.20', trend: '+1.5%', up: false, icon: <DollarSign className="text-rose-500" /> },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-6 rounded-3xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-900">
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.up ? 'bg-purple-500/10 text-purple-500' : 'bg-rose-500/10 text-rose-500'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1 dark:text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold dark:text-white">Income vs Expenses</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-xs text-gray-500">Income</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-xs text-gray-500">Expense</span>
              </div>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyHistory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888822" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                <Bar dataKey="income" fill={purpleAccent} radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="expense" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm">
          <h3 className="text-lg font-bold dark:text-white mb-8">Spending by Category</h3>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold dark:text-white">$8,050</span>
              <span className="text-[10px] text-gray-500 uppercase font-bold">Total</span>
            </div>
          </div>
          <div className="mt-8 space-y-3">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium dark:text-gray-300">{item.name}</span>
                </div>
                <span className="text-sm font-bold dark:text-white">${item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold dark:text-white">Net Worth Projection</h3>
          <p className="text-xs text-gray-500">Based on current savings and 8% annual return</p>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyHistory}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={purpleAccent} stopOpacity={0.2}/>
                  <stop offset="95%" stopColor={purpleAccent} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" hide />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="income" 
                stroke={purpleAccent} 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;