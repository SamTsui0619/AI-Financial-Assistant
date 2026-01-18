
export enum View {
  HOME = 'HOME',
  MARKET = 'MARKET',
  AI_ACTION = 'AI_ACTION',
  TIMELINE = 'TIMELINE',
  PROFILE = 'PROFILE',
  NEWS_DETAIL = 'NEWS_DETAIL',
  SETTINGS = 'SETTINGS',
  STRATEGY = 'STRATEGY',
  TIMELINE_REPORT = 'TIMELINE_REPORT' // 新增：深度全量分析报告视图
}

export interface NewsItem {
  id: string;
  tag: string;
  tagType: 'bullish' | 'bearish' | 'critical_bullish' | 'critical_bearish' | 'neutral';
  time: string;
  displayTime: string;
  title: string;
  source: string;
  sourceUrl?: string;
  aiProvider?: string;
  sentiment?: string;
  sentimentValue?: number;
  content?: string;
  isHistorical?: boolean;
}

export interface StrategyData {
  action: '买入' | '卖出' | '持有' | '观望';
  confidence: number;
  riskLevel: '低' | '中' | '高';
  targets: string[];
  entryPrice: string;
  takeProfit: string;
  stopLoss: string;
  reasoning: string[];
  timeframe: string;
}

export interface GlobalReportData {
  outlook: '看多' | '看空' | '震荡' | '谨慎';
  sentimentScore: number;
  macroThemes: string[];
  riskAssessment: string;
  assetAllocation: { asset: string; action: string; reason: string }[];
  keyNarratives: { title: string; detail: string }[];
  executiveSummary: string;
}

export interface IndexData {
  name: string;
  value: string;
  change: string;
  isUp: boolean;
}

export interface MarketIntelligence {
  indices: IndexData[];
  globalIndices: IndexData[];
  commodities: IndexData[];
  news: NewsItem[];
  sentimentScore: number;
  sentimentAnalysis: string;
  lastUpdated: string;
  providerName: string;
}

export interface ModelConfig {
  id: string;
  name: string;
  provider: string;
  description: string;
  logo: string;
  connected: boolean;
  apiKey: string;
  endpoint: string;
}
