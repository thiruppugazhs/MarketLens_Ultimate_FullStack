
import React from 'react';
import { UserPreferences, RiskProfile, ExperienceLevel, InvestingGoal, AppTheme } from '../types';

interface ProfileViewProps {
  prefs: UserPreferences;
  onUpdate: (prefs: UserPreferences) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ prefs, onUpdate }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-10">
      <div className="flex items-center gap-5 p-2">
         <div className="w-20 h-20 bg-gradient-to-br from-brand-blue to-brand-green rounded-[28px] flex items-center justify-center text-white text-3xl shadow-lg">
            <i className="fas fa-user-astronaut"></i>
         </div>
         <div>
            <h1 className="text-2xl font-bold text-brand-charcoal dark:text-brand-offWhite">Investor Profile</h1>
            <p className="text-brand-warmgrey dark:text-gray-400 text-sm font-medium">Joined Oct 2024</p>
         </div>
      </div>

      <div className="glass-panel p-8 rounded-[32px] space-y-8 dark:bg-brand-darkCard">
         <div>
            <label className="text-[10px] text-brand-warmgrey dark:text-gray-400 uppercase font-bold tracking-[0.2em] block mb-4 px-1">Reasoning Depth</label>
            <div className="flex gap-2">
               {Object.values(ExperienceLevel).map(v => (
                 <button 
                   key={v}
                   onClick={() => onUpdate({...prefs, experienceLevel: v})}
                   className={`flex-1 py-3 px-2 rounded-2xl border text-[11px] font-bold uppercase tracking-wider transition-all ${prefs.experienceLevel === v ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20' : 'bg-brand-sand dark:bg-gray-800 border-black/5 dark:border-white/5 text-brand-charcoal dark:text-gray-400'}`}
                 >
                   {v}
                 </button>
               ))}
            </div>
         </div>

         <div>
            <label className="text-[10px] text-brand-warmgrey dark:text-gray-400 uppercase font-bold tracking-[0.2em] block mb-4 px-1">Visual Theme</label>
            <div className="flex gap-2">
               {Object.values(AppTheme).map(v => (
                 <button 
                   key={v}
                   onClick={() => onUpdate({...prefs, theme: v})}
                   className={`flex-1 py-3 px-2 rounded-2xl border text-[11px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${prefs.theme === v ? 'bg-brand-charcoal dark:bg-brand-offWhite border-brand-charcoal dark:border-brand-offWhite text-white dark:text-brand-charcoal shadow-lg' : 'bg-brand-sand dark:bg-gray-800 border-black/5 dark:border-white/5 text-brand-charcoal dark:text-gray-400'}`}
                 >
                   <i className={`fas ${v === AppTheme.LIGHT ? 'fa-sun' : v === AppTheme.DARK ? 'fa-moon' : 'fa-desktop'}`}></i>
                   {v === AppTheme.SYSTEM ? 'Auto' : v}
                 </button>
               ))}
            </div>
         </div>

         <div className="pt-6 border-t border-black/5 dark:border-white/5 space-y-5">
            <div className="flex justify-between items-center px-1">
               <span className="text-sm font-semibold text-brand-charcoal/70 dark:text-gray-400">Accessibility Overrides</span>
               <div className="w-10 h-6 bg-brand-green rounded-full flex items-center justify-end px-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
               </div>
            </div>
         </div>
      </div>

      <button 
        onClick={() => { localStorage.clear(); window.location.reload(); }}
        className="w-full text-brand-coral text-xs font-bold uppercase tracking-widest py-5 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-3xl transition-all"
      >
        Sign Out & Reset AI Core
      </button>

      <div className="text-center p-6">
         <p className="text-[10px] text-brand-warmgrey dark:text-gray-500 uppercase tracking-[0.2em] font-medium leading-loose">
           MarketLens AI V3.14<br/>
           <span className="text-brand-blue">Reasoning Engine: Gemini 3 Pro</span>
         </p>
      </div>
    </div>
  );
};

export default ProfileView;
