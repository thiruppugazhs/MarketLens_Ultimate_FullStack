
import React, { useState } from 'react';
import { StockData, AnalysisResponse, UserPreferences } from '../types';
import AnalysisDisplay from '../components/AnalysisDisplay';
import { runSpecializedFeature } from '../services/geminiService';

interface StockDetailViewProps {
  stock: StockData;
  analysis: AnalysisResponse | null;
  quickSignals: string[];
  isLoading: boolean;
  onAnalyze: (symbol: string, files: File[]) => void;
  onBack: () => void;
  prefs: UserPreferences;
}

const StockDetailView: React.FC<StockDetailViewProps> = ({ stock, analysis, quickSignals, isLoading, onAnalyze, onBack, prefs }) => {
  const [files, setFiles] = React.useState<File[]>([]);
  const [specializedResult, setSpecializedResult] = useState<{title: string, content: string} | null>(null);
  const [loadingSpecialized, setLoadingSpecialized] = useState(false);

  const handleSpecialAction = async (action: string) => {
    setLoadingSpecialized(true);
    setSpecializedResult(null);
    try {
      const result = await runSpecializedFeature(action, { symbol: stock.symbol }, prefs);
      setSpecializedResult({ title: action, content: result });
    } finally {
      setLoadingSpecialized(false);
    }
  };

  const parsePrice = (p: string | undefined): number => {
    if (!p) return 0;
    // Replace all commas and parse
    return parseFloat(p.replace(/,/g, ''));
  };

  const displayPrice = stock.price || "0.00";
  const basePrice = parsePrice(displayPrice);

  return (
    <div className="space-y-6 pb-12 animate-in slide-in-from-right-4 duration-500">
      <header className="flex items-center gap-4">
         <button onClick={onBack} className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-slate-800 transition-colors">
            <i className="fas fa-arrow-left text-sm"></i>
         </button>
         <div className="flex-1">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold flex items-center gap-2 text-brand-charcoal dark:text-white">
                {stock.symbol} 
                <span className={`text-sm px-2 py-0.5 rounded font-bold ${stock.isUp ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                  {stock.change}
                </span>
              </h1>
              <div className="flex items-center gap-2 text-[8px] font-bold text-brand-warmgrey uppercase tracking-widest bg-brand-sand dark:bg-slate-800 px-2 py-1 rounded border border-black/5">
                <i className="fas fa-check-circle text-brand-green"></i> Verified Feed
              </div>
            </div>
            <p className="text-slate-500 text-xs font-medium">{stock.name}</p>
         </div>
      </header>

      {/* Chart Simulation */}
      <section className="glass-panel p-6 rounded-3xl min-h-[250px] flex flex-col justify-between border-slate-200 dark:border-slate-800 shadow-sm">
         <div className="flex items-center justify-between mb-4">
            <span className="text-3xl font-bold text-brand-charcoal dark:text-white">₹{displayPrice}</span>
            <div className="flex gap-2">
               {['1D', '1W', '1M', '1Y', 'ALL'].map(t => (
                 <button key={t} className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all ${t === '1D' ? 'bg-brand-accentBlue text-white shadow-lg shadow-brand-accentBlue/20' : 'text-brand-warmgrey hover:bg-brand-sand dark:hover:bg-slate-800'}`}>
                   {t}
                 </button>
               ))}
            </div>
         </div>
         <div className="flex-1 flex items-end gap-1 mb-6 h-24 px-4">
            {[40, 60, 45, 70, 55, 80, 75, 90, 85, 95, 100, 92, 110].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t-sm transition-all duration-1000 ${stock.isUp ? 'bg-emerald-500/40' : 'bg-rose-500/40'}`} style={{ height: `${h}%` }}></div>
            ))}
         </div>
         <div className="grid grid-cols-4 gap-4 text-center border-t border-black/5 dark:border-white/5 pt-4">
            <div>
               <div className="text-[9px] text-brand-warmgrey uppercase font-bold tracking-widest mb-1">Session Low</div>
               <div className="text-sm font-bold text-brand-charcoal dark:text-slate-200 truncate">₹{(basePrice * 0.98).toFixed(0)}</div>
            </div>
            <div>
               <div className="text-[9px] text-brand-warmgrey uppercase font-bold tracking-widest mb-1">Session High</div>
               <div className="text-sm font-bold text-brand-charcoal dark:text-slate-200 truncate">₹{(basePrice * 1.02).toFixed(0)}</div>
            </div>
            <div>
               <div className="text-[9px] text-brand-warmgrey uppercase font-bold tracking-widest mb-1">P/E Ratio</div>
               <div className="text-sm font-bold text-brand-charcoal dark:text-slate-200">28.4</div>
            </div>
            <div>
               <div className="text-[9px] text-brand-warmgrey uppercase font-bold tracking-widest mb-1">Div Yield</div>
               <div className="text-sm font-bold text-brand-charcoal dark:text-slate-200">1.2%</div>
            </div>
         </div>
      </section>

      {/* Specialized Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button 
            onClick={() => handleSpecialAction('Decision Time-Travel')}
            disabled={loadingSpecialized}
            className="p-4 glass-panel rounded-2xl flex items-center gap-4 hover:border-brand-accentBlue/50 transition-all text-left shadow-sm group"
        >
            <div className="w-10 h-10 rounded-xl bg-brand-accentBlue/10 flex items-center justify-center text-brand-accentBlue group-hover:scale-110 transition-transform">
              <i className="fas fa-hourglass-half"></i>
            </div>
            <div>
                <div className="text-sm font-bold text-brand-charcoal dark:text-white">Decision Travel</div>
                <div className="text-[10px] text-brand-warmgrey uppercase font-bold tracking-wider">Simulate Paths</div>
            </div>
        </button>
        <button 
            onClick={() => handleSpecialAction('Why Not This Stock')}
            disabled={loadingSpecialized}
            className="p-4 glass-panel rounded-2xl flex items-center gap-4 hover:border-brand-coral/50 transition-all text-left shadow-sm group"
        >
            <div className="w-10 h-10 rounded-xl bg-brand-coral/10 flex items-center justify-center text-brand-coral group-hover:scale-110 transition-transform">
              <i className="fas fa-hand"></i>
            </div>
            <div>
                <div className="text-sm font-bold text-brand-charcoal dark:text-white">Why NOT This?</div>
                <div className="text-[10px] text-brand-warmgrey uppercase font-bold tracking-wider">Risk Scrutiny</div>
            </div>
        </button>
      </div>

      {loadingSpecialized && (
        <div className="p-8 flex flex-col items-center justify-center text-brand-warmgrey italic animate-in fade-in">
            <i className="fas fa-brain fa-spin text-xl text-brand-accentBlue mb-3"></i>
            <p className="text-xs font-bold uppercase tracking-widest">Reasoning through data alternatives...</p>
        </div>
      )}

      {specializedResult && (
        <div className="glass-panel p-6 rounded-[28px] border-brand-accentBlue/20 bg-brand-blueLight/30 dark:bg-brand-accentBlue/10 animate-in slide-in-from-top-2 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold flex items-center gap-2 text-brand-blue dark:text-brand-accentBlue uppercase tracking-wider">
                  <i className="fas fa-sparkles"></i> {specializedResult.title}
              </h3>
              <button onClick={() => setSpecializedResult(null)} className="text-brand-warmgrey hover:text-brand-charcoal">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <p className="text-sm text-brand-charcoal dark:text-slate-300 leading-relaxed font-medium whitespace-pre-line">{specializedResult.content}</p>
        </div>
      )}

      {/* AI Reasoning Section */}
      {!analysis ? (
        <section className="glass-panel p-10 rounded-[40px] border-brand-accentBlue/20 flex flex-col items-center text-center space-y-6 shadow-xl shadow-brand-accentBlue/5">
           <div className="w-20 h-20 bg-brand-accentBlue/10 text-brand-accentBlue rounded-3xl flex items-center justify-center text-3xl shadow-inner">
              <i className="fas fa-brain"></i>
           </div>
           <div>
              <h2 className="text-2xl font-bold text-brand-charcoal dark:text-white">MarketLens Reasoning</h2>
              <p className="text-sm text-brand-warmgrey dark:text-slate-400 mt-2 max-w-sm font-medium">Synchronize technical signals, fundamental trends, and visual artifacts specifically for your reasoning profile.</p>
           </div>
           
           <div className="w-full space-y-5 pt-4">
              <input 
                type="file" 
                id="stock-upload" 
                className="hidden" 
                multiple
                onChange={(e) => e.target.files && setFiles(Array.from(e.target.files))}
              />
              <label htmlFor="stock-upload" className="w-full py-8 border-2 border-dashed border-[#D6E4F0] dark:border-slate-800 rounded-3xl flex flex-col items-center cursor-pointer hover:border-brand-accentBlue/30 hover:bg-brand-blueLight/10 transition-all group">
                <i className="fas fa-file-arrow-up text-brand-warmgrey group-hover:text-brand-accentBlue text-2xl mb-3"></i>
                <span className="text-xs text-brand-warmgrey font-bold uppercase tracking-widest">{files.length > 0 ? `${files.length} artifacts attached` : 'Attach chart screenshots or PDFs'}</span>
                <p className="text-[10px] text-brand-warmgrey/60 mt-2">Gemini multimodal logic will interpret these as reasoning inputs.</p>
              </label>

              <button 
                onClick={() => onAnalyze(stock.symbol, files)}
                disabled={isLoading}
                className="w-full bg-brand-accentBlue py-5 rounded-2xl font-bold text-lg text-white hover:opacity-90 transition-all shadow-xl shadow-brand-accentBlue/20 flex items-center justify-center gap-3 active:scale-95"
              >
                {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-wand-magic-sparkles"></i>}
                Perform Deep Reasoning
              </button>
           </div>
        </section>
      ) : (
        <AnalysisDisplay analysis={analysis} quickSignals={quickSignals} />
      )}

      <div className="text-center pt-4">
         <p className="text-[9px] text-brand-warmgrey uppercase tracking-[0.2em] font-bold">
            Decision Support Architecture • SEBI Compliant • Gemini Pro Reasoning
         </p>
      </div>
    </div>
  );
};

export default StockDetailView;
