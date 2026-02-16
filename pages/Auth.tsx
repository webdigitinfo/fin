
import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { ShieldCheck, Mail, Lock, User, ArrowRight, Github, Chrome, Moon, Sun } from 'lucide-react';
import { Theme } from '../types';

const Auth: React.FC = () => {
  const { login, theme, toggleTheme } = useAppContext();
  const [view, setView] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (view === 'login') {
      login(email || 'alex@example.com');
    } else {
      setView('login');
      alert("Account action simulation successful!");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/4386442/pexels-photo-4386442.jpeg?auto=compress&cs=tinysrgb&w=1920" 
          alt="Financial District Golden Hour" 
          className="w-full h-full object-cover animate-ken-burns scale-110"
        />
        
        {/* Dynamic Glow Overlay */}
        <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_center,rgba(128,0,128,0.35)_0%,transparent_70%)] animate-float-glow pointer-events-none"></div>
        
        {/* Deep Tint Overlays for Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20 dark:from-black dark:via-black/80 dark:to-transparent"></div>
        <div className="absolute inset-0 bg-[#800080]/15 mix-blend-overlay"></div>
        <div className="absolute inset-0 backdrop-blur-[1px]"></div>
      </div>

      {/* Theme Toggle - Top Right */}
      <div className="absolute top-6 right-6 z-20">
        <button 
          onClick={toggleTheme}
          className="p-3 bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all active:scale-95 shadow-xl"
        >
          {theme === Theme.LIGHT ? <Moon size={22} /> : <Sun size={22} className="text-yellow-400" />}
        </button>
      </div>

      <div className="relative z-10 max-w-md w-full animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-3xl custom-gradient flex items-center justify-center text-white font-bold text-4xl mx-auto mb-6 shadow-2xl shadow-purple-900/50 border border-white/20 transition-transform hover:scale-105 duration-500">
            F
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-2xl mb-3 tracking-tighter">
            {view === 'login' && 'FinVista'}
            {view === 'signup' && 'Join FinVista'}
            {view === 'forgot' && 'Reset Access'}
          </h1>
          <p className="text-purple-100/90 font-semibold drop-shadow-lg text-lg">
            {view === 'login' && 'Your future, secured.'}
            {view === 'signup' && 'The next era of wealth starts here.'}
            {view === 'forgot' && "We'll get you back in track."}
          </p>
        </div>

        <div className="bg-white/95 dark:bg-[#0f0f0f]/95 backdrop-blur-2xl border border-white/30 dark:border-white/5 p-8 md:p-10 rounded-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transform transition-all">
          <form onSubmit={handleSubmit} className="space-y-6">
            {view === 'signup' && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="text" placeholder="John Doe" className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400" required />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@finvista.com" 
                  className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400" 
                  required 
                />
              </div>
            </div>

            {view !== 'forgot' && (
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em]">Password</label>
                  {view === 'login' && (
                    <button type="button" onClick={() => setView('forgot')} className="text-[10px] font-black text-purple-600 dark:text-[#FF2EFF] hover:underline uppercase tracking-wider">Forgot?</button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="password" placeholder="••••••••" className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 ring-purple-500 dark:text-white transition-all placeholder:text-gray-400" required />
                </div>
              </div>
            )}

            <button type="submit" className="w-full custom-gradient text-white py-4 md:py-5 rounded-2xl font-black text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-2 group shadow-2xl shadow-purple-900/40 hover:shadow-purple-500/60 active:scale-[0.97] transition-all duration-300">
              {view === 'login' && 'Sign Into FinVista'}
              {view === 'signup' && 'Create Your Wallet'}
              {view === 'forgot' && 'Send Recovery Link'}
              <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
          </form>

          {view !== 'forgot' && (
            <>
              <div className="relative my-8 text-center">
                <span className="relative z-10 bg-white dark:bg-[#0f0f0f] px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Secure Auth</span>
                <div className="absolute top-1/2 left-0 w-full h-px bg-gray-100 dark:bg-white/10"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-3.5 border border-gray-100 dark:border-white/10 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all active:scale-95 group">
                  <Chrome size={18} className="text-red-500 transition-transform group-hover:rotate-12" />
                  <span className="text-xs font-bold dark:text-gray-300 uppercase tracking-widest">Google</span>
                </button>
                <button className="flex items-center justify-center gap-3 py-3.5 border border-gray-100 dark:border-white/10 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all active:scale-95 group">
                  <Github size={18} className="dark:text-white transition-transform group-hover:rotate-12" />
                  <span className="text-xs font-bold dark:text-gray-300 uppercase tracking-widest">GitHub</span>
                </button>
              </div>
            </>
          )}

          <div className="mt-10 text-center border-t border-gray-100 dark:border-white/5 pt-8">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
              {view === 'login' ? "New to FinVista?" : "Already part of the tribe?"}
              <button 
                onClick={() => setView(view === 'login' ? 'signup' : 'login')}
                className="ml-2 font-black text-purple-600 dark:text-[#FF2EFF] hover:underline"
              >
                {view === 'login' ? 'Begin Journey' : 'Login Now'}
              </button>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-white/90 drop-shadow-2xl animate-pulse">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-purple-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.25em]">Military Grade 256-bit Encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
