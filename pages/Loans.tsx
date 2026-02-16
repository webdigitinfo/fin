
import React, { useState } from 'react';
import { useAppContext } from '../AppContext';
import { ShieldCheck, Info, Calculator, CheckCircle2, ChevronRight, HelpCircle } from 'lucide-react';

const Loans: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState(5000);
  const [term, setTerm] = useState(12);
  const [step, setStep] = useState(1);
  const creditScore = 745;

  const monthlyPayment = (loanAmount * 1.05) / term;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1 space-y-8 w-full">
          <div>
            <h2 className="text-2xl font-bold dark:text-white">Smart Loans</h2>
            <p className="text-gray-500">Fast approval based on your platform activity</p>
          </div>

          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="font-bold dark:text-white">Calculate Your Loan</h3>
              <Calculator size={20} className="text-purple-500" />
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="text-sm font-semibold text-gray-500">Loan Amount</label>
                  <span className="text-lg font-bold dark:text-white">${loanAmount.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="50000" 
                  step="500" 
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-purple-500 h-2 bg-gray-100 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="text-sm font-semibold text-gray-500">Term (Months)</label>
                  <span className="text-lg font-bold dark:text-white">{term} mo</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[6, 12, 24, 36].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTerm(t)}
                      className={`py-2 rounded-xl text-sm font-bold border transition-all ${term === t ? 'bg-purple-500 border-purple-500 text-white shadow-lg shadow-purple-500/20' : 'border-gray-100 dark:border-gray-800 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'}`}
                    >
                      {t}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-wrap gap-8">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-1">Interest Rate</p>
                <p className="text-xl font-bold text-purple-500">5.2% Fixed</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-1">Monthly Payment</p>
                <p className="text-xl font-bold dark:text-white">${monthlyPayment.toFixed(2)}</p>
              </div>
            </div>

            <button 
              onClick={() => setStep(2)}
              className="w-full custom-gradient text-white py-4 rounded-2xl font-bold shadow-xl shadow-purple-500/20 active:scale-[0.98] transition-all"
            >
              Continue Application
            </button>
          </div>
        </div>

        <div className="w-full md:w-80 space-y-6">
          {/* Credit Score UI */}
          <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8 rounded-3xl text-center">
             <h4 className="font-bold mb-6 dark:text-white">Credit Score</h4>
             <div className="relative w-40 h-40 mx-auto mb-6">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="80" cy="80" r="70" className="stroke-gray-100 dark:stroke-gray-800 fill-none stroke-[8px]" />
                 <circle 
                   cx="80" cy="80" r="70" 
                   className="stroke-purple-500 fill-none stroke-[8px]" 
                   strokeDasharray="440" 
                   strokeDashoffset={440 - (440 * (creditScore / 850))}
                   strokeLinecap="round"
                 />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-3xl font-bold dark:text-white">{creditScore}</span>
                 <span className="text-xs font-bold text-purple-500">EXCELLENT</span>
               </div>
             </div>
             <p className="text-sm text-gray-500 mb-6">Your score is 15 points higher than last month.</p>
             <button className="text-xs font-bold text-purple-500 hover:underline flex items-center justify-center gap-1 mx-auto">
               <Info size={14} /> View Report Details
             </button>
          </div>

          <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-3xl space-y-4">
            <h4 className="font-bold text-sm dark:text-white flex items-center gap-2">
              <ShieldCheck size={18} className="text-purple-500" /> 
              Why choose FinVista?
            </h4>
            <div className="space-y-3">
              {[
                'Instant payout to wallet',
                'No hidden application fees',
                'Flexible repayment plans',
                'Lower rates for gold members'
              ].map(text => (
                <div key={text} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-purple-500 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Repayment Schedule View */}
      <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
          <h3 className="font-bold dark:text-white">Repayment Schedule Preview</h3>
          <button className="p-2 text-gray-400 hover:text-gray-600"><HelpCircle size={18}/></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50">
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Month</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Principal</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Interest</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Total</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {[1, 2, 3].map(m => (
                <tr key={m} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                  <td className="px-6 py-4 text-sm font-semibold dark:text-white">Month {m}</td>
                  <td className="px-6 py-4 text-sm dark:text-gray-300">${(monthlyPayment * 0.95).toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm dark:text-gray-300">${(monthlyPayment * 0.05).toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm font-bold dark:text-white">${monthlyPayment.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <button className="text-purple-500 text-xs font-bold hover:underline">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-6 text-center">
             <p className="text-xs text-gray-400 italic">Showing first 3 months of the proposed {term}-month schedule.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loans;