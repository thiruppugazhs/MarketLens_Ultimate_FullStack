import React, { useState } from 'react';
import { TradeHistory, LearningFeedback, UserPreferences } from '../types';
import { runSpecializedFeature } from '../services/geminiService';

interface LearningViewProps {
  onAnalyzeTrade: (history: TradeHistory) => void;
  isLoading: boolean;
  feedback: LearningFeedback | null;
  prefs: UserPreferences;
}

const LearningView: React.FC<LearningViewProps> = ({ onAnalyzeTrade, isLoading, feedback, prefs }) => {
  const [history, setHistory] = useState<TradeHistory>({
    symbol: '',
    buyPrice: 0,
    sellPrice: 0,
    quantity: 0,
    outcomeNote: ''
  });
  const [biasResult, setBiasResult] = useState<string | null>(null);
  const [loadingBias, setLoadingBias] = useState(false);

  const handleRunBiasMirror = async () => {
    if (!history.outcomeNote) {
        alert("Please describe your feelings in the note section first.");
        return;
    }
    setLoadingBias(true);
    try {
      const result = await runSpecializedFeature('Bias Mirror', { note: history.outcomeNote }, prefs);
      setBiasResult(result);
    } finally {
      setLoadingBias(false);
    }
  };

  // FIX 1 & 2: INPUT + LABEL COLORS
  const inputClasses = "w-full bg-[#FFFFFF] dark:bg-slate-800 border border-[#D6E4F0] dark:border-slate-700 p-4 rounded-xl text-[#2E2E2E] dark:text-brand-offWhite placeholder-[#9CA3AF] focus:ring-4 focus:ring-brand-accentBlue/10 focus:border-[#3B82F6] outline-none transition-all mt-1.5";
  const labelClasses = "text-sm font-medium text-[#4B5563] dark:text-slate-300 ml-1";
  
  // FIX 4: NUMERIC FIELDS
  const numericClasses = `${inputClasses} text-right font-mono`;
  
  // FIX 5: VISUAL GROUPING
  const cardClasses = "bg-[#FFFDF9] dark:bg-brand-darkCard p-8 rounded-[32px] border border-[#EAEAEA] dark:border-white/5 shadow-xl shadow-black/5";

  return (
    <div className="space-y-8 pb-10 max-w-2xl mx-auto animate-in fade-in duration-500">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-brand-charcoal dark:text-brand-offWhite">Behavioral Intelligence</h1>
        <p className="text-brand-warmgrey dark:text-slate-400 text-sm mt-1 font-medium">Mirror your biases and simulate path-regrets</p>
      </div>

      <div className={cardClasses}>
        <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-brand-charcoal dark:text-brand-offWhite">
           <i className="fas fa-pen-to-square text-brand-accentBlue"></i> Log a Recent Trade
        </h2>
        
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
             <div className="col-span-1">
               <label className={labelClasses}>Symbol</label>
               <input 
                 type="text" 
                 className={inputClasses}
                 placeholder="e.g. RELIANCE"
                 value={history.symbol}
                 onChange={e => setHistory({...history, symbol: e.target.value.toUpperCase()})}
               />
             </div>
             <div className="col-span-1">
               <label className={labelClasses}>Quantity</label>
               <input 
                 type="number" 
                 className={numericClasses}
                 placeholder="0.00"
                 value={history.quantity || ''}
                 onChange={e => setHistory({...history, quantity: parseInt(e.target.value) || 0})}
               />
             </div>
             <div className="col-span-1">
               <label className={labelClasses}>Buy Price (₹)</label>
               <input 
                 type="number" 
                 className={numericClasses}
                 placeholder="0.00"
                 value={history.buyPrice || ''}
                 onChange={e => setHistory({...history, buyPrice: parseFloat(e.target.value) || 0})}
               />
             </div>
             <div className="col-span-1">
               <label className={labelClasses}>Sell Price (₹)</label>
               <input 
                 type="number" 
                 className={numericClasses}
                 placeholder="0.00"
                 value={history.sellPrice || ''}
                 onChange={e => setHistory({...history, sellPrice: parseFloat(e.target.value) || 0})}
               />
             </div>
          </div>

          <div className="pt-2">
             <label className={labelClasses}>Behavior Note (Decision Psychology)</label>
             {/* FIX 3: TEXTAREA BG + BORDER */}
             <textarea 
               className={`${inputClasses} h-32 resize-none bg-[#FFFDF9] dark:bg-slate-800/50`}
               placeholder="I sold early because I was scared of the news, then it doubled..."
               value={history.outcomeNote}
               onChange={e => setHistory({...history, outcomeNote: e.target.value})}
             ></textarea>
             <p className="text-[10px] text-[#9CA3AF] mt-2 font-bold uppercase tracking-wider ml-1">
                “This helps Gemini understand decision psychology (optional)”
             </p>
          </div>
          
          <div className="bg-brand-blueLight/50 dark:bg-brand-accentBlue/10 p-4 rounded-2xl flex items-center gap-3 border border-brand-accentBlue/10">
             <i className="fas fa-brain text-brand-accentBlue text-sm"></i>
             <p className="text-xs text-brand-blue dark:text-brand-accentBlue font-bold">
                🧠 Gemini will analyze this entry for behavioral patterns.
             </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                  onClick={() => onAnalyzeTrade(history)}
                  disabled={isLoading || !history.symbol}
                  className="flex-1 bg-brand-charcoal dark:bg-brand-accentBlue text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-lg active:scale-95 disabled:opacity-50"
              >
                  {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <><i className="fas fa-wand-magic-sparkles"></i> Explain Outcome</>}
              </button>
              <button 
                  onClick={handleRunBiasMirror}
                  disabled={loadingBias || !history.outcomeNote}
                  className="flex-1 border-2 border-brand-accentBlue/30 text-brand-accentBlue py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-accentBlue/5 transition-all active:scale-95 disabled:opacity-50"
              >
                  {loadingBias ? <i className="fas fa-spinner fa-spin"></i> : <><i className="fas fa-mask"></i> Bias Mirror</>}
              </button>
          </div>
        </div>
      </div>

      {biasResult && (
          <div className="bg-white dark:bg-brand-darkCard p-8 rounded-3xl border border-purple-500/20 shadow-xl animate-in slide-in-from-bottom-2">
            <h3 className="text-purple-600 dark:text-purple-400 font-bold mb-3 flex items-center gap-2 uppercase tracking-widest text-xs">
                <i className="fas fa-ghost"></i> Bias Mirror Analysis
            </h3>
            <p className="text-sm text-brand-charcoal dark:text-slate-300 leading-relaxed italic font-medium">"{biasResult}"</p>
            <div className="mt-6 pt-4 border-t border-purple-500/10 text-[9px] text-brand-warmgrey uppercase tracking-widest font-bold">
                Mirroring your decision behavior — awareness leads to mastery.
            </div>
          </div>
      )}

      {feedback && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white dark:bg-brand-darkCard p-6 rounded-3xl border border-emerald-500/20 shadow-sm">
            <h3 className="text-emerald-600 dark:text-emerald-400 font-bold mb-3 flex items-center gap-2 uppercase tracking-widest text-xs">
               <i className="fas fa-microscope"></i> Regret Simulator Outcome
            </h3>
            <p className="text-brand-charcoal dark:text-slate-300 text-sm leading-relaxed font-medium">{feedback.outcomeAnalysis}</p>
          </div>
          <div className="bg-white dark:bg-brand-darkCard p-6 rounded-3xl border border-brand-accentBlue/20 shadow-sm">
            <h3 className="text-brand-blue dark:text-brand-accentBlue font-bold mb-3 flex items-center gap-2 uppercase tracking-widest text-xs">
               <i className="fas fa-fingerprint"></i> Pattern Identification
            </h3>
            <p className="text-brand-charcoal dark:text-slate-300 text-sm leading-relaxed font-medium">{feedback.patternIdentification}</p>
          </div>
          <div className="bg-brand-peach/10 dark:bg-amber-900/10 p-6 rounded-3xl border border-amber-500/20 shadow-sm">
            <h3 className="text-amber-600 dark:text-amber-400 font-bold mb-3 flex items-center gap-2 uppercase tracking-widest text-xs">
               <i className="fas fa-lightbulb"></i> Learning Takeaway
            </h3>
            <p className="text-brand-charcoal dark:text-slate-300 text-sm italic font-medium leading-relaxed">"{feedback.learningTakeaway}"</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningView;