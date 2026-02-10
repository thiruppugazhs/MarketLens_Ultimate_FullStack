
import React, { useState } from 'react';
import { UserPreferences, AnalysisResponse, UserContext, Timeframe } from '../types';
import MarketLensForm from '../components/MarketLensForm';
import AnalysisDisplay from '../components/AnalysisDisplay';

interface AnalysisViewProps {
  prefs: UserPreferences;
  onAnalyze: (context: UserContext) => void;
  isLoading: boolean;
  analysis: AnalysisResponse | null;
  quickSignals: string[];
  onBack: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ prefs, onAnalyze, isLoading, analysis, quickSignals, onBack }) => {
  const [symbol, setSymbol] = useState('');
  const [timeframe, setTimeframe] = useState<Timeframe>(Timeframe.SWING);
  const [files, setFiles] = useState<File[]>([]);

  if (analysis) {
    return (
      <div className="space-y-6">
        <button onClick={onBack} className="text-slate-400 text-sm flex items-center gap-2 hover:text-white transition-colors">
           <i className="fas fa-arrow-left"></i> Back to Discovery
        </button>
        <AnalysisDisplay analysis={analysis} quickSignals={quickSignals} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <button onClick={onBack} className="text-slate-400 text-sm flex items-center gap-2 hover:text-white transition-colors">
           <i className="fas fa-arrow-left"></i> Cancel
       </button>
       <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">New Analysis</h1>
          <p className="text-slate-400 text-sm">Targeting specific intelligence for your profile</p>
       </div>
       <MarketLensForm 
         onAnalyze={onAnalyze} 
         isLoading={isLoading} 
         defaultSymbol="" 
         prefs={prefs}
       />
    </div>
  );
};

export default AnalysisView;
