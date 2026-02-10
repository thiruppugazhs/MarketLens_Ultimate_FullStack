import React, { useState } from 'react';
import { UserContext, RiskProfile, Timeframe, UserPreferences } from '../types';

interface MarketLensFormProps {
  onAnalyze: (context: UserContext) => void;
  isLoading: boolean;
  defaultSymbol?: string;
  prefs: UserPreferences;
}

const MarketLensForm: React.FC<MarketLensFormProps> = ({ onAnalyze, isLoading, defaultSymbol = '', prefs }) => {
  const [symbol, setSymbol] = useState(defaultSymbol);
  const [timeframe, setTimeframe] = useState<Timeframe>(Timeframe.SWING);
  const [capital, setCapital] = useState('');
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles(Array.from(e.target.files));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol && files.length === 0) return;
    onAnalyze({ 
      ...prefs,
      symbol, 
      timeframe, 
      capitalSize: capital, 
      files 
    });
  };

  const inputClasses = "w-full bg-[#FFFFFF] dark:bg-slate-800 border border-[#D6E4F0] dark:border-slate-700 p-4 rounded-xl text-[#2E2E2E] dark:text-brand-offWhite placeholder-[#9CA3AF] focus:ring-4 focus:ring-brand-accentBlue/10 focus:border-[#3B82F6] outline-none transition-all mt-1.5";
  const labelClasses = "block text-[10px] font-medium text-[#4B5563] dark:text-slate-400 uppercase tracking-widest mb-1 ml-1";

  return (
    <div className="bg-[#FFFDF9] dark:bg-brand-darkCard p-8 rounded-[32px] shadow-xl border border-[#EAEAEA] dark:border-white/5">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className={labelClasses}>Target Asset</label>
          <input
            type="text"
            placeholder="e.g. RELIANCE, TCS, BTC"
            className={inputClasses}
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className={labelClasses}>Timeframe</label>
            <div className="relative mt-1.5">
              <select
                className={`${inputClasses} appearance-none cursor-pointer pr-10`}
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as Timeframe)}
              >
                <option value={Timeframe.INTRADAY}>Intraday</option>
                <option value={Timeframe.SWING}>Swing</option>
                <option value={Timeframe.LONG_TERM}>Long Term</option>
              </select>
              <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"></i>
            </div>
          </div>
          <div>
            <label className={labelClasses}>Capital Allocation (₹)</label>
            <input
              type="number"
              placeholder="0.00"
              className={`${inputClasses} text-right font-mono`}
              value={capital}
              onChange={(e) => setCapital(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className={labelClasses}>Visual Data (Upload)</label>
          <input
            type="file"
            multiple
            className="hidden"
            id="analysis-file-upload"
            onChange={handleFileChange}
            accept="image/*,application/pdf"
          />
          <label
            htmlFor="analysis-file-upload"
            className="mt-1.5 flex flex-col items-center justify-center border-2 border-dashed border-[#D6E4F0] dark:border-slate-700 rounded-2xl p-8 hover:border-brand-accentBlue/30 hover:bg-brand-blueLight/10 dark:hover:bg-brand-accentBlue/5 transition-all cursor-pointer group"
          >
            <i className="fas fa-camera text-2xl text-[#9CA3AF] group-hover:text-brand-accentBlue mb-3"></i>
            <span className="text-xs text-[#4B5563] dark:text-slate-400 font-bold uppercase tracking-wider">
              {files.length > 0 ? `${files.length} artifacts attached` : 'Snap a chart or drop PDFs'}
            </span>
            <p className="text-[10px] text-[#9CA3AF] mt-2 text-center max-w-[200px]">Gemini multimodal logic will reason across your visuals.</p>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading || (!symbol && files.length === 0)}
          className={`w-full py-4.5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg active:scale-95 ${
            isLoading || (!symbol && files.length === 0)
              ? 'bg-[#EAEAEA] dark:bg-slate-800 text-[#9CA3AF] cursor-not-allowed shadow-none'
              : 'bg-brand-accentBlue hover:opacity-90 text-white shadow-brand-accentBlue/20'
          }`}
        >
          {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <><i className="fas fa-wand-magic-sparkles"></i> Synchronize Strategy</>}
        </button>
      </form>
    </div>
  );
};

export default MarketLensForm;