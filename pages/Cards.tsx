
import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { 
  Eye, 
  EyeOff, 
  Snowflake, 
  Flame, 
  Plus, 
  MoreVertical, 
  CreditCard, 
  ShieldCheck, 
  MapPin, 
  Smartphone,
  Info,
  ChevronRight,
  Copy
} from 'lucide-react';
import { Theme } from '../types';

interface FinCard {
  id: string;
  number: string;
  cvv: string;
  expiry: string;
  name: string;
  type: 'VISA' | 'MASTERCARD';
  isFrozen: boolean;
  color: string;
}

const Cards: React.FC = () => {
  const { theme } = useAppContext();
  const [showDetails, setShowDetails] = useState(false);
  const [cards, setCards] = useState<FinCard[]>([
    {
      id: '1',
      number: '4451 8892 0012 4456',
      cvv: '882',
      expiry: '12/26',
      name: 'Alexander Pierce',
      type: 'VISA',
      isFrozen: false,
      color: 'bg-gradient-to-br from-purple-600 to-indigo-900'
    },
    {
      id: '2',
      number: '5562 1104 3321 9081',
      cvv: '124',
      expiry: '08/25',
      name: 'Alexander Pierce',
      type: 'MASTERCARD',
      isFrozen: true,
      color: 'bg-gradient-to-br from-gray-800 to-black'
    }
  ]);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const activeCard = cards[activeCardIndex];

  const toggleFreeze = () => {
    const updatedCards = [...cards];
    updatedCards[activeCardIndex].isFrozen = !updatedCards[activeCardIndex].isFrozen;
    setCards(updatedCards);
  };

  const handleCreateCard = () => {
    const newCard: FinCard = {
      id: (cards.length + 1).toString(),
      number: '4451 ' + Math.floor(Math.random() * 8999 + 1000) + ' ' + Math.floor(Math.random() * 8999 + 1000) + ' ' + Math.floor(Math.random() * 8999 + 1000),
      cvv: Math.floor(Math.random() * 899 + 100).toString(),
      expiry: '05/29',
      name: 'Alexander Pierce',
      type: 'VISA',
      isFrozen: false,
      color: 'bg-gradient-to-br from-pink-500 to-purple-800'
    };
    setCards([...cards, newCard]);
    setActiveCardIndex(cards.length);
  };

  const purpleTextClass = theme === Theme.DARK ? 'text-[#FF2EFF]' : 'text-purple-600';

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black dark:text-white tracking-tight">Virtual Cards</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage your physical and digital spending power.</p>
        </div>
        <button 
          onClick={handleCreateCard}
          className="flex items-center gap-2 px-6 py-3 bg-purple-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus size={18} /> New Virtual Card
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Interactive Card & Selector */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative group perspective-1000">
            {/* The Visual Card */}
            <div className={`relative w-full aspect-[1.586/1] rounded-[2rem] p-8 text-white shadow-2xl overflow-hidden transition-all duration-700 transform ${activeCard.isFrozen ? 'grayscale opacity-70 scale-95' : 'hover:scale-[1.02]'} ${activeCard.color} shadow-purple-900/40`}>
              {/* Card Patterns */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

              <div className="relative h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="space-y-4">
                    <div className="w-14 h-10 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-lg flex items-center justify-center border border-white/20">
                      <div className="w-10 h-6 border border-black/10 rounded-sm grid grid-cols-2">
                        <div className="border-r border-b border-black/10"></div>
                        <div className="border-b border-black/10"></div>
                        <div className="border-r border-black/10"></div>
                        <div></div>
                      </div>
                    </div>
                    <p className="text-xs font-black uppercase tracking-[0.3em] opacity-80">FinVista Premium</p>
                  </div>
                  <div className="text-right">
                    <h4 className="text-2xl font-black italic">{activeCard.type}</h4>
                    {activeCard.isFrozen && (
                      <div className="mt-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2">
                        <Snowflake size={14} />
                        <span className="text-[10px] font-black uppercase tracking-wider">Frozen</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl md:text-3xl font-bold tracking-[0.2em] font-mono">
                      {showDetails ? activeCard.number : '•••• •••• •••• ' + activeCard.number.slice(-4)}
                    </h3>
                    <button 
                      onClick={() => setShowDetails(!showDetails)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                    >
                      {showDetails ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Card Holder</p>
                      <p className="text-sm font-bold uppercase tracking-widest">{activeCard.name}</p>
                    </div>
                    <div className="flex gap-8">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Expires</p>
                        <p className="text-sm font-bold tracking-widest">{activeCard.expiry}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">CVV</p>
                        <p className="text-sm font-bold tracking-widest">{showDetails ? activeCard.cvv : '•••'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions List */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={toggleFreeze}
              className={`flex flex-col items-center gap-3 p-5 rounded-[2rem] border transition-all ${activeCard.isFrozen ? 'bg-orange-500 text-white border-orange-400' : 'bg-white dark:bg-[#111] border-gray-100 dark:border-gray-800 dark:text-white hover:border-purple-500'}`}
            >
              {activeCard.isFrozen ? <Flame size={24} /> : <Snowflake size={24} />}
              <span className="text-[10px] font-black uppercase tracking-wider">{activeCard.isFrozen ? 'Unfreeze' : 'Freeze'}</span>
            </button>
            <button className="flex flex-col items-center gap-3 p-5 rounded-[2rem] bg-white dark:bg-[#111] border border-gray-100 dark:border-gray-800 dark:text-white hover:border-purple-500 transition-all">
              <Smartphone size={24} />
              <span className="text-[10px] font-black uppercase tracking-wider">Add to Pay</span>
            </button>
            <button className="flex flex-col items-center gap-3 p-5 rounded-[2rem] bg-white dark:bg-[#111] border border-gray-100 dark:border-gray-800 dark:text-white hover:border-purple-500 transition-all">
              <ShieldCheck size={24} />
              <span className="text-[10px] font-black uppercase tracking-wider">Controls</span>
            </button>
            <button className="flex flex-col items-center gap-3 p-5 rounded-[2rem] bg-white dark:bg-[#111] border border-gray-100 dark:border-gray-800 dark:text-white hover:border-purple-500 transition-all">
              <MoreVertical size={24} />
              <span className="text-[10px] font-black uppercase tracking-wider">More</span>
            </button>
          </div>

          {/* Card List Selector */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] ml-2">Your Wallet</h4>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {cards.map((card, idx) => (
                <button 
                  key={card.id}
                  onClick={() => setActiveCardIndex(idx)}
                  className={`flex-shrink-0 w-48 p-4 rounded-2xl border transition-all text-left ${activeCardIndex === idx ? 'bg-purple-500 text-white border-purple-400 shadow-lg' : 'bg-white dark:bg-[#111] border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400'}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-black tracking-widest uppercase">Card {card.id}</span>
                    <CreditCard size={14} />
                  </div>
                  <p className="text-sm font-black mb-1">•••• {card.number.slice(-4)}</p>
                  <p className="text-[10px] font-bold opacity-60 uppercase tracking-wider">{card.type}</p>
                </button>
              ))}
              <button 
                onClick={handleCreateCard}
                className="flex-shrink-0 w-48 p-4 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center gap-2 hover:border-purple-500 hover:text-purple-500 transition-all text-gray-400"
              >
                <Plus size={20} />
                <span className="text-[10px] font-black uppercase tracking-wider">Add Card</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Billing & Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-black dark:text-white uppercase tracking-widest text-sm flex items-center gap-2">
                <MapPin size={18} className={purpleTextClass} /> Billing Address
              </h3>
              <button className={`text-[10px] font-black uppercase tracking-widest hover:underline ${purpleTextClass}`}>Edit</button>
            </div>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center group cursor-pointer" onClick={() => navigator.clipboard.writeText("Alexander Pierce")}>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Full Name</p>
                  <p className="text-sm font-bold dark:text-white">Alexander Pierce</p>
                </div>
                <Copy size={14} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="flex justify-between items-center group cursor-pointer" onClick={() => navigator.clipboard.writeText("742 Evergreen Terrace")}>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Street</p>
                  <p className="text-sm font-bold dark:text-white">742 Evergreen Terrace</p>
                </div>
                <Copy size={14} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">City</p>
                  <p className="text-sm font-bold dark:text-white">Springfield</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Postal Code</p>
                  <p className="text-sm font-bold dark:text-white">62704</p>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Country</p>
                <p className="text-sm font-bold dark:text-white">United States</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-500/10 border border-purple-500/20 p-8 rounded-[2.5rem] space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-500 rounded-2xl text-white shadow-lg shadow-purple-500/30">
                <Info size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-black dark:text-white uppercase tracking-wider text-xs">Spend Insights</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-medium">This card is linked to your main USD balance. Virtual cards are safer for online subscriptions.</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-gray-500">Monthly Limit</span>
                <span className="text-xs font-bold dark:text-white">$5,000.00</span>
              </div>
              <div className="h-2 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full w-[12%] bg-purple-500 rounded-full"></div>
              </div>
              <p className="text-[10px] font-bold text-gray-400 text-right uppercase tracking-tighter">$620.45 spent this month</p>
            </div>

            <button className={`w-full py-4 border-2 border-dashed border-purple-500/30 rounded-2xl flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest hover:bg-purple-500/10 transition-all ${purpleTextClass}`}>
              View Detailed Analytics <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
