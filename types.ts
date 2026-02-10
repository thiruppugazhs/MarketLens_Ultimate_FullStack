
export enum RiskProfile {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export enum Timeframe {
  INTRADAY = 'intraday',
  SWING = 'swing',
  LONG_TERM = 'long-term'
}

export enum ExperienceLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced'
}

export enum InvestingGoal {
  LEARNING = 'learning',
  LONG_TERM = 'long-term',
  SWING = 'swing'
}

export enum AppTheme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system'
}

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  avatar?: string;
}

export interface UserPreferences {
  user: User | null;
  riskProfile: RiskProfile;
  experienceLevel: ExperienceLevel;
  goal: InvestingGoal;
  marketPreference: 'NSE' | 'BSE' | 'US';
  theme: AppTheme;
}

export interface UserContext extends UserPreferences {
  symbol: string;
  timeframe: Timeframe;
  capitalSize?: string;
  files: File[];
}

export interface Scenario {
  title: string;
  description: string;
  triggers: string[];
  invalidations: string[];
}

export interface AnalysisResponse {
  marketSnapshot: {
    trend: string;
    condition: string;
    sectorContext: string;
  };
  keyDrivers: {
    technical: string;
    fundamental: string;
    news: string;
    sentiment: string;
  };
  scenarios: {
    bull: Scenario;
    base: Scenario;
    bear: Scenario;
  };
  riskAssessment: {
    majorRisks: string[];
    volatilityFactors: string[];
    potentialPitfalls: string[];
  };
  userSuitability: {
    isMatch: boolean;
    explanation: string;
  };
  decisionGuidance: string;
  confidence: number;
}

export interface TradeHistory {
  symbol: string;
  buyPrice: number;
  sellPrice: number;
  quantity: number;
  outcomeNote: string;
}

export interface LearningFeedback {
  outcomeAnalysis: string;
  patternIdentification: string;
  learningTakeaway: string;
}

export interface StockData {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isUp: boolean;
  sentiment: string;
}
