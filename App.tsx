
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Wallet from './pages/Wallet';
import AIAssistant from './pages/AIAssistant';
import Loans from './pages/Loans';
import Auth from './pages/Auth';
import Settings from './pages/Settings';
import Transactions from './pages/Transactions';
import BillPayments from './pages/BillPayments';
import Analytics from './pages/Analytics';
import Support from './pages/Support';
import Cards from './pages/Cards';
import Profile from './pages/Profile';
import { Loader2 } from 'lucide-react';

const AppRoutes = () => {
  const { isAuthenticated, isLoading } = useAppContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-fin-bg-light dark:bg-[#0a0a0a] flex items-center justify-center">
        <Loader2 className="animate-spin text-emerald-500" size={48} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth />;
  }

  return (
    <div className="flex h-screen bg-fin-bg-light dark:bg-[#0a0a0a] overflow-hidden">
      <Sidebar isOpen={sidebarOpen} toggle={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header toggleSidebar={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/cards" element={<Cards />} />
            <Route path="/ai" element={<AIAssistant />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/bills" element={<BillPayments />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/support" element={<Support />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </HashRouter>
  );
};

export default App;
