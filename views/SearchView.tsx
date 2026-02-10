
import React from 'react';
import { StockData } from '../types';

interface SearchViewProps {
  query: string;
  onSelectStock: (stock: StockData) => void;
  onBack: () => void;
}

const SearchView: React.FC<SearchViewProps> = ({ query, onSelectStock, onBack }) => {
  // Master data for cross-module search
  const masterData = [
    // Indices
    { symbol: 'NIFTY 50', name: 'NIFTY 50 Index', price: '24,852.15', change: '+105.40 (0.42%)', isUp: true, sentiment: 'Stable', type: 'Index' },
    { symbol: 'SENSEX', name: 'SENSEX Index', price: '81,332.72', change: '+307.22 (0.38%)', isUp: true, sentiment: 'Stable', type: 'Index' },
    
    // Stocks
    { symbol: "NVDA", name: "NVIDIA Corp", price: "135.58", change: "+2.4%", isUp: true, sentiment: "Very Bullish", type: 'Stock' },
    { symbol: "AAPL", name: "Apple Inc", price: "228.22", change: "-0.15%", isUp: false, sentiment: "Neutral", type: 'Stock' },
    { symbol: "TSLA", name: "Tesla Inc", price: "254.11", change: "+4.1%", isUp: true, sentiment: "Bullish", type: 'Stock' },
    { symbol: "JPM", name: "JPMorgan Chase", price: "168.40", change: "+1.2%", isUp: true, sentiment: "Bullish", type: 'Stock' },
    { symbol: "HDFC", name: "HDFC Bank Ltd", price: "1580.00", change: "+0.6%", isUp: true, sentiment: "Stable", type: 'Stock' },
    { symbol: "GS", name: "Goldman Sachs", price: "452.12", change: "-0.3%", isUp: false, sentiment: "Neutral", type: 'Stock' },
    { symbol: "RELIANCE", name: "Reliance Industries", price: "2,988.40", change: "+1.2%", isUp: true, sentiment: "Stable", type: 'Stock' },
    { symbol: "TCS", name: "Tata Consultancy Services", price: "4,105.15", change: "+0.8%", isUp: true, sentiment: "Bullish", type: 'Stock' },
    { symbol: "INFY", name: "Infosys Ltd", price: "1,892.40", change: "-1.4%", isUp: false, sentiment: "Weak", type: 'Stock' },
    { symbol: "ZOMATO", name: "Zomato Ltd", price: "265.12", change: "+4.2%", isUp: true, sentiment: "Very Bullish", type: 'Stock' },

    // IPOs
    { symbol: "SWIGGY", name: "Swiggy Limited IPO", price: "390.00", change: "Upcoming", isUp: true, sentiment: "High Demand", type: 'IPO' },
    { symbol: "HYUNDAI", name: "Hyundai India IPO", price: "1960.00", change: "Upcoming", isUp: true, sentiment: "Bullish", type: 'IPO' },
    { symbol: "OLA", name: "Ola Electric IPO", price: "76.00", change: "+20.5%", isUp: true, sentiment: "Volatile", type: 'IPO' }
  ];

  const filtered = masterData.filter(item => 
    item.symbol.toLowerCase().includes(query.toLowerCase()) || 
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const getIconForType = (type: string) => {
    switch (type) {
      case 'Index': return 'fa-chart-area text-green-500';
      case 'Stock': return 'fa-chart-line text-blue-500';
      case 'IPO': return 'fa-rocket text-orange-500';
      default: return 'fa-magnifying-glass text-gray-500';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-10">
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="text-xl font-bold text-brand-charcoal dark:text-white">
            {query.trim() ? `Search Results` : 'Global Discovery'}
          </h2>
          {query.trim() && (
            <p className="text-xs text-brand-warmgrey font-medium">Found {filtered.length} matches for "{query}"</p>
          )}
        </div>
        <button onClick={onBack} className="text-xs font-bold text-brand-accentBlue uppercase tracking-widest hover:underline">Clear Search</button>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map(item => (
            <div 
              key={item.symbol}
              onClick={() => onSelectStock(item as any as StockData)}
              className="glass-panel p-4 rounded-[20px] flex items-center justify-between border-black/5 hover:border-brand-accentBlue/40 active:scale-[0.98] transition-all cursor-pointer group shadow-sm dark:bg-brand-darkCard"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-sand dark:bg-slate-800 rounded-xl flex items-center justify-center border border-black/5">
                   <i className={`fas ${getIconForType(item.type)} text-sm`}></i>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brand-charcoal dark:text-white text-base leading-none">{item.symbol}</span>
                    <span className={`text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border ${
                      item.type === 'Stock' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      item.type === 'Index' ? 'bg-green-50 text-green-600 border-green-100' :
                      'bg-orange-50 text-orange-600 border-orange-100'
                    }`}>
                      {item.type}
                    </span>
                  </div>
                  <p className="text-[10px] text-brand-warmgrey dark:text-slate-400 font-bold uppercase tracking-tight mt-1">{item.name}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-brand-charcoal dark:text-white text-sm">{item.price === 'Upcoming' ? 'TBA' : '₹' + item.price}</div>
                <div className={`text-[10px] font-bold ${item.isUp ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                   {item.change}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800/50 p-16 rounded-[40px] border border-dashed border-[#D6E4F0] dark:border-slate-700 text-center space-y-4">
           <div className="w-16 h-16 bg-brand-sand dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto">
             <i className="fas fa-search-minus text-2xl text-brand-warmgrey opacity-40"></i>
           </div>
           <div>
             <p className="text-brand-charcoal dark:text-slate-300 font-bold text-lg">No matching results</p>
             <p className="text-sm text-brand-warmgrey dark:text-slate-500 mt-1 max-w-[240px] mx-auto">Gemini couldn't find signals for "{query}". Try a symbol like 'RELIANCE' or 'NIFTY'.</p>
           </div>
           <button 
             onClick={onBack}
             className="mt-4 bg-brand-charcoal dark:bg-brand-accentBlue text-white px-8 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-lg active:scale-95"
           >
             Go Home
           </button>
        </div>
      )}
      
      {/* Search Tips */}
      {!query.trim() && (
        <div className="grid grid-cols-1 gap-4 pt-4">
           <h3 className="text-[10px] font-bold text-brand-warmgrey uppercase tracking-widest px-1">Quick Suggestions</h3>
           <div className="flex flex-wrap gap-2">
             {['RELIANCE', 'NIFTY 50', 'IPO', 'HYUNDAI', 'ZOMATO'].map(tag => (
               <button 
                 key={tag}
                 onClick={() => onSelectStock({ symbol: tag } as any)}
                 className="px-4 py-2 bg-white dark:bg-brand-darkCard border border-black/5 dark:border-white/5 rounded-full text-xs font-bold text-brand-charcoal dark:text-slate-300 hover:border-brand-accentBlue transition-all shadow-sm"
               >
                 {tag}
               </button>
             ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default SearchView;
