
import React, { useState } from 'react';
import { 
  Search, 
  HelpCircle, 
  MessageCircle, 
  Mail, 
  Phone, 
  ChevronDown, 
  ChevronUp,
  FileText,
  Send,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Support: React.FC = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      question: "How do I secure my crypto wallet?",
      answer: "We recommend enabling Two-Factor Authentication (2FA) in your settings and using a strong, unique password. FinVista never asks for your private keys."
    },
    {
      question: "What are the transaction fees for USD transfers?",
      answer: "Internal transfers between FinVista accounts are always free. External transfers to other banks may incur a small network fee depending on your member tier."
    },
    {
      question: "Can I cancel a pending transaction?",
      answer: "Most blockchain transactions are irreversible. However, for internal Fiat transfers that are still 'Pending', you can cancel them from the Transaction Details page within 5 minutes."
    },
    {
      question: "How do I apply for a business loan?",
      answer: "Navigate to the Loans section. Based on your activity, you'll see eligible offers. For larger corporate loans, please contact our relationship managers directly."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const handleEmailSupport = () => {
    window.location.href = "mailto:webdigitinfo@gmail.com?subject=Support Request - FinVista";
  };

  const handlePhoneSupport = () => {
    window.location.href = "tel:+2348064407398";
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      <div className="text-center space-y-4 py-8">
        <h2 className="text-4xl font-bold dark:text-white">How can we help?</h2>
        <div className="max-w-xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search help articles..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 ring-purple-500 dark:text-white shadow-xl shadow-purple-500/5"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Live Chat', desc: 'Average wait: 2 mins', icon: <MessageCircle size={24} />, action: () => navigate('/ai'), color: 'text-purple-500' },
          { title: 'Email Support', desc: 'webdigitinfo@gmail.com', icon: <Mail size={24} />, action: handleEmailSupport, color: 'text-blue-500' },
          { title: 'Phone Support', desc: '+234 806 440 7398', icon: <Phone size={24} />, action: handlePhoneSupport, color: 'text-indigo-500' },
        ].map((item, i) => (
          <div 
            key={i} 
            onClick={item.action}
            className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl text-center hover:border-purple-500 transition-all cursor-pointer group"
          >
            <div className={`w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-900 flex items-center justify-center mx-auto mb-4 ${item.color} group-hover:scale-110 transition-transform`}>
              {item.icon}
            </div>
            <h3 className="font-bold dark:text-white">{item.title}</h3>
            <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold dark:text-white flex items-center gap-2">
            <HelpCircle size={24} className="text-purple-500" />
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                >
                  <span className="font-bold text-sm dark:text-white">{faq.question}</span>
                  {activeFaq === i ? <ChevronUp size={18} className="text-purple-500" /> : <ChevronDown size={18} className="text-gray-400" />}
                </button>
                {activeFaq === i && (
                  <div className="p-5 pt-0 text-sm text-gray-500 dark:text-gray-400 leading-relaxed border-t border-gray-50 dark:border-gray-800 animate-in slide-in-from-top-2">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-[2.5rem] shadow-sm relative overflow-hidden">
            {formSubmitted ? (
              <div className="text-center py-10 space-y-4 animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-purple-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-purple-500/20">
                  <CheckCircle size={32} />
                </div>
                <h4 className="text-lg font-bold dark:text-white">Ticket Submitted</h4>
                <p className="text-xs text-gray-500">We've received your inquiry. A support specialist will contact you shortly via webdigitinfo@gmail.com.</p>
                <button 
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs font-bold text-purple-500 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-lg font-bold dark:text-white">Submit a Ticket</h3>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Subject</label>
                    <select className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-xl py-3 px-4 text-xs outline-none dark:text-white">
                      <option>General Inquiry</option>
                      <option>Technical Issue</option>
                      <option>Billing Question</option>
                      <option>Verification Help</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Message</label>
                    <textarea 
                      placeholder="How can we help you today?" 
                      className="w-full h-32 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl py-3 px-4 text-xs outline-none dark:text-white resize-none"
                    ></textarea>
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-purple-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 active:scale-95 transition-all">
                  <Send size={18} /> Send Ticket
                </button>
              </form>
            )}
          </div>

          <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-[2.5rem] space-y-4">
            <h4 className="font-bold text-sm dark:text-white flex items-center gap-2">
              <FileText size={18} className="text-purple-500" />
              Documentation
            </h4>
            <div className="space-y-2">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Security Guide'].map(item => (
                <button key={item} className="w-full flex items-center justify-between p-3 hover:bg-white dark:hover:bg-black rounded-xl text-xs font-medium dark:text-gray-300 transition-colors">
                  {item} <ExternalLink size={12} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
