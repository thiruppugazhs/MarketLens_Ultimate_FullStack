
import React from 'react';
import { Scenario } from '../types';

interface ScenarioCardProps {
  scenario: Scenario;
  type: 'bull' | 'base' | 'bear';
}

const ScenarioCard: React.FC<ScenarioCardProps> = ({ scenario, type }) => {
  const styles = {
    bull: {
      border: 'border-green-100',
      bg: 'bg-green-50/30',
      darkBg: 'dark:bg-green-950/10',
      icon: 'fa-arrow-up-right-dots text-brand-green',
      label: 'Bull Case'
    },
    base: {
      border: 'border-blue-100',
      bg: 'bg-blue-50/30',
      darkBg: 'dark:bg-blue-950/10',
      icon: 'fa-equals text-brand-blue',
      label: 'Base Case'
    },
    bear: {
      border: 'border-red-100',
      bg: 'bg-red-50/30',
      darkBg: 'dark:bg-red-950/10',
      icon: 'fa-arrow-down-right-dots text-brand-coral',
      label: 'Bear Case'
    }
  }[type];

  return (
    <div className={`glass-panel p-6 rounded-3xl border ${styles.border} ${styles.bg} ${styles.darkBg} flex flex-col h-full shadow-sm`}>
      <div className="flex items-center gap-3 mb-4">
        <i className={`fas ${styles.icon} text-lg`}></i>
        <h3 className="font-bold text-base text-brand-charcoal dark:text-brand-offWhite">{styles.label}</h3>
      </div>
      
      <p className="text-sm text-brand-charcoal dark:text-gray-300 mb-6 flex-1 leading-relaxed font-medium">
        {scenario.description}
      </p>

      <div className="space-y-4 pt-4 border-t border-black/5 dark:border-white/5">
        <div>
          <h4 className="text-[10px] uppercase font-bold tracking-widest text-brand-warmgrey dark:text-gray-400 mb-2">Triggers</h4>
          <ul className="space-y-1">
            {scenario.triggers?.map((t, i) => (
              <li key={i} className="text-xs text-brand-charcoal dark:text-gray-400 flex gap-2">
                <span className="text-brand-blue">•</span> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ScenarioCard;
