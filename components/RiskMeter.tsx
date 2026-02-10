
import React from 'react';

interface RiskMeterProps {
  value: number; // 0 to 100
  label: string;
}

const RiskMeter: React.FC<RiskMeterProps> = ({ value, label }) => {
  const getColor = (v: number) => {
    if (v < 33) return 'bg-brand-coral';
    if (v < 66) return 'bg-brand-blue';
    return 'bg-brand-green';
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2 px-1">
        <span className="text-[10px] font-bold text-brand-warmgrey uppercase tracking-widest">{label}</span>
        <span className="text-xs font-bold text-brand-charcoal dark:text-white">{Math.round(value)}%</span>
      </div>
      <div className="w-full h-2.5 bg-brand-sand dark:bg-slate-800 rounded-full overflow-hidden shadow-inner border border-black/5">
        <div 
          className={`h-full ${getColor(value)} transition-all duration-1000 ease-out shadow-lg`}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};

export default RiskMeter;
