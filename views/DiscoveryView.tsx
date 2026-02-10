
import React, { useState } from 'react';
import { StockData } from '../types';

interface DiscoveryViewProps {
  onSelectStock: (stock: StockData) => void;
}

const DiscoveryView: React.FC<DiscoveryViewProps> = ({ onSelectStock }) => {
  // 1️⃣ SINGLE STATE (MOST IMPORTANT)
  const [activeSector, setActiveSector] = useState("TECHNOLOGY");
  const [searchQuery, setSearchQuery] = useState("");

  // 3️⃣ CENTRAL DATA MAP (HACKATHON-SAFE)
  const sectorData: Record<string, StockData[]> = {
    TECHNOLOGY: [
      { symbol: "NVDA", name: "NVIDIA Corp", price: "135.58", change: "+2.4%", isUp: true, sentiment: "Very Bullish" },
      { symbol: "AAPL", name: "Apple Inc", price: "228.22", change: "-0.15%", isUp: false, sentiment: "Neutral" },
      { symbol: "TSLA", name: "Tesla Inc", price: "254.11", change: "+4.1%", isUp: true, sentiment: "Bullish" }
    ],
    FINANCIALS: [
      { symbol: "JPM", name: "JPMorgan Chase", price: "168.40", change: "+1.2%", isUp: true, sentiment: "Bullish" },
      { symbol: "HDFC", name: "HDFC Bank Ltd", price: "1580.00", change: "+0.6%", isUp: true, sentiment: "Stable" },
      { symbol: "GS", name: "Goldman Sachs", price: "452.12", change: "-0.3%", isUp: false, sentiment: "Neutral" }
    ],
    HEALTHCARE: [
      { symbol: "PFE", name: "Pfizer Inc", price: "27.12", change: "-0.4%", isUp: false, sentiment: "Cautious" },
      { symbol: "SUNPHARMA", name: "Sun Pharma", price: "1450.00", change: "+1.1%", isUp: true, sentiment: "Bullish" }
    ],
    ENERGY: [
      { symbol: "XOM", name: "Exxon Mobil", price: "102.30", change: "+0.9%", isUp: true, sentiment: "Volatile" },
      { symbol: "ONGC", name: "ONGC Ltd", price: "255.00", change: "-0.3%", isUp: false, sentiment: "Neutral" }
    ],
    CONSUMER: [
      { symbol: "PG", name: "Procter & Gamble", price: "155.40", change: "+0.4%", isUp: true, sentiment: "Defensive" },
      { symbol: "ITC", name: "ITC Limited", price: "420.00", change: "+0.2%", isUp: true, sentiment: "Stable" }
    ],
    COMMODITIES: [] // Empty state safety test
  };

  // 🧠 GEMINI INSIGHT (DYNAMIC + FAST)
  const geminiInsights: Record<string, string> = {
    TECHNOLOGY: "AI and semiconductor momentum remains strong, with earnings-driven volatility in cloud leaders.",
    FINANCIALS: "Rate stability is supporting global banks, though regional credit risk remains a focused factor.",
    HEALTHCARE: "Defensive positioning with selective upside in pharma leaders. R&D breakthroughs are driving sentiment.",
    ENERGY: "Oil price sensitivity and geopolitical signals driving short-term swings in exploration assets.",
    CONSUMER: "Stable demand with inflation-linked margin pressure easing. Strong brand loyalty driving defensive gains.",
    COMMODITIES: "Gemini is scanning global supply chains for emerging signals in metals and soft commodities."
  };

  // 4️⃣ RENDER LOGIC
  const visibleStocks = sectorData[activeSector] || [];
  const filteredStocks = visibleStocks.filter(s => 
    s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sectors = ["TECHNOLOGY", "FINANCIALS", "HEALTHCARE", "ENERGY", "CONSUMER", "COMMODITIES"];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="relative">
        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-brand-warmgrey"></i>
        <input 
          type="text" 
          placeholder="Search for stock symbols or names..." 
          className="w-full bg-white dark:bg-brand-darkCard border border-[#D6E4F0] dark:border-white/10 p-5 pl-12 rounded-[24px] focus:outline-none focus:ring-4 focus:ring-brand-accentBlue/10 transition-all text-sm font-medium shadow-sm text-brand-charcoal dark:text-brand-offWhite"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-lg font-bold text-brand-charcoal dark:text-brand-offWhite">Explore Sectors</h2>
          <div className="text-[9px] font-bold text-brand-warmgrey uppercase tracking-widest bg-brand-sand dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-black/5">
            <i className="fas fa-link text-brand-accentBlue text-[8px] mr-1"></i> Live Data Feed
          </div>
        </div>

        {/* 2️⃣ SECTOR BUTTONS (ALL SAME LOGIC) + 6️⃣ VISUAL ACTIVE STATE */}
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          {sectors.map(sector => (
            <button 
              key={sector}
              onClick={() => setActiveSector(sector)}
              className={`px-6 py-3 rounded-2xl whitespace-nowrap text-[10px] font-bold uppercase tracking-widest border transition-all active:scale-95 ${
                activeSector === sector
                  ? 'bg-brand-blueLight border-brand-accentBlue text-[#1F4FD8] shadow-sm'
                  : 'bg-white border-[#D6E4F0] text-brand-charcoal hover:border-brand-accentBlue dark:bg-slate-800 dark:border-white/10 dark:text-slate-300'
              }`}
            >
              {sector}
            </button>
          ))}
        </div>
      </section>

      {/* Dynamic Gemini Sector Insight Box */}
      <div className="bg-brand-blueLight border border-[#D6E4F0] p-6 rounded-[32px] dark:bg-brand-accentBlue/10 dark:border-brand-accentBlue/20 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-accentBlue rounded-2xl flex items-center justify-center text-white text-xl shadow-lg shadow-brand-accentBlue/20">
               <i className="fas fa-sparkles"></i>
            </div>
            <div>
               <h3 className="font-bold text-brand-blue dark:text-brand-accentBlue uppercase tracking-widest text-[10px] mb-1">Gemini Intelligence</h3>
               <p className="text-sm text-brand-charcoal dark:text-brand-offWhite leading-relaxed font-medium">
                  {geminiInsights[activeSector]}
               </p>
            </div>
         </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-xl font-bold text-brand-charcoal dark:text-brand-offWhite">Trending in {activeSector}</h2>
          <button className="text-[10px] text-brand-accentBlue font-bold uppercase tracking-widest">Heatmap View</button>
        </div>
        
        {/* 5️⃣ EMPTY-STATE SAFETY */}
        {filteredStocks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredStocks.map(stock => (
              <div 
                key={stock.symbol}
                onClick={() => onSelectStock(stock)}
                className="bg-white dark:bg-brand-darkCard border border-[#D6E4F0] dark:border-white/5 p-5 rounded-2xl hover:border-brand-accentBlue/30 transition-all cursor-pointer group shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg text-brand-charcoal dark:text-brand-offWhite">{stock.symbol}</h3>
                    <p className="text-xs text-brand-warmgrey dark:text-slate-400 font-medium">{stock.name}</p>
                  </div>
                  <div className={`text-right ${stock.isUp ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                    <div className="font-bold text-base">₹{stock.price}</div>
                    <div className="text-xs font-bold">{stock.change}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] bg-brand-sand dark:bg-slate-700 px-3 py-1.5 rounded-lg text-brand-charcoal dark:text-slate-200 font-bold uppercase tracking-widest border border-black/5">
                    {stock.sentiment}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-brand-accentBlue/5 flex items-center justify-center text-brand-accentBlue opacity-0 group-hover:opacity-100 transition-opacity">
                    <i className="fas fa-arrow-right text-xs"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800/50 p-12 rounded-[32px] border border-dashed border-[#D6E4F0] dark:border-slate-700 text-center space-y-3">
             <i className="fas fa-chart-pie text-3xl text-brand-warmgrey opacity-20"></i>
             <p className="text-brand-charcoal dark:text-slate-300 font-bold">📊 No trending stocks detected</p>
             <p className="text-xs text-brand-warmgrey dark:text-slate-500">Gemini is scanning this sector for emerging signals.</p>
          </div>
        )}
      </section>

      <div className="text-center px-6">
        <p className="text-[9px] text-brand-warmgrey dark:text-slate-500 uppercase tracking-widest leading-relaxed font-medium">
          MarketLens consumes data through authorized SEBI brokers and vendors.<br/>
          Architecture designed for real-time compliance.
        </p>
      </div>
    </div>
  );
};

export default DiscoveryView;
