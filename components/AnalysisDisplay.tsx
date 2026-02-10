import React from 'react';
import { AnalysisResponse, Scenario } from '../types';
import RiskMeter from './RiskMeter';
import ScenarioCard from './ScenarioCard';

interface AnalysisDisplayProps {
  analysis: AnalysisResponse;
  quickSignals: string[];
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, quickSignals }) => {
  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-700">
      {/* Visual Intelligence - Contrast Safe */}
      {quickSignals.length > 0 && (
        <section className="bg-brand-blueLight border border-[#D6E4F0] p-6 rounded-[32px] dark:bg-brand-accentBlue/10 dark:border-brand-accentBlue/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-brand-accentBlue flex items-center justify-center text-white">
              <i className="fas fa-bolt text-xs"></i>
            </div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-blue dark:text-brand-accentBlue">Intelligence Pulse</h3>
          </div>
          <div className="space-y-3">
            {quickSignals.map((signal, idx) => (
              <p key={idx} className="text-sm text-brand-charcoal dark:text-brand-offWhite font-medium leading-relaxed pl-4 border-l-2 border-brand-accentBlue/30">
                {signal}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Snapshot */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
            { label: 'Trend', value: analysis.marketSnapshot.trend, icon: 'fa-compass text-brand-accentBlue' },
            { label: 'Condition', value: analysis.marketSnapshot.condition, icon: 'fa-cloud-sun text-brand-warmgrey' },
            { label: 'Sector', value: analysis.marketSnapshot.sectorContext, icon: 'fa-network-wired text-brand-green' }
        ].map((item, i) => (
            <div key={i} className="glass-panel p-6 rounded-3xl dark:bg-brand-darkCard">
                <span className="text-[10px] font-bold text-brand-warmgrey dark:text-slate-400 uppercase tracking-widest mb-2 block">{item.label}</span>
                <div className="flex items-center gap-3">
                    <i className={`fas ${item.icon} text-lg`}></i>
                    <span className="text-base font-bold text-brand-charcoal dark:text-brand-offWhite leading-tight">{item.value}</span>
                </div>
            </div>
        ))}
      </section>

      {/* Strategy Logic - Contrast Safe White-on-Grey or Grey-on-White */}
      <section className="glass-panel p-8 rounded-[40px] dark:bg-brand-darkCard">
        <h2 className="text-xl font-bold mb-8 flex items-center gap-3 text-brand-charcoal dark:text-brand-offWhite">
          <i className="fas fa-layer-group text-brand-accentBlue"></i> Strategy Logic
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
              { title: 'Technical', content: analysis.keyDrivers.technical, color: 'text-brand-accentBlue' },
              { title: 'Fundamental', content: analysis.keyDrivers.fundamental, color: 'text-brand-green' },
              { title: 'Sentiment', content: analysis.keyDrivers.sentiment, color: 'text-brand-coral' },
              { title: 'News', content: analysis.keyDrivers.news, color: 'text-brand-warmgrey' }
          ].map((driver, i) => (
            <div key={i} className="space-y-2">
                <h4 className={`text-[10px] font-bold uppercase tracking-widest ${driver.color} dark:brightness-125`}>
                    {driver.title} Perspective
                </h4>
                <p className="text-sm text-brand-charcoal dark:text-slate-300 leading-relaxed font-medium">
                    {driver.content}
                </p>
            </div>
          ))}
        </div>
      </section>

      {/* Scenarios */}
      <section>
        <h2 className="text-xl font-bold mb-6 px-1 text-brand-charcoal dark:text-brand-offWhite">Decision Scenarios</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScenarioCard scenario={analysis.scenarios.bull} type="bull" />
          <ScenarioCard scenario={analysis.scenarios.base} type="base" />
          <ScenarioCard scenario={scenarioWithFallback(analysis.scenarios.bear)} type="bear" />
        </div>
      </section>

      {/* Risk Awareness - High Contrast Fallback */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-red-50 border border-red-200 p-8 rounded-[32px] dark:bg-red-950/20 dark:border-red-900/30">
          <h2 className="text-lg font-bold mb-6 text-brand-coral dark:text-red-400 flex items-center gap-3">
            <i className="fas fa-shield-halved"></i> Risk Awareness
          </h2>
          <ul className="space-y-4">
            {analysis.riskAssessment.majorRisks.map((r, i) => (
              <li key={i} className="text-sm text-brand-charcoal dark:text-brand-offWhite font-medium leading-relaxed flex gap-3">
                <span className="text-brand-coral dark:text-red-400 font-bold">•</span> {r}
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-panel p-8 rounded-[32px] dark:bg-brand-darkCard">
          <h2 className="text-lg font-bold mb-6 text-brand-charcoal dark:text-brand-offWhite flex items-center gap-3">
            <i className="fas fa-user-check text-brand-green"></i> Personal Fit
          </h2>
          <div className="p-5 bg-brand-sand dark:bg-slate-800/50 rounded-2xl mb-6 border border-black/5 dark:border-white/5">
             <div className="flex items-center gap-2 mb-2">
                <span className={`text-sm font-bold ${analysis.userSuitability.isMatch ? 'text-brand-green dark:text-green-400' : 'text-brand-coral dark:text-red-400'}`}>
                    {analysis.userSuitability.isMatch ? 'Match Confirmed' : 'Action Caution'}
                </span>
             </div>
             <p className="text-xs text-brand-warmgrey dark:text-slate-400 leading-relaxed font-medium">{analysis.userSuitability.explanation}</p>
          </div>
          <RiskMeter value={analysis.confidence * 100} label="Reasoning Confidence" />
        </section>
      </div>

      {/* Support Message */}
      <section className="bg-brand-charcoal p-10 rounded-[48px] text-white shadow-2xl shadow-brand-charcoal/30">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-4">
          <i className="fas fa-compass text-brand-accentBlue"></i> Decision Support
        </h2>
        <p className="text-xl leading-relaxed font-medium mb-10 text-slate-100">
          {analysis.decisionGuidance}
        </p>
        <div className="text-[10px] text-slate-400 border-t border-white/10 pt-8 text-center italic tracking-widest uppercase">
           MarketLens provides explanation, not prediction. Decision support, not advice.
        </div>
      </section>
    </div>
  );
};

function scenarioWithFallback(s: any): Scenario {
    return s || { title: 'Bear Case', description: 'No specific bear drivers identified.', triggers: [], invalidations: [] };
}

export default AnalysisDisplay;