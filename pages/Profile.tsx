
import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Award, 
  Calendar, 
  Camera, 
  Edit3, 
  Check, 
  X,
  CreditCard,
  Briefcase,
  Globe,
  Star,
  Zap
} from 'lucide-react';
import { Theme } from '../types';

const Profile: React.FC = () => {
  const { user, setUser, theme } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(user?.name || '');
  const [editedEmail, setEditedEmail] = useState(user?.email || '');

  const purpleTextClass = theme === Theme.DARK ? 'text-[#FF2EFF]' : 'text-purple-600';
  const purpleBgClass = theme === Theme.DARK ? 'bg-[#FF2EFF]' : 'bg-purple-600';

  const handleSave = () => {
    if (user) {
      setUser({
        ...user,
        name: editedName,
        email: editedEmail
      });
      // Simulate API update
      localStorage.setItem('user', JSON.stringify({ ...user, name: editedName, email: editedEmail }));
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(user?.name || '');
    setEditedEmail(user?.email || '');
    setIsEditing(false);
  };

  const stats = [
    { label: 'Member Since', value: 'Jan 2024', icon: <Calendar size={18} /> },
    { label: 'Account Tier', value: user?.tier || 'Platinum', icon: <Award size={18} /> },
    { label: 'Security Level', value: 'Very High', icon: <ShieldCheck size={18} /> },
  ];

  const tierBenefits = [
    { title: 'Zero Fees', description: 'No commission on currency exchange.', icon: <Zap size={16} /> },
    { title: 'Lounge Access', description: 'Exclusive airport lounges worldwide.', icon: <Globe size={16} /> },
    { title: 'Priority Support', description: 'Dedicated account manager 24/7.', icon: <Star size={16} /> },
    { title: 'High Limits', description: 'Up to $100k daily transfers.', icon: <Briefcase size={16} /> },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-[2.5rem] p-8 md:p-12 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
           <User size={180} />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
          <div className="relative group/avatar">
            <img 
              src={user?.avatar} 
              alt="Profile" 
              className="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] object-cover ring-4 ring-purple-500/20 group-hover/avatar:ring-purple-500 transition-all duration-500"
            />
            <button className="absolute bottom-2 right-2 p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-xl text-purple-500 border border-gray-100 dark:border-gray-800 hover:scale-110 active:scale-95 transition-all">
              <Camera size={20} />
            </button>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <div className="space-y-1">
              {isEditing ? (
                <div className="flex flex-col md:flex-row gap-3 items-center">
                  <input 
                    type="text" 
                    value={editedName} 
                    onChange={(e) => setEditedName(e.target.value)}
                    className="text-3xl font-black dark:text-white bg-gray-50 dark:bg-gray-900 border-none rounded-xl px-4 py-2 outline-none focus:ring-2 ring-purple-500 w-full md:w-auto"
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSave} className="p-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors"><Check size={20} /></button>
                    <button onClick={handleCancel} className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-xl hover:bg-gray-200 transition-colors"><X size={20} /></button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <h2 className="text-3xl md:text-4xl font-black dark:text-white tracking-tight">{user?.name}</h2>
                  <button onClick={() => setIsEditing(true)} className="p-2 text-gray-400 hover:text-purple-500 transition-colors"><Edit3 size={18}/></button>
                </div>
              )}
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail size={16} className="text-gray-400" />
                {isEditing ? (
                  <input 
                    type="email" 
                    value={editedEmail} 
                    onChange={(e) => setEditedEmail(e.target.value)}
                    className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 border-none rounded-lg px-2 py-1 outline-none"
                  />
                ) : (
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{user?.email}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
              <div className="bg-purple-500/10 text-purple-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-purple-500/20">
                {user?.tier} Member
              </div>
              <div className="bg-emerald-500/10 text-emerald-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-500/20">
                Verified Account
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Tier */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-[2.5rem] p-8 space-y-6 shadow-sm">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">Account Info</h3>
            <div className="space-y-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-3">
                    <div className={purpleTextClass}>{stat.icon}</div>
                    <span className="text-xs font-bold text-gray-500">{stat.label}</span>
                  </div>
                  <span className="text-sm font-black dark:text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-[2.5rem] p-8 text-white shadow-xl shadow-purple-900/20 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-sm font-black opacity-60 uppercase tracking-[0.2em] mb-4">Tier Progression</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-end">
                  <p className="text-2xl font-black">Diamond Tier</p>
                  <p className="text-xs font-bold opacity-60">85% Complete</p>
                </div>
                <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]"></div>
                </div>
                <p className="text-[10px] font-bold opacity-60 leading-relaxed uppercase tracking-widest">Maintain $50k+ balance for 3 months to unlock next tier.</p>
              </div>
            </div>
            {/* Visual Flare */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>
          </div>
        </div>

        {/* Right Column: Perks & Identity */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">Member Benefits</h3>
              <button className={`text-xs font-black uppercase tracking-widest hover:underline ${purpleTextClass}`}>Learn More</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tierBenefits.map((benefit, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-purple-500 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
                    {benefit.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-black dark:text-white uppercase tracking-tight">{benefit.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-[2.5rem] p-8 shadow-sm">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-8">Quick Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-white/5">
                 <div className="flex items-center gap-3">
                   <CreditCard size={20} className="text-gray-400" />
                   <span className="text-sm font-bold dark:text-white">Default Card</span>
                 </div>
                 <span className="text-xs font-black text-purple-500 uppercase tracking-widest cursor-pointer">VISA 4451</span>
               </div>
               <div className="flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-900 rounded-[2rem] border border-gray-100 dark:border-white/5">
                 <div className="flex items-center gap-3">
                   <Globe size={20} className="text-gray-400" />
                   <span className="text-sm font-bold dark:text-white">Region</span>
                 </div>
                 <span className="text-xs font-black text-purple-500 uppercase tracking-widest cursor-pointer">USA (UTC-5)</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
