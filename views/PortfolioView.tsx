
import React, { useState } from 'react';
import { UserPreferences, StockData } from '../types';
import RiskMeter from '../components/RiskMeter';
import { runSpecializedFeature } from '../services/geminiService';

interface PortfolioViewProps {
  prefs: UserPreferences;
  onSelectStock: (stock: StockData) => void;
}

const PortfolioView: React.FC<PortfolioViewProps> = ({ prefs, onSelectStock }) => {
  const [xrayResult, setXrayResult] = useState<string | null>(null);
  const [loadingXray, setLoadingXray] = useState(false);

  const holdings = [
    { symbol: 'AAPL', name: 'Apple Inc', qty: 10, avgPrice: 190.50, current: 228.22, pl: '+19.8%', price: '228.22', change: '+0.8%', isUp: true, sentiment: 'Neutral' },
    { symbol: 'NVDA', name: 'NVIDIA Corp', qty: 5, avgPrice: 110.20, current: 135.58, pl: '+23.0%', price: '135.58', change: '+2.4%', isUp: true, sentiment: 'Bullish' },
    { symbol: 'TSLA', name: 'Tesla Inc', qty: 15, avgPrice: 240.00, current: 254.11, pl: '+5.8%', price: '254.11', change: '+4.1%', isUp: true, sentiment: 'Bullish' },
  ];

  const handleRunXray = async () => {
    setLoadingXray(true);
    try {
      const result = await runSpecializedFeature('Portfolio X-Ray', holdings, prefs);
      setXrayResult(result);
    } finally {
      setLoadingXray(false);
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-12">
      <section className="text-center pt-4">
        <span className="text-[10px] text-brand-warmgrey font-bold uppercase tracking-widest">Aggregate Value</span>
        <div className="text-4xl font-bold mt-2 text-brand-charcoal dark:text-white">$6,770.25</div>
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-brand-green/10 text-brand-green rounded-full text-xs font-bold">
           <i className="fas fa-arrow-trend-up"></i>
           +14.2% Growth
        </div>
      </section>

      {/* Gemini X-Ray Section */}
      <section className="glass-panel p-8 rounded-[32px] border-brand-blue/10 bg-brand-blue/5 shadow-sm">
         <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-blue rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-blue/20">
                    <i className="fas fa-microscope"></i>
                </div>
                <h2 className="text-xl font-bold text-brand-charcoal dark:text-white">Portfolio Intelligence</h2>
            </div>
            <button 
                onClick={handleRunXray}
                disabled={loadingXray}
                className="text-[10px] font-bold uppercase tracking-widest bg-brand-charcoal text-white px-5 py-2.5 rounded-2xl hover:bg-brand-charcoal/90 transition-all shadow-xl shadow-brand-charcoal/10 disabled:bg-slate-300"
            >
                {loadingXray ? <i className="fas fa-spinner fa-spin mr-2"></i> : null}
                Deep X-Ray
            </button>
         </div>

         {xrayResult ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-top-4">
                <p className="text-base text-brand-charcoal/80 dark:text-slate-300 leading-relaxed font-medium whitespace-pre-line">{xrayResult}</p>
                <div className="pt-6 border-t border-brand-blue/10">
                    <h4 className="text-[10px] font-bold text-brand-warmgrey uppercase tracking-widest mb-3">Invisible Risk Detected</h4>
                    <div className="p-4 bg-brand-ivory/50 rounded-2xl border border-white/50 text-xs text-brand-warmgrey font-medium leading-relaxed italic shadow-sm">
                        "Your current exposure shows a 72% correlation with Tech Volatility Indices. Consider re-aligning with Consumer Staples to match your {prefs.riskProfile} risk profile."
                    </div>
                </div>
            </div>
         ) : (
            <div className="space-y-6">
                <p className="text-sm text-brand-warmgrey font-medium leading-relaxed">
                Analyze sector overexposure, hidden correlations, and run stress-test scenarios based on current macro events.
                </p>
                <RiskMeter value={72} label="Concentration Score" />
            </div>
         )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-5 px-1">
            <h2 className="text-xl font-bold text-brand-charcoal dark:text-white">Current Positions</h2>
            <button className="text-[10px] text-brand-warmgrey font-bold uppercase tracking-widest">Detail View</button>
        </div>
        <div className="space-y-3.5">
           {holdings.map(h => (
             <div 
               key={h.symbol} 
               onClick={() => onSelectStock(h)}
               className="glass-panel p-5 rounded-[24px] flex items-center justify-between border-black/5 hover:scale-[1.01] hover:border-brand-accentBlue/30 transition-all cursor-pointer"
             >
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-brand-ivory dark:bg-slate-900 border border-black/5 dark:border-slate-800 rounded-2xl flex items-center justify-center font-bold text-sm">
                      {h.symbol.slice(0, 2)}
                   </div>
                   <div>
                      <div className="font-bold text-brand-charcoal dark:text-white text-base">{h.symbol}</div>
                      <div className="text-[10px] text-brand-warmgrey uppercase font-bold tracking-wider">{h.qty} Units</div>
                   </div>
                </div>
                <div className="text-right">
                   <div className="font-bold text-brand-green text-base">{h.pl}</div>
                   <div className="text-[10px] text-brand-warmgrey font-bold">${h.current} Current</div>
                </div>
             </div>
           ))}
        </div>
      </section>

      <button className="w-full border-3 border-dashed border-brand-sand dark:border-slate-800 py-8 rounded-[32px] text-brand-warmgrey hover:text-brand-blue hover:bg-white dark:hover:bg-slate-900 transition-all font-bold text-sm">
         <i className="fas fa-plus mr-2"></i> Update Portfolio Data
      </button>
    </div>
  );
};

export default PortfolioView;
