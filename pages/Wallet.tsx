
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../AppContext';
import { 
  CreditCard, 
  Wallet as WalletIcon, 
  Copy, 
  QrCode, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Bitcoin, 
  DollarSign, 
  TrendingUp,
  Coins,
  ChevronRight,
  TrendingDown,
  Search,
  Send,
  X,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  Building2,
  Lock
} from 'lucide-react';
import { TransactionType, CryptoBalance } from '../types';

const Wallet: React.FC = () => {
  const { user, addTransaction } = useAppContext();
  const [activeTab, setActiveTab] = useState<'usd' | 'crypto'>('usd');
  const [selectedAsset, setSelectedAsset] = useState<CryptoBalance | null>(null);
  const [showBalances, setShowBalances] = useState(true);
  
  // Crypto Send Modal State
  const [isSendModalOpen, setIsSendModalOpen] = useState(false);
  const [sendAmount, setSendAmount] = useState('');
  const [sendAddress, setSendAddress] = useState('');
  
  // USD Deposit Modal State
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [depositMethod, setDepositMethod] = useState<'card' | 'bank'>('card');
  
  // USD Send Modal State
  const [isUsdSendModalOpen, setIsUsdSendModalOpen] = useState(false);
  const [usdSendAmount, setUsdSendAmount] = useState('');
  const [usdRecipient, setUsdRecipient] = useState('');

  // Universal Loading/Success State
  const [isProcessing, setIsProcessing] = useState(false);
  const [successType, setSuccessType] = useState<'crypto' | 'deposit' | 'send' | null>(null);

  const totalCryptoUsd = useMemo(() => {
    return user?.cryptoBalances.reduce((acc, curr) => acc + (curr.amount * curr.usdValue), 0) || 0;
  }, [user]);

  const handleCopyAddress = () => {
    const addr = selectedAsset?.symbol === 'BTC' ? 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' : '0x71C7656EC7ab88b098defB751B7401B5f6d8976F';
    navigator.clipboard.writeText(addr);
    alert(`${selectedAsset?.symbol || 'Wallet'} address copied to clipboard!`);
  };

  const handleSendCrypto = () => {
    if (!selectedAsset || !sendAmount || !sendAddress) return;
    const amount = parseFloat(sendAmount);
    if (amount > selectedAsset.amount) {
      alert("Insufficient crypto balance.");
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      addTransaction({
        type: TransactionType.CRYPTO_SEND,
        amount: amount,
        currency: selectedAsset.symbol,
        recipient: `${sendAddress.substring(0, 6)}...${sendAddress.substring(sendAddress.length - 4)}`
      });
      setIsProcessing(false);
      setSuccessType('crypto');
      setTimeout(() => {
        setSuccessType(null);
        setIsSendModalOpen(false);
        setSendAmount('');
        setSendAddress('');
      }, 2000);
    }, 1500);
  };

  const handleUsdDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount);
    if (isNaN(amount) || amount <= 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      addTransaction({
        type: TransactionType.DEPOSIT,
        amount: amount,
        currency: 'USD',
        recipient: depositMethod === 'card' ? 'Visa •••• 4451' : 'Chase Bank Transfer'
      });
      setIsProcessing(false);
      setSuccessType('deposit');
      setTimeout(() => {
        setSuccessType(null);
        setIsDepositModalOpen(false);
        setDepositAmount('');
      }, 2000);
    }, 1500);
  };

  const handleUsdSend = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(usdSendAmount);
    if (isNaN(amount) || amount <= 0 || (user && amount > user.usdBalance)) {
      alert("Invalid amount or insufficient funds.");
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      addTransaction({
        type: TransactionType.TRANSFER,
        amount: amount,
        currency: 'USD',
        recipient: usdRecipient
      });
      setIsProcessing(false);
      setSuccessType('send');
      setTimeout(() => {
        setSuccessType(null);
        setIsUsdSendModalOpen(false);
        setUsdSendAmount('');
        setUsdRecipient('');
      }, 2000);
    }, 1500);
  };

  const getCryptoIcon = (symbol: string) => {
    switch(symbol) {
      case 'BTC': return <Bitcoin className="text-orange-500" size={24} />;
      case 'ETH': return <Coins className="text-blue-400" size={24} />;
      case 'USDT': return <DollarSign className="text-emerald-500" size={24} />;
      case 'SOL': return <Coins className="text-purple-500" size={24} />;
      case 'USDC': return <DollarSign className="text-blue-600" size={24} />;
      case 'MATIC': return <Coins className="text-indigo-500" size={24} />;
      default: return <Coins className="text-gray-400" size={24} />;
    }
  };

  const formatBalance = (val: number | string) => {
    if (!showBalances) return '••••••';
    return val;
  };

  return (
    <div className="p-6 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black dark:text-white tracking-tight">Wallet Central</h2>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-gray-500 dark:text-gray-400 font-medium">Manage your multi-currency assets and liquidity.</p>
            <button 
              onClick={() => setShowBalances(!showBalances)}
              className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg text-gray-400 transition-colors"
              title={showBalances ? "Hide balances" : "Show balances"}
            >
              {showBalances ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
        </div>
        <div className="flex bg-gray-100 dark:bg-gray-900 p-1.5 rounded-2xl shadow-inner border border-gray-200 dark:border-gray-800">
          <button 
            onClick={() => setActiveTab('usd')}
            className={`px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'usd' ? 'bg-white dark:bg-gray-800 shadow-md text-purple-600 dark:text-purple-400' : 'text-gray-500'}`}
          >
            Fiat (USD)
          </button>
          <button 
            onClick={() => setActiveTab('crypto')}
            className={`px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'crypto' ? 'bg-white dark:bg-gray-800 shadow-md text-purple-600 dark:text-purple-400' : 'text-gray-500'}`}
          >
            Crypto
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* USD Card */}
            <div 
              onClick={() => setActiveTab('usd')}
              className={`p-8 rounded-[2.5rem] shadow-xl transition-all duration-500 relative overflow-hidden group cursor-pointer border ${
                activeTab === 'usd' 
                ? 'custom-gradient text-white scale-[1.02] border-transparent shadow-purple-900/40 ring-4 ring-purple-500/20' 
                : 'bg-white dark:bg-[#111] border-gray-200 dark:border-gray-800 dark:text-white opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-[1.01]'
              }`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <DollarSign size={80} />
              </div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className={`p-4 rounded-2xl ${activeTab === 'usd' ? 'bg-white/20' : 'bg-purple-50 dark:bg-purple-900/20 text-purple-500'}`}>
                    <DollarSign size={24} />
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${activeTab === 'usd' ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-800'}`}>Main Account</span>
                    {activeTab === 'usd' && <Sparkles size={12} className="text-yellow-300 animate-pulse" />}
                  </div>
                </div>
                <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${activeTab === 'usd' ? 'text-purple-100' : 'text-gray-400'}`}>Current USD Balance</p>
                <h3 className="text-4xl font-black mb-10">
                  {formatBalance(`$${user?.usdBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`)}
                </h3>
                <div className="flex gap-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsDepositModalOpen(true); }}
                    className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 ${activeTab === 'usd' ? 'bg-white text-purple-600 shadow-purple-900/20' : 'bg-purple-500 text-white shadow-purple-500/20'}`}
                  >
                    <ArrowDownLeft size={16} /> Deposit
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsUsdSendModalOpen(true); }}
                    className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 border transition-all active:scale-95 ${activeTab === 'usd' ? 'border-white/30 hover:bg-white/10' : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900'}`}>
                    <ArrowUpRight size={16} /> Send
                  </button>
                </div>
              </div>
            </div>

            {/* Crypto Card */}
            <div 
              onClick={() => setActiveTab('crypto')}
              className={`p-8 rounded-[2.5rem] shadow-xl transition-all duration-500 relative overflow-hidden group cursor-pointer border ${
                activeTab === 'crypto' 
                ? 'bg-indigo-600 text-white scale-[1.02] border-transparent shadow-indigo-900/40 ring-4 ring-indigo-500/20' 
                : 'bg-white dark:bg-[#111] border-gray-200 dark:border-gray-800 dark:text-white opacity-60 grayscale hover:grayscale-0 hover:opacity-100 hover:scale-[1.01]'
              }`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                <Coins size={80} />
              </div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className={`p-4 rounded-2xl ${activeTab === 'crypto' ? 'bg-white/20' : 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500'}`}>
                    <Coins size={24} />
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${activeTab === 'crypto' ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-800'}`}>Portfolio Value</span>
                    {activeTab === 'crypto' && <Sparkles size={12} className="text-indigo-200 animate-pulse" />}
                  </div>
                </div>
                <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${activeTab === 'crypto' ? 'text-indigo-100' : 'text-gray-400'}`}>Total Crypto Value</p>
                <h3 className="text-4xl font-black mb-10">
                  {formatBalance(`$${totalCryptoUsd.toLocaleString(undefined, { maximumFractionDigits: 0 })}`)} <span className="text-sm opacity-60">USD</span>
                </h3>
                <div className="flex gap-4">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setActiveTab('crypto'); }}
                    className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 ${activeTab === 'crypto' ? 'bg-white text-indigo-600 shadow-indigo-900/20' : 'bg-indigo-500 text-white shadow-indigo-500/20'}`}
                  >
                    <TrendingUp size={16} /> Invest
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setActiveTab('crypto'); }}
                    className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 border transition-all active:scale-95 ${activeTab === 'crypto' ? 'border-white/30 hover:bg-white/10' : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900'}`}>
                    <Send size={16} /> Send Assets
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <h3 className="text-lg font-black dark:text-white uppercase tracking-widest">
                {activeTab === 'usd' ? 'Payment Methods' : 'Crypto Portfolio'}
              </h3>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Filter assets..." 
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-2 pl-10 pr-4 text-xs outline-none focus:ring-1 ring-purple-500 dark:text-white"
                />
              </div>
            </div>

            {activeTab === 'crypto' ? (
              <div className="grid grid-cols-1 gap-4">
                {user?.cryptoBalances.map((asset) => (
                  <div 
                    key={asset.symbol}
                    onClick={() => setSelectedAsset(asset)}
                    className="flex items-center justify-between p-5 border border-gray-100 dark:border-gray-800 rounded-3xl hover:border-purple-500/50 hover:bg-gray-50/50 dark:hover:bg-white/5 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                        {getCryptoIcon(asset.symbol)}
                      </div>
                      <div>
                        <p className="text-sm font-black dark:text-white">{asset.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{asset.symbol}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="hidden md:block text-right">
                        <p className="text-sm font-black dark:text-white">${asset.usdValue.toLocaleString()}</p>
                        <p className={`text-[10px] font-bold flex items-center justify-end gap-1 ${asset.change24h >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {asset.change24h >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                          {Math.abs(asset.change24h)}%
                        </p>
                      </div>
                      <div className="text-right min-w-[100px]">
                        <p className="text-sm font-black dark:text-white">{formatBalance(asset.amount.toLocaleString())} {asset.symbol}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">≈ {formatBalance(`$${(asset.amount * asset.usdValue).toLocaleString(undefined, { maximumFractionDigits: 2 })}`)}</p>
                      </div>
                      <ChevronRight size={18} className="text-gray-300 group-hover:text-purple-500 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {[
                  { name: 'Visa Platinum', type: 'Credit Card', number: '•••• 4451', expiry: '12/26', brand: 'VISA' },
                  { name: 'Mastercard Gold', type: 'Debit Card', number: '•••• 8812', expiry: '05/27', brand: 'MASTERCARD' },
                  { name: 'Chase Checking', type: 'Bank Account', number: '•••• 0019', expiry: 'Linked', brand: 'BANK' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-5 border border-gray-100 dark:border-gray-800 rounded-3xl hover:border-purple-500/50 transition-all cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-gray-900 rounded-lg flex items-center justify-center text-[8px] text-white font-black p-1">
                        {item.brand}
                      </div>
                      <div>
                        <p className="text-sm font-black dark:text-white">{item.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.type} • {showBalances ? item.number : '•••• ••••'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.expiry}</span>
                      <div className="w-4 h-4 rounded-full border-2 border-purple-500 flex items-center justify-center">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl text-gray-400 text-xs font-black uppercase tracking-widest hover:border-purple-500 hover:text-purple-500 transition-all">
                  + Link New Payment Method
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          {selectedAsset ? (
             <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm animate-in zoom-in-95 duration-300">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="font-black dark:text-white uppercase tracking-widest text-sm">Asset Details</h4>
                  <button onClick={() => setSelectedAsset(null)} className="text-xs font-black text-purple-500 uppercase">Back</button>
                </div>
                
                <div className="text-center mb-8">
                  <div className="w-20 h-20 rounded-[2rem] bg-gray-50 dark:bg-gray-900 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-purple-500/5">
                    {getCryptoIcon(selectedAsset.symbol)}
                  </div>
                  <h3 className="text-2xl font-black dark:text-white">{selectedAsset.name}</h3>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">{selectedAsset.symbol} Network</p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-white/5 flex justify-between items-center">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Balance</span>
                    <span className="text-sm font-black dark:text-white">{formatBalance(selectedAsset.amount)} {selectedAsset.symbol}</span>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-white/5 flex justify-between items-center">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Market Price</span>
                    <span className="text-sm font-black dark:text-white">${selectedAsset.usdValue.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex gap-4 mb-6">
                  <button onClick={() => setIsSendModalOpen(true)} className="flex-1 bg-purple-500 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 active:scale-95 transition-all">
                    <Send size={16} /> Send
                  </button>
                  <button onClick={handleCopyAddress} className="flex-1 bg-gray-100 dark:bg-gray-800 dark:text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all">
                    <Copy size={16} /> Copy
                  </button>
                </div>

                <div className="p-6 bg-purple-500/5 rounded-3xl border border-purple-500/10 text-center space-y-4">
                  <div className="bg-white p-3 rounded-2xl mx-auto w-32 h-32 flex items-center justify-center shadow-sm">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${selectedAsset.symbol === 'BTC' ? 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' : '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'}`} alt="QR" />
                  </div>
                  <p className="text-[10px] text-gray-400 break-all font-mono leading-relaxed bg-white dark:bg-black p-2 rounded-lg border border-gray-100 dark:border-gray-800">
                    {selectedAsset.symbol === 'BTC' ? 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' : '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'}
                  </p>
                </div>
             </div>
          ) : (
            <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm">
              <h4 className="font-black mb-8 dark:text-white uppercase tracking-widest text-sm">Fast Exchange</h4>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">You Pay</label>
                  <div className="relative group">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black dark:text-white">$</span>
                    <input type="number" defaultValue="500.00" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-[1.5rem] py-5 pl-10 pr-4 font-black text-2xl outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all" />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-white dark:bg-gray-800 rounded-xl text-[10px] font-black shadow-sm">USD</div>
                  </div>
                </div>
                
                <div className="flex justify-center -my-4 relative z-10">
                   <button className="bg-white dark:bg-gray-900 p-3 rounded-full border border-gray-100 dark:border-gray-800 shadow-xl text-purple-500 hover:rotate-180 transition-transform duration-500">
                      <ArrowDownLeft size={24} />
                   </button>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">You Receive</label>
                  <div className="relative group">
                    <input type="number" readOnly value="0.0054" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-[1.5rem] py-5 pl-5 pr-4 font-black text-2xl outline-none dark:text-white" />
                    <select className="absolute right-4 top-1/2 -translate-y-1/2 px-3 py-1 bg-white dark:bg-gray-800 rounded-xl text-[10px] font-black shadow-sm outline-none border-none">
                      <option>BTC</option>
                      <option>ETH</option>
                      <option>SOL</option>
                    </select>
                  </div>
                </div>
                
                <div className="pt-4 flex items-center justify-between text-[10px] font-black uppercase tracking-tighter text-gray-400">
                   <span>Exchange Fee: $1.25</span>
                   <span className="text-purple-500">Slippage: 0.1%</span>
                </div>

                <button className="w-full custom-gradient text-white py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-900/30 active:scale-[0.98] transition-all duration-300">
                  Execute Swap
                </button>
              </div>
            </div>
          )}

          <div className="bg-gradient-to-br from-indigo-900/10 to-purple-900/10 dark:from-indigo-900/20 dark:to-purple-900/20 p-8 rounded-[2.5rem] border border-purple-500/10 relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h4 className="font-black text-purple-600 dark:text-purple-400 uppercase tracking-widest text-xs">Savings Goal</h4>
                  <p className="text-[10px] font-bold text-purple-600/60 uppercase">New Tesla Model 3</p>
                </div>
              </div>
              <div className="h-3 w-full bg-purple-500/10 rounded-full mb-3 overflow-hidden">
                <div className="h-full w-[65%] bg-purple-500 rounded-full group-hover:scale-x-105 transition-transform origin-left"></div>
              </div>
              <div className="flex justify-between text-[10px] font-black text-purple-600 uppercase tracking-widest">
                <span>{formatBalance("$24,500")} Saved</span>
                <span>65% Reach</span>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,#800080_0%,transparent_50%)]"></div>
          </div>
        </div>
      </div>

      {/* MODALS SECTION */}

      {/* USD Deposit Modal */}
      {isDepositModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#0f0f0f] w-full max-w-md rounded-[3rem] shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden relative animate-in zoom-in-95 duration-300">
            {successType === 'deposit' ? (
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white mx-auto shadow-xl shadow-purple-500/20">
                  <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black dark:text-white uppercase tracking-tight">Deposit Received</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Your funds have been added to your USD balance.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                  <h3 className="text-xl font-black dark:text-white uppercase tracking-tight">Add Funds (USD)</h3>
                  <button onClick={() => setIsDepositModalOpen(false)} className="p-2 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-full transition-all">
                    <X size={24} />
                  </button>
                </div>
                <form onSubmit={handleUsdDeposit} className="p-8 space-y-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Amount to Deposit</label>
                    <div className="relative group">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-3xl dark:text-white">$</span>
                      <input 
                        type="number" 
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        placeholder="0.00" 
                        className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-6 pl-12 pr-6 font-black text-3xl outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Payment Method</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        type="button" 
                        onClick={() => setDepositMethod('card')}
                        className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${depositMethod === 'card' ? 'border-purple-500 bg-purple-500/5 ring-2 ring-purple-500/20' : 'border-gray-200 dark:border-gray-800'}`}
                      >
                        <CreditCard size={24} className={depositMethod === 'card' ? 'text-purple-500' : 'text-gray-400'} />
                        <span className="text-[10px] font-black uppercase tracking-widest dark:text-white">Credit Card</span>
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setDepositMethod('bank')}
                        className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${depositMethod === 'bank' ? 'border-purple-500 bg-purple-500/5 ring-2 ring-purple-500/20' : 'border-gray-200 dark:border-gray-800'}`}
                      >
                        <Building2 size={24} className={depositMethod === 'bank' ? 'text-purple-500' : 'text-gray-400'} />
                        <span className="text-[10px] font-black uppercase tracking-widest dark:text-white">Bank Transfer</span>
                      </button>
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isProcessing || !depositAmount}
                    className="w-full custom-gradient text-white py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-900/30 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
                  >
                    {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Confirm Deposit'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* USD Send Modal */}
      {isUsdSendModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#0f0f0f] w-full max-w-md rounded-[3rem] shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden relative animate-in zoom-in-95 duration-300">
            {successType === 'send' ? (
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center text-white mx-auto shadow-xl shadow-purple-500/20">
                  <ArrowUpRight size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black dark:text-white uppercase tracking-tight">Transfer Sent</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Successfully sent ${parseFloat(usdSendAmount).toLocaleString()} to {usdRecipient}.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                  <h3 className="text-xl font-black dark:text-white uppercase tracking-tight">Send USD</h3>
                  <button onClick={() => setIsUsdSendModalOpen(false)} className="p-2 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-full transition-all">
                    <X size={24} />
                  </button>
                </div>
                <form onSubmit={handleUsdSend} className="p-8 space-y-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Recipient Name / Email</label>
                    <input 
                      type="text" 
                      value={usdRecipient}
                      onChange={(e) => setUsdRecipient(e.target.value)}
                      placeholder="e.g. Satoshi Nakamoto" 
                      className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-6 font-bold text-sm outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Amount to Send</label>
                    <div className="relative group">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-3xl dark:text-white">$</span>
                      <input 
                        type="number" 
                        value={usdSendAmount}
                        onChange={(e) => setUsdSendAmount(e.target.value)}
                        placeholder="0.00" 
                        className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-6 pl-12 pr-6 font-black text-3xl outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all"
                        required
                      />
                    </div>
                    {user && (
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-bold text-gray-400">Available: ${user.usdBalance.toLocaleString()}</span>
                        <button type="button" onClick={() => setUsdSendAmount(user.usdBalance.toString())} className="text-[10px] font-black text-purple-500 uppercase">Max</button>
                      </div>
                    )}
                  </div>
                  <div className="p-5 bg-purple-500/5 rounded-2xl border border-purple-500/10 flex gap-3">
                    <Lock size={18} className="text-purple-500 shrink-0" />
                    <p className="text-[10px] font-medium text-gray-400 leading-relaxed">Your transfer is secured with end-to-end encryption and will arrive instantly to other FinVista users.</p>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isProcessing || !usdSendAmount || !usdRecipient}
                    className="w-full custom-gradient text-white py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-900/30 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
                  >
                    {isProcessing ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Confirm Transfer'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Crypto Send Modal */}
      {isSendModalOpen && selectedAsset && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#0f0f0f] w-full max-w-md rounded-[3rem] shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden relative animate-in zoom-in-95 duration-300">
            {successType === 'crypto' ? (
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white mx-auto shadow-xl shadow-emerald-500/20">
                  <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black dark:text-white">Transaction Sent</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Your {selectedAsset.symbol} is on its way to the network.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-black dark:text-white uppercase tracking-tight">Send {selectedAsset.name}</h3>
                    <p className="text-[10px] font-black text-purple-500 uppercase tracking-widest">Available: {selectedAsset.amount} {selectedAsset.symbol}</p>
                  </div>
                  <button onClick={() => setIsSendModalOpen(false)} className="p-2 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-full">
                    <X size={24} />
                  </button>
                </div>

                <div className="p-8 space-y-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Recipient Address</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        value={sendAddress}
                        onChange={(e) => setSendAddress(e.target.value)}
                        placeholder="Paste wallet address here..." 
                        className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-5 text-sm font-mono outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Amount to Send</label>
                    <div className="relative group">
                      <input 
                        type="number" 
                        value={sendAmount}
                        onChange={(e) => setSendAmount(e.target.value)}
                        placeholder="0.00" 
                        className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-6 px-6 font-black text-3xl outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all"
                      />
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-3">
                        <button 
                          onClick={() => setSendAmount(selectedAsset.amount.toString())}
                          className="text-[10px] font-black text-purple-500 uppercase hover:underline"
                        >
                          Max
                        </button>
                        <span className="px-3 py-1 bg-white dark:bg-gray-800 rounded-xl text-[10px] font-black shadow-sm dark:text-white">{selectedAsset.symbol}</span>
                      </div>
                    </div>
                    {sendAmount && parseFloat(sendAmount) > 0 && (
                      <p className="text-[10px] font-bold text-gray-400 ml-1">≈ ${(parseFloat(sendAmount) * selectedAsset.usdValue).toLocaleString(undefined, { minimumFractionDigits: 2 })} USD</p>
                    )}
                  </div>

                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex gap-3">
                    <AlertCircle size={18} className="text-amber-500 shrink-0" />
                    <p className="text-[10px] font-medium text-amber-600 leading-relaxed">
                      Please double check the address. Transactions on the {selectedAsset.symbol} network are final and cannot be reversed.
                    </p>
                  </div>

                  <button 
                    onClick={handleSendCrypto}
                    disabled={isProcessing || !sendAmount || !sendAddress}
                    className="w-full custom-gradient text-white py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-900/30 active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {isProcessing ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Confirm and Send Assets
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Wallet;
