
import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../AppContext';
import { askFinancialAssistant } from '../services/gemini';
import { MessageSquare, Send, Bot, User, Sparkles, Loader2, Info } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const AIAssistant: React.FC = () => {
  const { user, transactions } = useAppContext();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hello ${user?.name}! I'm your FinVista AI assistant. I have access to your dashboard data. How can I help you optimize your finances today?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Prepare context for AI
    const context = `User: ${user?.name}, Balance: ${user?.usdBalance}, Transactions: ${JSON.stringify(transactions.slice(0, 5))}`;
    
    const aiResponse = await askFinancialAssistant(input, context);
    
    const assistantMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse || "I'm sorry, I couldn't process that.",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  return (
    <div className="h-[calc(100vh-10rem)] max-w-4xl mx-auto flex flex-col p-6 space-y-4 animate-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl custom-gradient flex items-center justify-center text-white">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold dark:text-white">FinVista AI</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
              <span className="text-xs text-gray-500 font-medium">Assistant is online</span>
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600"><Info size={20}/></button>
      </div>

      <div className="flex-1 bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-3xl shadow-sm overflow-hidden flex flex-col">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {messages.map(msg => (
            <div key={msg.id} className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                msg.role === 'assistant' ? 'bg-purple-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
              }`}>
                {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'assistant' 
                  ? 'bg-gray-50 dark:bg-gray-900 dark:text-gray-300' 
                  : 'bg-purple-500 text-white'
              }`}>
                {msg.content}
                <div className={`text-[10px] mt-2 opacity-60 ${msg.role === 'user' ? 'text-right' : ''}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-xl bg-purple-500 text-white flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl">
                <Loader2 size={20} className="animate-spin text-purple-500" />
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex gap-2 bg-gray-50 dark:bg-gray-900 p-2 rounded-2xl">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about your spending, budget, or crypto..." 
              className="flex-1 bg-transparent border-none px-4 py-2 text-sm outline-none dark:text-white"
            />
            <button 
              onClick={handleSend}
              className="bg-purple-500 text-white p-3 rounded-xl hover:bg-purple-600 transition-colors shadow-lg shadow-purple-500/20 active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="flex gap-2 mt-4 overflow-x-auto scrollbar-hide">
            {[
              "Analyze my spending",
              "Should I buy more BTC?",
              "Calculate my savings goal",
              "Explain my last transaction"
            ].map(suggestion => (
              <button 
                key={suggestion}
                onClick={() => setInput(suggestion)}
                className="flex-shrink-0 text-[11px] font-bold text-gray-400 dark:text-gray-500 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-full hover:border-purple-500 hover:text-purple-500 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;