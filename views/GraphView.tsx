
import React, { useState } from 'react';
import { StockData } from '../types';

interface GraphViewProps {
  onSelectStock: (stock: StockData) => void;
}

const GraphView: React.FC<GraphViewProps> = ({ onSelectStock }) => {
  const [activeVisualization, setActiveVisualization] = useState<'HEATMAP' | 'CORRELATION' | 'TREEMAP'>('HEATMAP');

  const correlations = [
    { pair: 'NIFTY : NASDAQ', value: 0.72, status: 'High' },
    { pair: 'RELIANCE : NIFTY', value: 0.88, status: 'Very High' },
    { pair: 'USDINR : NIFTY', value: -0.45, status: 'Inverse' },
    { pair: 'GOLD : NIFTY', value: -0.12, status: 'Weak Inverse' },
  ];

  const sectorPerformance = [
    { name: 'Tech', change: '+2.4%', size: 'w-[40%]', color: 'bg-emerald-500' },
    { name: 'Finance', change: '+1.2%', size: 'w-[25%]', color: 'bg-emerald-400' },
    { name: 'Energy', change: '-0.8%', size: 'w-[15%]', color: 'bg-rose-400' },
    { name: 'Pharma', change: '+0.4%', size: 'w-[12%]', color: 'bg-emerald-300' },
    { name: 'Auto', change: '-2.1%', size: 'w-[8%]', color: 'bg-rose-600' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="text-center py-4">
        <h1 className="text-2xl font-bold text-brand-charcoal dark:text-brand-offWhite">Market Insights</h1>
        <p className="text-brand-warmgrey dark:text-slate-400 text-sm mt-1 font-medium">Visual reasoning and correlation intelligence</p>
      </div>

      {/* Toggle Controls */}
      <div className="flex gap-2 p-1.5 bg-brand-sand dark:bg-slate-900 rounded-2xl border border-black/5 mx-auto max-w-sm">
        {['HEATMAP', 'CORRELATION', 'TREEMAP'].map(v => (
          <button 
            key={v}
            onClick={() => setActiveVisualization(v as any)}
            className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${activeVisualization === v ? 'bg-white dark:bg-slate-800 text-brand-accentBlue shadow-sm' : 'text-brand-warmgrey'}`}
          >
            {v}
          </button>
        ))}
      </div>

      {/* Main Visualization Container */}
      <section className="glass-panel p-6 rounded-[32px] min-h-[350px] shadow-sm flex flex-col">
        {activeVisualization === 'HEATMAP' && (
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-brand-charcoal dark:text-white uppercase tracking-widest text-[10px]">Volatility Heatmap</h3>
              <span className="text-[10px] text-brand-warmgrey font-bold">LIVE (15m Interval)</span>
            </div>
            <div className="grid grid-cols-5 gap-2 h-48">
              {Array.from({ length: 25 }).map((_, i) => {
                const intensity = Math.random();
                const color = intensity > 0.7 ? 'bg-emerald-500' : intensity > 0.4 ? 'bg-emerald-200' : intensity > 0.2 ? 'bg-rose-200' : 'bg-rose-500';
                return (
                  <div key={i} className={`rounded-lg ${color} opacity-80 hover:opacity-100 transition-opacity cursor-crosshair relative group`}>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <span className="bg-black/80 text-white text-[8px] p-1 rounded font-bold">{(intensity * 5).toFixed(1)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="p-4 bg-brand-blueLight/30 dark:bg-brand-accentBlue/10 rounded-2xl border border-brand-accentBlue/10">
               <p className="text-xs text-brand-charcoal dark:text-slate-300 leading-relaxed font-medium">
                 <i className="fas fa-sparkles text-brand-accentBlue mr-2"></i>
                 Gemini Reasoning: High volatility clusters detected in Tech (Zone 1) and Energy (Zone 4). Recommend defensive hedges for swing traders.
               </p>
            </div>
          </div>
        )}

        {activeVisualization === 'CORRELATION' && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <h3 className="font-bold text-brand-charcoal dark:text-white uppercase tracking-widest text-[10px]">Cross-Asset Correlation</h3>
            <div className="space-y-4">
               {correlations.map(c => (
                 <div key={c.pair} className="group">
                    <div className="flex justify-between items-end mb-2">
                       <span className="text-xs font-bold text-brand-charcoal dark:text-slate-300">{c.pair}</span>
                       <span className="text-[10px] font-bold text-brand-warmgrey uppercase tracking-wider">{c.status} ({c.value})</span>
                    </div>
                    <div className="w-full h-2 bg-brand-sand dark:bg-slate-800 rounded-full overflow-hidden border border-black/5">
                       <div 
                         className={`h-full transition-all duration-1000 ${c.value > 0 ? 'bg-brand-accentBlue' : 'bg-brand-coral'}`}
                         style={{ width: `${Math.abs(c.value) * 100}%`, marginLeft: c.value < 0 ? '0' : 'auto' }}
                       ></div>
                    </div>
                 </div>
               ))}
            </div>
            <p className="text-[10px] text-brand-warmgrey font-medium leading-relaxed italic border-l-2 border-brand-accentBlue/30 pl-4 mt-8">
               "NIFTY currently showing higher coupling with NASDAQ than 5-year average. Macro-driven US signals will have 1.2x magnified impact on local sentiment."
            </p>
          </div>
        )}

        {activeVisualization === 'TREEMAP' && (
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
             <h3 className="font-bold text-brand-charcoal dark:text-white uppercase tracking-widest text-[10px]">Market Map (Treemap)</h3>
             <div className="flex flex-wrap gap-1 h-64">
                {sectorPerformance.map(s => (
                  <div 
                    key={s.name} 
                    className={`${s.size} ${s.color} h-full rounded-2xl flex flex-col items-center justify-center p-2 text-white shadow-inner hover:scale-[1.02] transition-transform cursor-pointer overflow-hidden`}
                  >
                     <span className="text-[10px] font-black uppercase tracking-widest">{s.name}</span>
                     <span className="text-xs font-bold">{s.change}</span>
                  </div>
                ))}
             </div>
             <div className="flex justify-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                   <span className="text-[8px] font-bold text-brand-warmgrey uppercase">Bullish Intensity</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                   <span className="text-[8px] font-bold text-brand-warmgrey uppercase">Bearish Intensity</span>
                </div>
             </div>
          </div>
        )}
      </section>

      {/* Intelligence Snapshot Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-brand-charcoal dark:text-brand-offWhite px-1">Signal Divergence</h2>
        <div className="glass-panel overflow-hidden rounded-[28px] border-black/5 shadow-sm">
           <table className="w-full text-left text-sm">
              <thead className="bg-brand-sand dark:bg-slate-900/50 border-b border-black/5">
                 <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-brand-warmgrey uppercase tracking-widest">Asset</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-brand-warmgrey uppercase tracking-widest">Price Divergence</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-brand-warmgrey uppercase tracking-widest">Sentiment Signal</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5">
                 {[
                   { symbol: 'RELIANCE', div: '+2.4%', signal: 'Bullish Engulfing' },
                   { symbol: 'INFY', div: '-1.8%', signal: 'Bearish Divergence' },
                   { symbol: 'HDFC', div: '+0.2%', signal: 'Consolidation' },
                 ].map(row => (
                   <tr key={row.symbol} className="hover:bg-brand-blueLight/20 dark:hover:bg-brand-accentBlue/5 transition-colors cursor-pointer" onClick={() => onSelectStock({ symbol: row.symbol } as any)}>
                      <td className="px-6 py-4 font-bold text-brand-charcoal dark:text-white">{row.symbol}</td>
                      <td className={`px-6 py-4 font-mono font-bold ${row.div.startsWith('+') ? 'text-brand-green' : 'text-brand-coral'}`}>{row.div}</td>
                      <td className="px-6 py-4">
                         <span className="px-3 py-1 bg-brand-sand dark:bg-slate-800 rounded-full text-[9px] font-bold uppercase tracking-widest text-brand-warmgrey">
                            {row.signal}
                         </span>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </section>

      <div className="text-center pb-6">
         <button className="text-[10px] font-bold text-brand-accentBlue uppercase tracking-[0.2em] border-b border-brand-accentBlue pb-1">
            Request Custom Visualization Logic
         </button>
      </div>
    </div>
  );
};

export default GraphView;
