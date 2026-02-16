
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useAppContext } from '../AppContext';
import { Bell, Moon, Sun, Search, Menu, X, ArrowUpRight, ArrowDownLeft, Command } from 'lucide-react';
import { Theme, TransactionType } from '../types';
import { Link, useNavigate } from 'react-router-dom';

const Header: React.FC<{ toggleSidebar: () => void }> = ({ toggleSidebar }) => {
  const { theme, toggleTheme, user, transactions } = useAppContext();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return transactions
      .filter(tx => tx.recipient.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 5);
  }, [searchQuery, transactions]);

  const handleResultClick = (id: string) => {
    setSearchQuery('');
    setIsFocused(false);
    navigate(`/transactions`);
    // In a real app, we'd scroll to the specific transaction or open its details
  };

  return (
    <header className="h-20 bg-white dark:bg-[#0a0a0a] border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={toggleSidebar} className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg">
          <Menu size={24} />
        </button>
        
        <div ref={searchRef} className="relative hidden md:block">
          <div className={`flex items-center gap-2 bg-gray-100 dark:bg-gray-900 px-4 py-2.5 rounded-2xl w-80 transition-all duration-300 border ${isFocused ? 'ring-2 ring-purple-500/20 border-purple-500/50 bg-white dark:bg-black w-96' : 'border-transparent'}`}>
            <Search size={18} className={`${isFocused ? 'text-purple-500' : 'text-gray-400'} transition-colors`} />
            <input 
              type="text" 
              placeholder="Search transactions..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              className="bg-transparent border-none text-sm focus:outline-none w-full dark:text-white placeholder:text-gray-400 font-medium"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <X size={16} />
              </button>
            )}
            {!searchQuery && (
              <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-800 text-[10px] font-bold text-gray-500">
                <Command size={10} /> K
              </div>
            )}
          </div>

          {/* Search Results Dropdown */}
          {isFocused && searchQuery && (
            <div className="absolute top-full mt-2 w-full bg-white dark:bg-[#0f0f0f] border border-gray-200 dark:border-gray-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-3">Recent Transactions</p>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {filteredResults.length > 0 ? (
                  filteredResults.map(tx => (
                    <button 
                      key={tx.id}
                      onClick={() => handleResultClick(tx.id)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          tx.type === TransactionType.DEPOSIT ? 'bg-purple-50 text-purple-500 dark:bg-purple-500/10' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                        }`}>
                          {tx.type === TransactionType.DEPOSIT ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                        </div>
                        <div>
                          <p className="text-xs font-bold dark:text-white line-clamp-1">{tx.recipient}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{tx.date}</p>
                        </div>
                      </div>
                      <p className={`text-xs font-black ${tx.type === TransactionType.DEPOSIT ? 'text-purple-500' : 'dark:text-white'}`}>
                        {tx.type === TransactionType.DEPOSIT ? '+' : '-'}${tx.amount.toFixed(2)}
                      </p>
                    </button>
                  ))
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">No results for "{searchQuery}"</p>
                  </div>
                )}
              </div>
              {filteredResults.length > 0 && (
                <button 
                  onClick={() => { setIsFocused(false); navigate('/transactions'); }}
                  className="w-full p-4 text-center text-xs font-black uppercase tracking-widest text-purple-500 bg-gray-50/50 dark:bg-white/5 hover:bg-purple-500 hover:text-white transition-all"
                >
                  View all results
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <button 
          onClick={toggleTheme}
          className="p-2.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-xl transition-colors"
        >
          {theme === Theme.LIGHT ? <Moon size={20} /> : <Sun size={20} className="text-yellow-400" />}
        </button>
        
        <button className="relative p-2.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-xl transition-colors">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#0a0a0a]"></span>
        </button>

        <Link to="/profile" className="flex items-center gap-3 border-l border-gray-200 dark:border-gray-800 pl-6 ml-2 group transition-all">
          <div className="hidden md:block text-right group-hover:opacity-70 transition-opacity">
            <p className="text-sm font-semibold dark:text-white">{user?.name}</p>
            <p className="text-xs text-purple-500 font-medium">{user?.tier} Member</p>
          </div>
          <img 
            src={user?.avatar} 
            alt="Profile" 
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-purple-500/20 group-hover:ring-purple-500 transition-all shadow-sm"
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;
