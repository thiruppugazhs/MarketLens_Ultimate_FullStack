
import React, { useState, useEffect } from 'react';
import { UserPreferences, RiskProfile, ExperienceLevel, InvestingGoal, AnalysisResponse, UserContext, TradeHistory, LearningFeedback, StockData, AppTheme, User, Timeframe } from './types';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomeView from './views/HomeView';
import DiscoveryView from './views/DiscoveryView';
import PortfolioView from './views/PortfolioView';
import GeminiAssistantView from './views/GeminiAssistantView';
import ProfileView from './views/ProfileView';
import StockDetailView from './views/StockDetailView';
import LearningView from './views/LearningView';
import SearchView from './views/SearchView';
import GraphView from './views/GraphView';
import Onboarding from './components/Onboarding';
import LoginView from './views/LoginView';
import SignupView from './views/SignupView';
import { analyzeMarket, getQuickSignals } from './services/geminiService';

const App: React.FC = () => {
  const [authStatus, setAuthStatus] = useState<'login' | 'signup' | 'onboarding' | 'authenticated'>(() => {
    const saved = localStorage.getItem('marketlens_prefs');
    if (!saved) return 'login';
    const prefs = JSON.parse(saved);
    if (!prefs.user) return 'login';
    if (!prefs.riskProfile) return 'onboarding';
    return 'authenticated';
  });

  const [prefs, setPrefs] = useState<UserPreferences | null>(() => {
    const saved = localStorage.getItem('marketlens_prefs');
    return saved ? JSON.parse(saved) : null;
  });

  // 🧠 LAYER 1: GLOBAL APP STATE (Central Controller)
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentStock, setCurrentStock] = useState<StockData | null>(null);
  const [currentAnalysis, setCurrentAnalysis] = useState<{data: AnalysisResponse, signals: string[]} | null>(null);
  const [tradeFeedback, setTradeFeedback] = useState<LearningFeedback | null>(null);

  useEffect(() => {
    if (prefs) {
      localStorage.setItem('marketlens_prefs', JSON.stringify(prefs));
      const root = document.documentElement;
      const isDark = prefs.theme === AppTheme.DARK || 
                    (prefs.theme === AppTheme.SYSTEM && window.matchMedia('(prefers-color-scheme: dark)').matches);
      if (isDark) {
        root.classList.add('dark');
        document.body.style.backgroundColor = '#0F172A';
        document.body.style.color = '#F2F2F2';
      } else {
        root.classList.remove('dark');
        document.body.style.backgroundColor = '#F8F4EF';
        document.body.style.color = '#2E2E2E';
      }
    }
  }, [prefs]);

  const handleLogin = (user: User) => {
    const newPrefs = {
      user,
      riskProfile: RiskProfile.MEDIUM,
      experienceLevel: ExperienceLevel.BEGINNER,
      goal: InvestingGoal.LEARNING,
      marketPreference: 'NSE' as any,
      theme: AppTheme.LIGHT
    };
    setPrefs(newPrefs);
    setAuthStatus('onboarding');
  };

  const handleOnboardingComplete = (updatedPrefs: UserPreferences) => {
    setPrefs(updatedPrefs);
    setAuthStatus('authenticated');
  };

  // 🧩 LAYER 3: SUB-MODULE EVENT HANDLERS
  const handleSelectStock = (stock: StockData) => {
    setCurrentStock(stock);
    setCurrentAnalysis(null);
    setActiveTab('stock_detail');
    setSearchQuery(''); // Reset search on navigation
  };

  const handleStartAnalysis = async (symbol: string, files: File[]) => {
    if (!prefs) return;
    setLoading(true);
    try {
      const signals = await Promise.all(
        files.filter(f => f.type.startsWith('image/')).map(f => getQuickSignals(f))
      );
      const data = await analyzeMarket({
        ...prefs,
        symbol,
        timeframe: Timeframe.SWING,
        files
      });
      setCurrentAnalysis({ data, signals });
    } catch (e) {
      console.error(e);
      alert("Intelligence failed to synchronize.");
    } finally {
      setLoading(false);
    }
  };

  if (authStatus === 'login') return <LoginView onLogin={handleLogin} onNavigateToSignup={() => setAuthStatus('signup')} />;
  if (authStatus === 'signup') return <SignupView onSignup={handleLogin} onNavigateToLogin={() => setAuthStatus('login')} />;
  if (authStatus === 'onboarding' && prefs) return <Onboarding onComplete={handleOnboardingComplete} />;

  return (
    <div className="min-h-screen flex flex-col pb-20 transition-all duration-300 overflow-x-hidden">
      <Header 
        onReset={() => { setActiveTab('home'); setSearchQuery(''); }} 
        onProfile={() => setActiveTab('profile')} 
        searchQuery={searchQuery}
        setSearchQuery={(q) => {
          setSearchQuery(q);
          if (q.trim() !== '') setActiveTab('search');
        }}
      />

      <main className="flex-1 container mx-auto px-4 py-4 max-w-4xl">
        {/* 🧩 LAYER 2: ROUTING / SCREEN SWITCHING logic */}
        {activeTab === 'search' && (
          <SearchView query={searchQuery} onSelectStock={handleSelectStock} onBack={() => setActiveTab('home')} />
        )}

        {activeTab === 'home' && (
          <HomeView 
            onSelectStock={handleSelectStock} 
            onQuickExplain={handleSelectStock}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'stocks' && (
          <DiscoveryView onSelectStock={handleSelectStock} />
        )}

        {activeTab === 'graph' && (
          <GraphView onSelectStock={handleSelectStock} />
        )}

        {activeTab === 'mutual_funds' && (
          <LearningView 
            onAnalyzeTrade={(h) => { setLoading(true); setTimeout(() => setLoading(false), 2000); }} 
            isLoading={loading} 
            feedback={tradeFeedback} 
            prefs={prefs!}
          />
        )}

        {activeTab === 'portfolio' && (
          <PortfolioView prefs={prefs!} onSelectStock={handleSelectStock} />
        )}

        {activeTab === 'gemini_ai' && (
          <GeminiAssistantView prefs={prefs!} />
        )}

        {activeTab === 'profile' && (
          <ProfileView prefs={prefs!} onUpdate={setPrefs} />
        )}

        {activeTab === 'stock_detail' && currentStock && (
          <StockDetailView 
            stock={currentStock} 
            analysis={currentAnalysis?.data || null}
            quickSignals={currentAnalysis?.signals || []}
            isLoading={loading}
            onAnalyze={handleStartAnalysis}
            onBack={() => setActiveTab('home')}
            prefs={prefs!}
          />
        )}

        {/* Placeholder screens for IPO, Events, etc. */}
        {(['ipo', 'events', 'f_o', 'guide'].includes(activeTab)) && (
          <div className="p-10 text-center animate-in zoom-in-95 duration-300">
            <div className="w-24 h-24 bg-brand-accentBlue/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-accentBlue text-4xl">
              <i className="fas fa-screwdriver-wrench"></i>
            </div>
            <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-charcoal dark:text-white">
              {activeTab === 'f_o' ? 'F&O Derivatives' : activeTab.toUpperCase()} Module
            </h2>
            <p className="text-brand-warmgrey dark:text-slate-400 mt-2">Gemini is configuring this intelligence layer for your region.</p>
            <button 
              onClick={() => setActiveTab('home')} 
              className="mt-8 bg-brand-charcoal dark:bg-brand-accentBlue text-white px-8 py-4 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-lg active:scale-95"
            >
              Return Home
            </button>
          </div>
        )}
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {loading && (
        <div className="fixed inset-0 bg-brand-darkBg/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-brand-accentBlue border-t-transparent rounded-full animate-spin mb-6"></div>
          <div className="text-center space-y-2">
            <p className="text-lg font-bold text-white">Gemini Thinking...</p>
            <p className="text-xs text-brand-offWhite/60 animate-pulse tracking-widest uppercase">
              Processing data feed • Identifying patterns • Stress testing
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
