
import React, { useState } from 'react';
import { UserPreferences, RiskProfile, ExperienceLevel, InvestingGoal, AppTheme } from '../types';

interface OnboardingProps {
  onComplete: (prefs: UserPreferences) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [prefs, setPrefs] = useState<UserPreferences>({
    riskProfile: RiskProfile.MEDIUM,
    experienceLevel: ExperienceLevel.BEGINNER,
    goal: InvestingGoal.LEARNING,
    marketPreference: 'US',
    theme: AppTheme.LIGHT
  });

  const finish = () => onComplete(prefs);

  return (
    <div className="min-h-screen bg-brand-sand flex flex-col items-center justify-center p-6 text-brand-charcoal">
      <div className="max-w-md w-full glass-panel p-10 rounded-[32px] space-y-10 animate-in fade-in zoom-in duration-500 bg-brand-ivory/90 shadow-2xl shadow-black/5 border border-white/40">
        <div className="text-center">
          <div className="w-20 h-20 bg-brand-blue rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-brand-blue/20">
            <i className="fas fa-brain text-white text-3xl"></i>
          </div>
          <h1 className="text-3xl font-bold">MarketLens</h1>
          <p className="text-brand-warmgrey text-base mt-2">Invest with Understanding</p>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-center mb-6">What's your experience?</h2>
            {Object.values(ExperienceLevel).map(level => (
              <button 
                key={level}
                onClick={() => { setPrefs({...prefs, experienceLevel: level}); setStep(2); }}
                className="w-full text-left p-5 rounded-2xl border border-black/5 bg-white/50 hover:border-brand-blue hover:bg-brand-blue/5 transition-all capitalize shadow-sm group"
              >
                <div className="font-bold text-brand-charcoal group-hover:text-brand-blue transition-colors">{level}</div>
                <div className="text-xs text-brand-warmgrey mt-1">
                  {level === 'beginner' && "I'm new and want simple, non-technical explanations."}
                  {level === 'intermediate' && "I understand the basics but need deeper reasoning."}
                  {level === 'advanced' && "I need data-driven multimodal reasoning outputs."}
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-center mb-6">Define your Risk Appetite</h2>
            {Object.values(RiskProfile).map(risk => (
              <button 
                key={risk}
                onClick={() => { setPrefs({...prefs, riskProfile: risk}); setStep(3); }}
                className="w-full text-left p-5 rounded-2xl border border-black/5 bg-white/50 hover:border-brand-blue hover:bg-brand-blue/5 transition-all capitalize shadow-sm group"
              >
                <div className="font-bold text-brand-charcoal group-hover:text-brand-blue transition-colors">{risk} Risk</div>
                <div className="text-xs text-brand-warmgrey mt-1">
                  {risk === 'low' && "Priority on stability and capital preservation."}
                  {risk === 'medium' && "Balanced approach between growth and security."}
                  {risk === 'high' && "Comfortable with high volatility for potential growth."}
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-center mb-6">Final Settings</h2>
            <div className="space-y-5">
               <div>
                 <label className="text-xs text-brand-warmgrey font-bold uppercase tracking-widest block mb-2 px-1">Investing Goal</label>
                 <select 
                   className="w-full bg-white/50 border border-black/5 p-4 rounded-xl shadow-sm focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                   value={prefs.goal}
                   onChange={e => setPrefs({...prefs, goal: e.target.value as InvestingGoal})}
                 >
                   <option value={InvestingGoal.LEARNING}>Learning & Growth</option>
                   <option value={InvestingGoal.LONG_TERM}>Long Term Wealth</option>
                   <option value={InvestingGoal.SWING}>Active Swing Trading</option>
                 </select>
               </div>
               <div>
                 <label className="text-xs text-brand-warmgrey font-bold uppercase tracking-widest block mb-2 px-1">Preferred Market</label>
                 <div className="flex gap-3">
                   {['US', 'NSE', 'BSE'].map(m => (
                     <button 
                       key={m}
                       onClick={() => setPrefs({...prefs, marketPreference: m as any})}
                       className={`flex-1 py-3 rounded-xl border transition-all font-bold text-sm ${prefs.marketPreference === m ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20' : 'bg-white/50 border-black/5 text-brand-warmgrey'}`}
                     >
                       {m}
                     </button>
                   ))}
                 </div>
               </div>
            </div>
            <button 
              onClick={finish}
              className="w-full bg-brand-charcoal text-white py-5 rounded-[20px] font-bold text-lg hover:bg-brand-charcoal/90 transition-all shadow-xl shadow-brand-charcoal/10 active:scale-95"
            >
              Start Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
