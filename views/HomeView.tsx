import React, { useState, useEffect } from 'react';
import { StockData } from '../types';
import { getMarketInsight } from '../services/geminiService';

interface HomeViewProps {
  onSelectStock: (stock: StockData) => void;
  onQuickExplain: (stock: StockData) => void;
  onNavigate: (tab: string) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onSelectStock, onQuickExplain, onNavigate }) => {
  const [insight, setInsight] = useState<string>('Synchronizing market intelligence...');
  
  useEffect(() => {
    getMarketInsight().then(setInsight);
  }, []);

  const indices = [
    { symbol: 'NIFTY 50', name: 'NIFTY 50 Index', price: '24,852.15', change: '+105.40 (0.42%)', isUp: true, sentiment: 'Stable' },
    { symbol: 'SENSEX', name: 'SENSEX Index', price: '81,332.72', change: '+307.22 (0.38%)', isUp: true, sentiment: 'Stable' }
  ];

  const trending: StockData[] = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: '2,988.40', change: '+1.2%', isUp: true, sentiment: 'Stable' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: '4,105.15', change: '+0.8%', isUp: true, sentiment: 'Bullish' },
    { symbol: 'INFY', name: 'Infosys Ltd', price: '1,892.40', change: '-1.4%', isUp: false, sentiment: 'Weak' },
    { symbol: 'ZOMATO', name: 'Zomato Ltd', price: '265.12', change: '+4.2%', isUp: true, sentiment: 'Very Bullish' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      {/* 🏡 Indices Wired to Detail View */}
      <div className="grid grid-cols-2 gap-4">
        {indices.map(idx => (
          <div 
            key={idx.symbol} 
            onClick={() => onSelectStock(idx as StockData)}
            className="glass-panel p-5 rounded-3xl dark:bg-brand-darkCard cursor-pointer hover:border-brand-accentBlue/30 transition-all active:scale-95 shadow-sm"
          >
             <div className="flex justify-between items-center mb-1">
                <div className="text-[10px] text-brand-warmgrey dark:text-slate-400 font-bold uppercase tracking-widest">{idx.symbol}</div>
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-sm animate-pulse"></div>
             </div>
             <div className="text-xl font-bold text-brand-charcoal dark:text-brand-offWhite">{idx.price}</div>
             <div className={`text-xs font-bold mt-1 ${idx.isUp ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                {idx.isUp ? '▲' : '▼'} {idx.change}
             </div>
          </div>
        ))}
      </div>

      {/* Gemini AI Market Insight Card */}
      <section className="bg-brand-blueLight border border-[#D6E4F0] p-6 rounded-[32px] dark:bg-brand-accentBlue/10 dark:border-brand-accentBlue/20 shadow-sm">
         <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-xl bg-brand-accentBlue flex items-center justify-center text-white">
               <i className="fas fa-sparkles text-sm"></i>
            </div>
            <h3 className="text-sm font-bold text-brand-blue dark:text-brand-accentBlue uppercase tracking-wider">Reasoning Summary</h3>
         </div>
         <p className="text-base text-brand-charcoal dark:text-brand-offWhite leading-relaxed font-medium">
            {insight}
         </p>
         <div className="mt-4 flex items-center justify-between">
            <button 
              onClick={() => onNavigate('gemini_ai')}
              className="text-[10px] font-bold text-brand-accentBlue uppercase tracking-[0.2em] hover:underline transition-all"
            >
               Deep Market Reasoning <i className="fas fa-arrow-right ml-1"></i>
            </button>
            <span className="text-[8px] text-brand-warmgrey uppercase font-bold tracking-widest">Authorized Feed Interpretation</span>
         </div>
      </section>

      {/* Trending Stocks */}
      <section>
         <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-xl font-bold text-brand-charcoal dark:text-brand-offWhite">Trending Now</h2>
            <button 
              onClick={() => onNavigate('stocks')}
              className="text-[9px] font-bold text-brand-warmgrey uppercase tracking-widest hover:text-brand-accentBlue"
            >
              View All Sectors
            </button>
         </div>
         <div className="space-y-3">
            {trending.map(stock => (
              <div 
                key={stock.symbol} 
                onClick={() => onSelectStock(stock)}
                className="glass-panel p-5 rounded-2xl flex items-center justify-between hover:border-brand-accentBlue/40 active:scale-[0.98] transition-all cursor-pointer group shadow-sm dark:bg-brand-darkCard"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-sand dark:bg-slate-800 rounded-xl flex items-center justify-center font-bold text-sm text-brand-charcoal dark:text-brand-offWhite border border-black/5">
                     {stock.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-bold text-brand-charcoal dark:text-white text-base">
                      {stock.symbol}
                    </div>
                    <p className="text-xs text-brand-warmgrey dark:text-slate-400 font-medium">{stock.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-brand-charcoal dark:text-white text-base">₹{stock.price}</div>
                  <div className={`text-xs font-bold ${stock.isUp ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                    {stock.isUp ? '▲' : '▼'} {stock.change}
                  </div>
                </div>
              </div>
            ))}
         </div>
      </section>
      
      {/* 🚀 Quick Links Wired to Placeholder Screens */}
      <section className="grid grid-cols-4 gap-4 py-4">
        {[
          { id: 'ipo', icon: 'fa-chart-line', label: 'IPO', color: 'bg-blue-100 text-blue-800' },
          { id: 'events', icon: 'fa-calendar-days', label: 'Events', color: 'bg-red-100 text-red-800' },
          { id: 'f_o', icon: 'fa-tags', label: 'F&O', color: 'bg-green-100 text-green-800' },
          { id: 'guide', icon: 'fa-book-open', label: 'Guide', color: 'bg-gray-100 text-gray-800' }
        ].map(item => (
          <div 
            key={item.label} 
            onClick={() => onNavigate(item.id)}
            className="flex flex-col items-center gap-2 cursor-pointer group"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform shadow-sm`}>
              <i className={`fas ${item.icon} text-lg`}></i>
            </div>
            <span className="text-[10px] text-brand-warmgrey dark:text-slate-400 font-bold uppercase tracking-widest">{item.label}</span>
          </div>
        ))}
      </section>

      <div className="text-center pb-2">
         <p className="text-[9px] text-brand-warmgrey dark:text-slate-500 uppercase tracking-[0.2em] font-medium italic">
            SEBI-Compliant Decision Support Architecture
         </p>
      </div>
    </div>
  );
};

export default HomeView;