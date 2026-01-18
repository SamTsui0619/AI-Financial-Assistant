
import React, { useState, useEffect, useCallback } from 'react';
import { View, NewsItem, MarketIntelligence, StrategyData, GlobalReportData } from './types';
import HomePage from './pages/HomePage';
import NewsDetailPage from './pages/NewsDetailPage';
import SettingsPage from './pages/SettingsPage';
import TimelinePage from './pages/TimelinePage';
import ProfilePage from './pages/ProfilePage';
import MarketPage from './pages/MarketPage';
import AIActionPage from './pages/AIActionPage';
import StrategyPage from './pages/StrategyPage';
import TimelineReportPage from './pages/TimelineReportPage'; // 新增
import BottomNav from './components/BottomNav';
import { fetchLiveIntelligenceResilient, generateTradingStrategy, generateTimelineReport } from './intelligenceService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [intelligence, setIntelligence] = useState<MarketIntelligence | null>(null);
  const [currentStrategy, setCurrentStrategy] = useState<StrategyData | null>(null);
  const [currentGlobalReport, setCurrentGlobalReport] = useState<GlobalReportData | null>(null); // 新增
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    setIsRefreshing(true);
    setError(null);
    try {
      const { data, error: apiError } = await fetchLiveIntelligenceResilient();
      if (data) {
        setIntelligence(data);
      } else {
        setError(apiError);
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const handleUpdateNews = (newItems: NewsItem[]) => {
    setIntelligence(prev => {
      const currentNews = prev?.news || [];
      const existingIds = new Set(currentNews.map(n => n.id));
      const filteredNew = newItems.filter(item => !existingIds.has(item.id));
      
      if (filteredNew.length === 0) return prev;

      const baseData: MarketIntelligence = prev || {
        indices: [],
        globalIndices: [],
        commodities: [],
        news: [],
        sentimentScore: 50,
        sentimentAnalysis: 'AI 深度情报系统正在初始化盘口雷达...',
        lastUpdated: new Date().toLocaleTimeString(),
        providerName: 'DeepScan AI'
      };

      return {
        ...baseData,
        news: [...filteredNew, ...currentNews]
      };
    });
  };

  const handleGenerateStrategy = async (news: NewsItem) => {
    try {
      const strategy = await generateTradingStrategy(news);
      setCurrentStrategy(strategy);
      setCurrentView(View.STRATEGY);
    } catch (e: any) {
      throw e; 
    }
  };

  const handleGenerateTimelineReport = async (newsList: NewsItem[]) => {
    try {
      const report = await generateTimelineReport(newsList);
      setCurrentGlobalReport(report);
      setCurrentView(View.TIMELINE_REPORT);
    } catch (e: any) {
      throw e;
    }
  };

  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <HomePage 
          onNewsClick={(n) => { setSelectedNews(n); setCurrentView(View.NEWS_DETAIL); }} 
          onSettingsClick={() => setCurrentView(View.SETTINGS)} 
          data={intelligence} 
          isRefreshing={isRefreshing} 
          onManualRefresh={refreshData} 
          error={error} 
        />;
      case View.NEWS_DETAIL:
        return <NewsDetailPage news={selectedNews} onBack={() => setCurrentView(View.HOME)} onGenerateStrategy={handleGenerateStrategy} />;
      case View.STRATEGY:
        return <StrategyPage strategy={currentStrategy} news={selectedNews} onBack={() => setCurrentView(View.NEWS_DETAIL)} />;
      case View.TIMELINE_REPORT:
        return <TimelineReportPage report={currentGlobalReport} onBack={() => setCurrentView(View.TIMELINE)} />;
      case View.MARKET: 
        return <MarketPage data={intelligence} isRefreshing={isRefreshing} onRefresh={refreshData} error={error} />;
      case View.AI_ACTION: return <AIActionPage />;
      case View.TIMELINE: 
        return <TimelinePage news={intelligence?.news || []} onUpdateNews={handleUpdateNews} onGenerateReport={handleGenerateTimelineReport} />;
      case View.SETTINGS: return <SettingsPage onBack={() => setCurrentView(View.PROFILE)} />;
      case View.PROFILE: return <ProfilePage onSettingsClick={() => setCurrentView(View.SETTINGS)} />;
      default: return <HomePage onNewsClick={() => {}} onSettingsClick={() => {}} data={intelligence} isRefreshing={isRefreshing} onManualRefresh={() => {}} />;
    }
  };

  const hideNav = [View.NEWS_DETAIL, View.STRATEGY, View.SETTINGS, View.TIMELINE_REPORT].includes(currentView);

  return (
    <div className="w-full max-w-[430px] mx-auto h-screen bg-bg-light shadow-2xl relative overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto hide-scrollbar relative bg-bg-light">
        {renderView()}
      </div>
      {!hideNav && <BottomNav currentView={currentView} setView={setCurrentView} />}
    </div>
  );
};

export default App;
