
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../AppContext';
import { 
  Search, 
  Filter, 
  Download, 
  ArrowUpRight, 
  ArrowDownLeft, 
  MoreVertical, 
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Tag
} from 'lucide-react';
import { TransactionType, TransactionStatus, Transaction } from '../types';

const Transactions: React.FC = () => {
  const { transactions } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.recipient.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === 'all' || tx.type === typeFilter;
      const matchesStartDate = !startDate || tx.date >= startDate;
      const matchesEndDate = !endDate || tx.date <= endDate;
      return matchesSearch && matchesType && matchesStartDate && matchesEndDate;
    });
  }, [transactions, searchQuery, typeFilter, startDate, endDate]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setStartDate('');
    setEndDate('');
  };

  const hasActiveFilters = searchQuery !== '' || typeFilter !== 'all' || startDate !== '' || endDate !== '';

  const handleExport = () => {
    alert("Exporting transactions to CSV...");
  };

  const getStatusColor = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.COMPLETED: return 'bg-purple-500/10 text-purple-500';
      case TransactionStatus.PENDING: return 'bg-amber-500/10 text-amber-500';
      case TransactionStatus.FAILED: return 'bg-rose-500/10 text-rose-500';
      default: return 'bg-gray-500/10 text-gray-500';
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold dark:text-white">Transactions</h2>
          <p className="text-gray-500 dark:text-gray-400">View and manage all your financial activities</p>
        </div>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-purple-500/20 hover:bg-purple-600 transition-all active:scale-95"
        >
          <Download size={18} /> Export History
        </button>
      </div>

      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
        {/* Advanced Filters Header */}
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by recipient..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all"
              />
            </div>

            {/* Date Pickers */}
            <div className="flex flex-col sm:flex-row gap-2 items-center">
              <div className="relative w-full sm:w-auto">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                <input 
                  type="date" 
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full sm:w-auto bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 ring-purple-500 dark:text-white"
                />
              </div>
              <span className="text-gray-400 text-xs font-bold px-1 hidden sm:inline">TO</span>
              <div className="relative w-full sm:w-auto">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                <input 
                  type="date" 
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full sm:w-auto bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 ring-purple-500 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {['all', ...Object.values(TransactionType)].map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-4 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap border transition-all ${
                    typeFilter === type 
                    ? 'bg-purple-500 border-purple-500 text-white shadow-md shadow-purple-500/10' 
                    : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:border-purple-500'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button 
                onClick={clearAllFilters}
                className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-rose-500 transition-colors"
              >
                <RotateCcw size={14} /> Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="px-6 py-3 bg-gray-50/50 dark:bg-gray-900/50 flex flex-wrap gap-2 border-b border-gray-100 dark:border-gray-800">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center mr-1">Active:</span>
            {typeFilter !== 'all' && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-purple-500/10 border border-purple-500/20 rounded-lg text-[10px] font-bold text-purple-600 dark:text-purple-400">
                Type: {typeFilter.replace('_', ' ')}
                <X size={10} className="cursor-pointer" onClick={() => setTypeFilter('all')} />
              </div>
            )}
            {searchQuery && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-[10px] font-bold text-blue-600 dark:text-blue-400">
                Search: "{searchQuery}"
                <X size={10} className="cursor-pointer" onClick={() => setSearchQuery('')} />
              </div>
            )}
            {(startDate || endDate) && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[10px] font-bold text-amber-600 dark:text-amber-400">
                Date: {startDate || '*'} to {endDate || '*'}
                <X size={10} className="cursor-pointer" onClick={() => { setStartDate(''); setEndDate(''); }} />
              </div>
            )}
          </div>
        )}

        {/* Table/List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-900/50">
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transaction</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden md:table-cell">Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden sm:table-cell">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Amount</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <tr 
                    key={tx.id} 
                    className="group hover:bg-gray-50/80 dark:hover:bg-gray-900/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedTx(tx)}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 ${
                          tx.type === TransactionType.DEPOSIT ? 'bg-purple-50 text-purple-500 dark:bg-purple-500/10' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                        }`}>
                          {tx.type === TransactionType.DEPOSIT ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                        </div>
                        <div>
                          <p className="text-sm font-bold dark:text-white line-clamp-1">{tx.recipient}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{tx.type.replace('_', ' ')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 hidden md:table-cell">
                      {new Date(tx.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-[0.1em] ${getStatusColor(tx.status)}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm font-black text-right ${tx.type === TransactionType.DEPOSIT ? 'text-purple-500' : 'dark:text-white'}`}>
                      {tx.type === TransactionType.DEPOSIT ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="p-2 text-gray-400 hover:text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-500/10 rounded-lg transition-all">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 rounded-3xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center text-gray-300">
                        <Filter size={32} />
                      </div>
                      <div className="space-y-1">
                        <p className="text-gray-500 dark:text-gray-400 font-bold">No transactions found</p>
                        <p className="text-xs text-gray-400">Try adjusting your filters or clear them to see all activities</p>
                      </div>
                      <button 
                        onClick={clearAllFilters}
                        className="text-xs font-bold text-purple-500 hover:underline"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 bg-gray-50/50 dark:bg-gray-900/50 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            Showing <span className="text-gray-900 dark:text-white">{filteredTransactions.length}</span> results
          </p>
          <div className="flex gap-2">
            <button className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-400 disabled:opacity-30 hover:bg-white dark:hover:bg-gray-800 transition-colors" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="p-2 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-400 disabled:opacity-30 hover:bg-white dark:hover:bg-gray-800 transition-colors" disabled>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Details Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div 
            className="bg-white dark:bg-[#111] w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border border-gray-200 dark:border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 flex justify-between items-center border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2">
                <Tag size={16} className="text-purple-500" />
                <h3 className="font-bold text-sm dark:text-white uppercase tracking-wider">Transaction Review</h3>
              </div>
              <button 
                onClick={() => setSelectedTx(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full text-gray-400 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 text-center space-y-8">
              <div className="space-y-4">
                <div className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-xl shadow-purple-500/10 ${
                  selectedTx.type === TransactionType.DEPOSIT ? 'bg-purple-500 text-white' : 'bg-gray-900 text-white'
                }`}>
                  {selectedTx.type === TransactionType.DEPOSIT ? <ArrowDownLeft size={32} /> : <ArrowUpRight size={32} />}
                </div>
                
                <div>
                  <h4 className={`text-4xl font-black ${selectedTx.type === TransactionType.DEPOSIT ? 'text-purple-500' : 'dark:text-white'}`}>
                    {selectedTx.type === TransactionType.DEPOSIT ? '+' : '-'}${selectedTx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </h4>
                  <p className="text-purple-500 font-black uppercase tracking-widest text-[10px] mt-1">{selectedTx.status}</p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-3xl p-6 space-y-4 border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Recipient</span>
                  <span className="text-sm font-bold dark:text-white">{selectedTx.recipient}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Ref ID</span>
                  <span className="text-xs font-mono text-gray-500 bg-gray-200/50 dark:bg-gray-800 px-2 py-0.5 rounded">#TX-{selectedTx.id.toUpperCase()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Method</span>
                  <span className="text-sm font-bold dark:text-white capitalize">{selectedTx.type.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Timestamp</span>
                  <span className="text-sm font-bold dark:text-white">{new Date(selectedTx.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => alert("Printing receipt...")}
                  className="py-4 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-2xl font-bold text-sm hover:bg-gray-200 transition-all active:scale-95"
                >
                  Save Receipt
                </button>
                <button 
                  onClick={() => alert("Reported to support")}
                  className="py-4 border border-rose-500/20 text-rose-500 rounded-2xl font-bold text-sm hover:bg-rose-500/5 transition-all active:scale-95"
                >
                  Report Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;