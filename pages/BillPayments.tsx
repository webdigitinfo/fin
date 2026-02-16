
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../AppContext';
import { 
  CreditCard, 
  Plus, 
  Smartphone, 
  Wifi, 
  Zap, 
  Tv, 
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  X,
  PlusCircle,
  TrendingUp,
  ChevronRight,
  Filter,
  Phone,
  Signal,
  Droplets,
  Monitor,
  ToggleRight,
  ToggleLeft
} from 'lucide-react';
import { TransactionType, Bill } from '../types';

const BillPayments: React.FC = () => {
  const { bills, addBill, payBill, user, addTransaction } = useAppContext();
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState<'recharge' | 'data' | 'utilities' | 'cable' | null>(null);

  // Auto-Billing State
  const [autoPayUtilities, setAutoPayUtilities] = useState(false);
  const [autoPayCable, setAutoPayCable] = useState(false);
  const [selectedAutoUtilities, setSelectedAutoUtilities] = useState<string[]>(['City Power']);
  const [selectedAutoCable, setSelectedAutoCable] = useState<string[]>(['Netflix']);

  // Quick Service Form States
  const [servicePhone, setServicePhone] = useState('');
  const [serviceAmount, setServiceAmount] = useState('');
  const [serviceProvider, setServiceProvider] = useState('');
  const [serviceAccount, setServiceAccount] = useState('');

  // Add Bill Form State
  const [newBillName, setNewBillName] = useState('');
  const [newBillAmount, setNewBillAmount] = useState('');
  const [newBillDate, setNewBillDate] = useState('');
  const [newBillCategory, setNewBillCategory] = useState<Bill['category']>('Utilities');

  const toggleAutoUtility = (name: string) => {
    setSelectedAutoUtilities(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  const toggleAutoCable = (name: string) => {
    setSelectedAutoCable(prev => 
      prev.includes(name) ? prev.filter(i => i !== name) : [...prev, name]
    );
  };

  const quickServices = [
    { id: 'recharge', name: 'Mobile Top-up', icon: <Phone size={24} />, desc: 'Instant recharge', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { id: 'data', name: 'Data Bundle', icon: <Signal size={24} />, desc: 'Buy internet data', color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 'utilities', name: 'Utilities', icon: <Droplets size={24} />, desc: 'Pay water/gas', color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { id: 'cable', name: 'Cable TV', icon: <Monitor size={24} />, desc: 'TV Subscriptions', color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  ];

  const totalDue = useMemo(() => {
    return bills.reduce((acc, curr) => acc + curr.amount, 0);
  }, [bills]);

  const handlePayBill = (bill: Bill) => {
    if (user && user.usdBalance < bill.amount) {
      alert("Insufficient funds to pay this bill.");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      payBill(bill.id);
      setIsProcessing(false);
      setSelectedBill(null);
    }, 1500);
  };

  const handleQuickServicePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(serviceAmount);
    if (isNaN(amount) || amount <= 0) return;
    if (user && user.usdBalance < amount) {
      alert("Insufficient funds.");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      addTransaction({
        type: TransactionType.BILL_PAYMENT,
        amount: amount,
        currency: 'USD',
        recipient: `${serviceProvider || 'Service'} (${servicePhone || serviceAccount})`
      });
      setIsProcessing(false);
      setActiveServiceModal(null);
      setServiceAmount('');
      setServicePhone('');
      setServiceAccount('');
    }, 1500);
  };

  const handleAddBill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBillName || !newBillAmount || !newBillDate) return;

    addBill({
      name: newBillName,
      amount: parseFloat(newBillAmount),
      dueDate: newBillDate,
      category: newBillCategory
    });

    setNewBillName('');
    setNewBillAmount('');
    setNewBillDate('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black dark:text-white tracking-tight">Bill Payments</h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Recharge, pay utilities, and manage subscriptions seamlessly.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-purple-500 text-white rounded-2xl text-sm font-black uppercase tracking-widest shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus size={20} /> Add New Biller
        </button>
      </div>

      {/* Quick Services Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickServices.map((service) => (
          <button
            key={service.id}
            onClick={() => setActiveServiceModal(service.id as any)}
            className="flex flex-col items-start p-6 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-[2rem] hover:border-purple-500 hover:shadow-xl transition-all group text-left"
          >
            <div className={`w-14 h-14 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              {service.icon}
            </div>
            <h4 className="font-black dark:text-white text-sm uppercase tracking-tight">{service.name}</h4>
            <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">{service.desc}</p>
          </button>
        ))}
      </div>

      {/* Auto-Billing Management Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Utilities Auto-Pay Card */}
        <div className={`bg-white dark:bg-[#111] border p-8 rounded-[2.5rem] transition-all relative overflow-hidden ${autoPayUtilities ? 'border-orange-500/50 ring-2 ring-orange-500/5' : 'border-gray-200 dark:border-gray-800'}`}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                <Zap size={24} />
              </div>
              <div>
                <h4 className="font-black dark:text-white uppercase tracking-tight text-sm">Utilities Auto-Billing</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Automatic debt settlement</p>
              </div>
            </div>
            <button onClick={() => setAutoPayUtilities(!autoPayUtilities)} className="transition-transform active:scale-90">
              {autoPayUtilities ? <ToggleRight size={44} className="text-orange-500" /> : <ToggleLeft size={44} className="text-gray-300 dark:text-gray-700" />}
            </button>
          </div>

          {autoPayUtilities && (
            <div className="grid grid-cols-3 gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
              {['City Power', 'Water Corp', 'Natural Gas'].map(utility => (
                <button 
                  key={utility}
                  onClick={() => toggleAutoUtility(utility)}
                  className={`py-3 px-2 rounded-xl text-[10px] font-black uppercase tracking-tighter border transition-all ${selectedAutoUtilities.includes(utility) ? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/20' : 'bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-400'}`}
                >
                  {utility}
                </button>
              ))}
            </div>
          )}
          {!autoPayUtilities && (
            <p className="text-xs text-gray-400 font-medium italic">Toggle on to enable hands-free utility payments.</p>
          )}
        </div>

        {/* Cable TV Auto-Pay Card */}
        <div className={`bg-white dark:bg-[#111] border p-8 rounded-[2.5rem] transition-all relative overflow-hidden ${autoPayCable ? 'border-indigo-500/50 ring-2 ring-indigo-500/5' : 'border-gray-200 dark:border-gray-800'}`}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                <Monitor size={24} />
              </div>
              <div>
                <h4 className="font-black dark:text-white uppercase tracking-tight text-sm">Cable & Subs Auto-Billing</h4>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Never miss a show</p>
              </div>
            </div>
            <button onClick={() => setAutoPayCable(!autoPayCable)} className="transition-transform active:scale-90">
              {autoPayCable ? <ToggleRight size={44} className="text-indigo-500" /> : <ToggleLeft size={44} className="text-gray-300 dark:text-gray-700" />}
            </button>
          </div>

          {autoPayCable && (
            <div className="grid grid-cols-4 gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
              {['Netflix', 'Hulu', 'Disney+', 'HBO Max'].map(cable => (
                <button 
                  key={cable}
                  onClick={() => toggleAutoCable(cable)}
                  className={`py-3 px-1 rounded-xl text-[9px] font-black uppercase tracking-tighter border transition-all ${selectedAutoCable.includes(cable) ? 'bg-indigo-500 text-white border-indigo-500 shadow-lg shadow-indigo-500/20' : 'bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-400'}`}
                >
                  {cable}
                </button>
              ))}
            </div>
          )}
          {!autoPayCable && (
            <p className="text-xs text-gray-400 font-medium italic">Toggle on to manage automatic subscription renewals.</p>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black dark:text-white uppercase tracking-widest">
              Upcoming Payments
            </h3>
            <button className="text-[10px] font-black text-purple-500 uppercase tracking-widest hover:underline">
               History
            </button>
          </div>
          
          <div className="space-y-4">
            {bills.length > 0 ? (
              bills.map((bill) => (
                <div key={bill.id} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-6 rounded-[2rem] flex items-center justify-between hover:shadow-xl hover:border-purple-500/50 transition-all group animate-in slide-in-from-left-4 duration-300">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-colors">
                      {bill.category === 'Utilities' ? <Zap size={24} /> : <Calendar size={24} className="text-gray-400" />}
                    </div>
                    <div>
                      <h4 className="font-black dark:text-white">{bill.name}</h4>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-1 mt-1">
                        <Clock size={12} className="text-purple-500" /> Due {new Date(bill.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-6">
                    <div className="hidden sm:block">
                      <p className="text-xl font-black dark:text-white">${bill.amount.toFixed(2)}</p>
                      <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Awaiting Pay</p>
                    </div>
                    <button 
                      onClick={() => setSelectedBill(bill)}
                      className="px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-purple-500 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95"
                    >
                      Pay Now
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white dark:bg-[#111] border border-dashed border-gray-200 dark:border-gray-800 p-12 rounded-[2rem] text-center">
                 <div className="w-16 h-16 bg-gray-50 dark:bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-300">
                    <CheckCircle2 size={32} />
                 </div>
                 <h4 className="text-sm font-black dark:text-white uppercase tracking-widest">All caught up!</h4>
                 <p className="text-xs text-gray-400 mt-2">No pending bills found in your account.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <h3 className="text-lg font-black dark:text-white uppercase tracking-widest">Financial Summary</h3>
          <div className="custom-gradient p-8 rounded-[2.5rem] text-white shadow-2xl shadow-purple-900/40 relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-1">Total Due this Month</h4>
              <h2 className="text-4xl font-black mb-8">${totalDue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full w-fit">
                <TrendingUp size={14} className="text-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-widest">Healthy Cashflow</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
               <Zap size={80} />
            </div>
          </div>
          
          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] space-y-6 shadow-sm">
             <div className="flex items-center justify-between">
               <h4 className="font-black text-xs dark:text-white uppercase tracking-widest">Monthly Analytics</h4>
               <span className="text-[10px] font-black text-purple-500 uppercase tracking-widest">Live</span>
             </div>
             
             <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <span>Utilities</span>
                    <span className="dark:text-white">$450.00</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full w-[45%] bg-orange-500 rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <span>Subscriptions</span>
                    <span className="dark:text-white">$120.50</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full w-[12%] bg-indigo-500 rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <span>Mobile & Data</span>
                    <span className="dark:text-white">$85.00</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full w-[8%] bg-emerald-500 rounded-full"></div>
                  </div>
                </div>
             </div>
             <p className="text-[10px] text-gray-400 font-bold text-center uppercase tracking-tighter leading-relaxed">
               You spent 15% less on bills compared to last month. Great job!
             </p>
          </div>
        </div>
      </div>

      {/* QUICK SERVICES MODALS */}
      {activeServiceModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#0f0f0f] w-full max-w-md rounded-[3rem] shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                    {activeServiceModal === 'recharge' && <Phone size={20} />}
                    {activeServiceModal === 'data' && <Signal size={20} />}
                    {activeServiceModal === 'utilities' && <Droplets size={20} />}
                    {activeServiceModal === 'cable' && <Monitor size={20} />}
                 </div>
                 <h3 className="text-xl font-black dark:text-white uppercase tracking-tight">
                    {activeServiceModal === 'recharge' && 'Mobile Top-up'}
                    {activeServiceModal === 'data' && 'Data Bundle'}
                    {activeServiceModal === 'utilities' && 'Utility Payment'}
                    {activeServiceModal === 'cable' && 'Cable Subscription'}
                 </h3>
              </div>
              <button onClick={() => setActiveServiceModal(null)} className="p-2 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleQuickServicePayment} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Select Provider</label>
                <select 
                  value={serviceProvider}
                  onChange={(e) => setServiceProvider(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-4 text-xs font-bold outline-none dark:text-white"
                  required
                >
                  <option value="">Choose a Provider</option>
                  {activeServiceModal === 'recharge' || activeServiceModal === 'data' ? (
                    <>
                      <option value="AT&T">AT&T</option>
                      <option value="Verizon">Verizon</option>
                      <option value="T-Mobile">T-Mobile</option>
                    </>
                  ) : activeServiceModal === 'utilities' ? (
                    <>
                      <option value="Water Corp">Water Corp</option>
                      <option value="City Power">City Power</option>
                      <option value="Natural Gas">Natural Gas</option>
                    </>
                  ) : (
                    <>
                      <option value="Netflix">Netflix</option>
                      <option value="Hulu">Hulu</option>
                      <option value="Disney+">Disney+</option>
                      <option value="DirectTV">DirectTV</option>
                    </>
                  )}
                </select>
              </div>

              {activeServiceModal === 'recharge' || activeServiceModal === 'data' ? (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    value={servicePhone}
                    onChange={(e) => setServicePhone(e.target.value)}
                    placeholder="+1 (555) 000-0000" 
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400"
                    required
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Account / Smartcard ID</label>
                  <input 
                    type="text" 
                    value={serviceAccount}
                    onChange={(e) => setServiceAccount(e.target.value)}
                    placeholder="Enter ID number" 
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400"
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Amount ($)</label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[10, 20, 50].map(amt => (
                    <button 
                      key={amt}
                      type="button"
                      onClick={() => setServiceAmount(amt.toString())}
                      className={`py-3 rounded-xl text-xs font-black border transition-all ${serviceAmount === amt.toString() ? 'bg-purple-500 text-white border-purple-500' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-500 hover:border-purple-500'}`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <input 
                  type="number" 
                  value={serviceAmount}
                  onChange={(e) => setServiceAmount(e.target.value)}
                  placeholder="Custom Amount" 
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all"
                  required
                />
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className="w-full custom-gradient text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-purple-900/30 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
              >
                {isProcessing ? <Clock className="animate-spin" size={20} /> : 'Complete Transaction'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Bill Pay Modal */}
      {selectedBill && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#0f0f0f] w-full max-sm:max-w-xs max-w-sm rounded-[3rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border border-gray-200 dark:border-gray-800">
            <div className="p-10 text-center space-y-8">
              <div className="w-24 h-24 rounded-[2rem] custom-gradient text-white mx-auto flex items-center justify-center shadow-2xl shadow-purple-500/20">
                <CreditCard size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black dark:text-white uppercase tracking-tight">Confirm Payment</h3>
                <p className="text-sm text-gray-500 font-medium">Pay <span className="font-black text-purple-600 dark:text-purple-400">{selectedBill.name}</span></p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-3xl flex flex-col gap-1 border border-gray-100 dark:border-white/5">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount to Deduct</span>
                <span className="text-3xl font-black dark:text-white">${selectedBill.amount.toFixed(2)}</span>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedBill(null)}
                  disabled={isProcessing}
                  className="flex-1 py-5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-200 dark:hover:bg-gray-700 transition-all active:scale-95"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handlePayBill(selectedBill)}
                  disabled={isProcessing}
                  className="flex-1 py-5 custom-gradient text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-purple-900/30 active:scale-95 transition-all disabled:opacity-50"
                >
                  {isProcessing ? <Clock className="animate-spin" size={18} /> : 'Pay Now'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Biller Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#0f0f0f] w-full max-w-md rounded-[3rem] shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-xl font-black dark:text-white uppercase tracking-tight">Add New Biller</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddBill} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Biller Name</label>
                <input 
                  type="text" 
                  value={newBillName}
                  onChange={(e) => setNewBillName(e.target.value)}
                  placeholder="e.g. Disney+ Subscription" 
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Category</label>
                  <select 
                    value={newBillCategory}
                    onChange={(e) => setNewBillCategory(e.target.value as Bill['category'])}
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-4 text-xs font-bold outline-none dark:text-white"
                  >
                    <option value="Utilities">Utilities</option>
                    <option value="Internet">Internet</option>
                    <option value="Subscription">Subscription</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Amount ($)</label>
                  <input 
                    type="number" 
                    value={newBillAmount}
                    onChange={(e) => setNewBillAmount(e.target.value)}
                    placeholder="0.00" 
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Due Date</label>
                <input 
                  type="date" 
                  value={newBillDate}
                  onChange={(e) => setNewBillDate(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-4 px-5 text-sm font-bold outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full custom-gradient text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-purple-900/30 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
              >
                <PlusCircle size={20} /> Register New Biller
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillPayments;
