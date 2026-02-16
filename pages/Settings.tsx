
import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { Theme } from '../types';
import { 
  Moon, 
  Sun, 
  Bell, 
  Shield, 
  User, 
  Smartphone, 
  Eye, 
  Globe, 
  Lock,
  ChevronRight
} from 'lucide-react';

const Settings: React.FC = () => {
  const { theme, toggleTheme, user } = useAppContext();
  
  // Local state for toggles that aren't globally managed yet
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const settingsSections = [
    {
      title: 'Appearance',
      icon: <Eye className="text-blue-500" size={20} />,
      description: 'Customize how FinVista looks on your device.',
      items: [
        {
          label: 'Dark Mode',
          description: 'Switch between light and dark themes.',
          action: (
            <button 
              onClick={toggleTheme}
              aria-label="Toggle Dark Mode"
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-2 ring-transparent ring-offset-2 ${theme === Theme.DARK ? 'bg-purple-500' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${theme === Theme.DARK ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          )
        }
      ]
    },
    {
      title: 'Security',
      icon: <Shield className="text-purple-500" size={20} />,
      description: 'Manage your account security and authentication.',
      items: [
        {
          label: 'Two-Factor Authentication',
          description: 'Add an extra layer of security to your account.',
          action: (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded">Enabled</span>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          )
        },
        {
          label: 'Change Password',
          description: 'Last changed 3 months ago.',
          action: <ChevronRight size={18} className="text-gray-400" />
        }
      ]
    },
    {
      title: 'Notifications',
      icon: <Bell className="text-orange-500" size={20} />,
      description: 'Control which updates you receive.',
      items: [
        {
          label: 'Transaction Alerts',
          description: 'Get notified for every spend or receive.',
          action: (
            <button 
              onClick={() => setTransactionAlerts(!transactionAlerts)}
              aria-label="Toggle Transaction Alerts"
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-2 ring-transparent ring-offset-2 ${transactionAlerts ? 'bg-purple-500' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${transactionAlerts ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          )
        },
        {
          label: 'Marketing Emails',
          description: 'News about features and crypto trends.',
          action: (
            <button 
              onClick={() => setMarketingEmails(!marketingEmails)}
              aria-label="Toggle Marketing Emails"
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-2 ring-transparent ring-offset-2 ${marketingEmails ? 'bg-purple-500' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${marketingEmails ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          )
        }
      ]
    }
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h2 className="text-2xl font-bold dark:text-white">Settings</h2>
        <p className="text-gray-500 dark:text-gray-400">Manage your profile, security and preferences</p>
      </div>

      <div className="space-y-6">
        {settingsSections.map((section) => (
          <div key={section.title} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-start gap-4">
              <div className="p-2 rounded-xl bg-gray-50 dark:bg-gray-900">
                {section.icon}
              </div>
              <div>
                <h3 className="font-bold dark:text-white">{section.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{section.description}</p>
              </div>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {section.items.map((item) => (
                <div key={item.label} className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold dark:text-white">{item.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.description}</p>
                  </div>
                  {item.action}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-3xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-xl bg-red-500 text-white">
            <Lock size={20} />
          </div>
          <div>
            <h3 className="font-bold text-red-600 dark:text-red-400">Close Account</h3>
            <p className="text-xs text-red-600/60">Permanently delete your data and close wallet.</p>
          </div>
        </div>
        <button 
          onClick={() => confirm("Are you sure you want to permanently close your account? This action cannot be undone.")}
          className="px-4 py-2 bg-red-500 text-white text-sm font-bold rounded-xl hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Settings;