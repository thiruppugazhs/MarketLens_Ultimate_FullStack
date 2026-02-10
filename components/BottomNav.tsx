
import React from 'react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: 'fa-house', label: 'Home' },
    { id: 'stocks', icon: 'fa-chart-simple', label: 'Stocks' },
    { id: 'graph', icon: 'fa-chart-area', label: 'Insights' }, // NEW: Graph Module
    { id: 'mutual_funds', icon: 'fa-graduation-cap', label: 'Learning' },
    { id: 'portfolio', icon: 'fa-briefcase', label: 'Portfolio' },
    { id: 'gemini_ai', icon: 'fa-brain', label: 'Gemini AI', highlight: true },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-brand-darkBg border-t border-white/5 flex items-center justify-around px-2 z-40">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`relative flex flex-col items-center gap-1 transition-all flex-1 h-full justify-center ${
            activeTab === tab.id 
              ? 'text-brand-accentBlue' 
              : 'text-[#9CA3AF] hover:text-white'
          }`}
        >
          <div className={`relative ${tab.highlight && activeTab !== tab.id ? 'p-1.5 rounded-lg bg-brand-accentBlue/10' : ''} ${tab.highlight && activeTab === tab.id ? 'p-1.5 rounded-lg bg-brand-accentBlue text-white shadow-lg shadow-brand-accentBlue/20' : ''}`}>
            <i className={`fas ${tab.icon} ${tab.highlight ? 'text-lg' : 'text-base'}`}></i>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-[0.15em]">{tab.label}</span>
          {activeTab === tab.id && <div className="absolute top-0 w-8 h-1 bg-brand-accentBlue rounded-b-full"></div>}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
