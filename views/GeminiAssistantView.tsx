import React, { useState, useRef, useEffect } from 'react';
import { UserPreferences } from '../types';
import { chatWithGemini } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const GeminiAssistantView: React.FC<{ prefs: UserPreferences }> = ({ prefs }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: `Hi 👋 What would you like to explore?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async (overrideInput?: string) => {
    const userMsg = (overrideInput || input).trim();
    if (!userMsg || loading) return;

    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    if (!overrideInput) setInput('');
    setLoading(true);

    try {
      const response = await chatWithGemini(userMsg, prefs);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Intelligence failed to synchronize. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const commandChips = [
    { label: 'Explain Loss', cmd: '/loss', icon: 'fa-chart-line-down' },
    { label: 'Stress Test', cmd: '/stress interest rates rise', icon: 'fa-bolt' },
    { label: 'Why Not', cmd: '/why-not AAPL', icon: 'fa-hand' },
    { label: 'Confidence', cmd: '/confidence', icon: 'fa-gauge-high' },
    { label: 'X-Ray', cmd: '/xray', icon: 'fa-microscope' },
    { label: 'Time Travel', cmd: '/timetravel NVDA', icon: 'fa-hourglass-half' },
    { label: 'Bias Check', cmd: '/bias', icon: 'fa-mask' },
    { label: 'Translate', cmd: '/translate volatility', icon: 'fa-language' },
    { label: 'Market Today', cmd: '/today', icon: 'fa-calendar-day' },
  ];

  return (
    <div className="flex flex-col h-[78vh] animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-4 px-1 shrink-0">
        <h1 className="text-xl font-bold flex items-center gap-3 text-brand-charcoal dark:text-brand-offWhite">
          <i className="fas fa-brain text-brand-accentBlue"></i> MarketLens Assistant
        </h1>
        <div className="text-[10px] bg-brand-blueLight dark:bg-brand-accentBlue/10 text-brand-accentBlue px-3 py-1.5 rounded-full font-bold uppercase tracking-widest shadow-sm">
          Gemini Intelligence
        </div>
      </div>

      {/* Command Bar UI - High Efficiency Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-2 shrink-0 mb-4">
          {commandChips.map(chip => (
              <button 
                key={chip.label}
                onClick={() => handleSend(chip.cmd)}
                className="flex items-center gap-2 whitespace-nowrap bg-white dark:bg-brand-darkCard border border-[#D6E4F0] dark:border-white/10 px-4 py-2.5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-brand-charcoal dark:text-gray-300 hover:border-brand-accentBlue hover:text-brand-accentBlue transition-all shadow-sm active:scale-95"
              >
                  <i className={`fas ${chip.icon} text-brand-accentBlue`}></i> {chip.label}
              </button>
          ))}
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar mb-6"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-5 rounded-[24px] text-sm leading-relaxed font-medium shadow-sm transition-all ${
              m.role === 'user' 
                ? 'bg-brand-charcoal text-white rounded-br-none' 
                : 'bg-white dark:bg-brand-darkCard text-brand-charcoal dark:text-brand-offWhite rounded-bl-none border border-[#D6E4F0] dark:border-white/10'
            }`}>
              {m.content}
              {m.content.includes("This is decision support") && (
                <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5 text-[9px] text-brand-warmgrey uppercase tracking-widest font-bold">
                   Decision Support Module
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="bg-white dark:bg-brand-darkCard p-4 rounded-2xl border border-[#D6E4F0] dark:border-white/10 flex gap-2 items-center">
                <div className="w-1.5 h-1.5 bg-brand-accentBlue rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-brand-accentBlue rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-brand-accentBlue rounded-full animate-bounce delay-150"></div>
             </div>
          </div>
        )}
      </div>

      <div className="relative shrink-0 pb-2">
        <input 
          type="text" 
          placeholder="Type a command or ask a question..."
          className="w-full bg-white dark:bg-brand-darkCard border border-[#D6E4F0] dark:border-white/10 p-5 pr-14 rounded-[24px] focus:outline-none focus:ring-4 focus:ring-brand-accentBlue/10 transition-all text-sm font-medium shadow-lg"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button 
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          className="absolute right-3.5 top-1/2 -translate-y-[calc(50%+4px)] w-10 h-10 bg-brand-accentBlue rounded-2xl flex items-center justify-center text-white shadow-lg disabled:opacity-50"
        >
          <i className="fas fa-paper-plane text-xs"></i>
        </button>
      </div>
    </div>
  );
};

export default GeminiAssistantView;