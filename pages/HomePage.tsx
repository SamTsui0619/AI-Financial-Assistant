
import React from 'react';
import { MarketIntelligence, NewsItem } from '../types';

interface HomePageProps {
  onNewsClick: (news: NewsItem) => void;
  onSettingsClick: () => void;
  data: MarketIntelligence | null;
  isRefreshing: boolean;
  onManualRefresh: () => void;
  error?: string | null;
}

const HomePage: React.FC<HomePageProps> = ({ onNewsClick, onSettingsClick, data, isRefreshing, onManualRefresh, error }) => {
  const newsToDisplay = data?.news.filter(n => !n.isHistorical) || [];

  const getStyleForTag = (tagType: NewsItem['tagType']) => {
    switch (tagType) {
      case 'bullish': return { border: 'border-up', tag: 'bg-up/10 text-up' };
      case 'bearish': return { border: 'border-down', tag: 'bg-down/10 text-down' };
      case 'critical_bullish': return { border: 'border-premium', tag: 'bg-premium text-white' };
      case 'critical_bearish': return { border: 'border-black', tag: 'bg-black text-white' };
      default: return { border: 'border-slate-200', tag: 'bg-slate-100 text-slate-500' };
    }
  };

  const handleSourceClick = (e: React.MouseEvent, news: NewsItem) => {
    e.stopPropagation();
    if (news.sourceUrl) {
      window.open(news.sourceUrl, '_blank');
    }
  };

  return (
    <div className="pb-24 animate-in fade-in duration-300">
      <header className="sticky top-0 z-50 bg-bg-light/80 backdrop-blur-md p-4 flex justify-between items-center border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="bg-primary rounded-lg p-1.5 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-white text-2xl">insights</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none">AI 智能金融</h1>
            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">
              {isRefreshing ? '正在同步全球情报...' : data ? `来源: ${data.providerName}` : '等待同步...'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            className={`p-2 rounded-full hover:bg-slate-200 transition-all ${isRefreshing ? 'animate-spin text-primary' : 'text-slate-700'}`}
            onClick={onManualRefresh}
            disabled={isRefreshing}
          >
            <span className="material-symbols-outlined">sync</span>
          </button>
          <button className="p-2 rounded-full hover:bg-slate-200" onClick={onSettingsClick}>
            <span className="material-symbols-outlined text-slate-700">settings</span>
          </button>
        </div>
      </header>

      {/* 错误提示 */}
      {error && (
        <div className="mx-4 mt-4 bg-amber-50 border border-amber-200 p-4 rounded-3xl">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-amber-500">report</span>
            <div className="flex-1">
              <p className="text-xs font-black text-amber-900 uppercase tracking-widest">数据连接警告</p>
              <p className="text-[10px] text-amber-700 font-bold mt-1 leading-relaxed">{error}</p>
              <button onClick={onManualRefresh} className="mt-2 text-[10px] font-black text-primary underline">点击重试</button>
            </div>
          </div>
        </div>
      )}

      {/* 指数列表 */}
      <div className="flex overflow-x-auto hide-scrollbar gap-3 p-4">
        {data ? (
          data.indices.map((idx, i) => (
            <div key={i} className="flex min-w-[130px] flex-col gap-1 rounded-2xl p-4 bg-white shadow-sm border border-slate-100">
              <p className="text-slate-400 text-xs font-bold">{idx.name}</p>
              <p className="text-lg font-black tracking-tighter">{idx.value}</p>
              <p className={`${idx.isUp ? 'text-up' : 'text-down'} text-xs font-bold`}>{idx.change}</p>
            </div>
          ))
        ) : isRefreshing && (
          [1, 2, 3].map(i => (
            <div key={i} className="min-w-[130px] h-24 rounded-2xl bg-slate-200 animate-pulse"></div>
          ))
        )}
      </div>

      {/* 情绪看板 */}
      {data ? (
        <section className="px-4 py-2">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                AI 情绪监测
              </h3>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{data.lastUpdated}</span>
            </div>
            <div className="flex justify-between items-end mb-4">
              <div>
                <span className="text-4xl font-black text-primary">{data.sentimentScore}</span>
                <p className="text-sm font-bold text-primary">{data.sentimentScore > 50 ? '看多情绪占优' : '看空情绪占优'}</p>
              </div>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${data.sentimentScore}%` }}></div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">{data.sentimentAnalysis}</p>
          </div>
        </section>
      ) : isRefreshing && (
        <div className="mx-4 h-40 rounded-3xl bg-slate-200 animate-pulse"></div>
      )}

      {/* 资讯流 */}
      <section className="mt-6 px-4">
        <h2 className="text-xl font-bold tracking-tight mb-4">核心资讯流</h2>
        <div className="flex flex-col gap-3">
          {data ? (
            newsToDisplay.map((news) => {
              const styles = getStyleForTag(news.tagType);
              const isSearchLink = news.sourceUrl?.includes('baidu') || news.sourceUrl?.includes('bing');
              return (
                <div 
                  key={news.id} 
                  onClick={() => onNewsClick(news)}
                  className={`bg-white p-4 rounded-2xl shadow-sm border-l-4 flex flex-col gap-2 cursor-pointer active:scale-[0.98] transition-all ${styles.border}`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded tracking-widest uppercase ${styles.tag}`}>{news.tag}</span>
                    <span className="text-[10px] text-slate-400 font-bold">{news.displayTime}</span>
                  </div>
                  <h4 className="font-bold text-base text-slate-900 leading-snug">{news.title}</h4>
                  <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-2">
                      <span 
                        onClick={(e) => handleSourceClick(e, news)}
                        className="text-[9px] font-black text-primary underline decoration-primary/30 underline-offset-2 flex items-center gap-1 bg-primary/5 px-2 py-1 rounded-full border border-primary/10"
                      >
                        <span className="material-symbols-outlined text-[12px]">{isSearchLink ? 'search_check' : 'link'}</span>
                        {news.source} • {isSearchLink ? '核验信源' : '点击原文'}
                      </span>
                      {isSearchLink && <span className="text-[8px] text-slate-300 font-medium">真实性加权挖掘</span>}
                    </div>
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-tighter italic">AI: {news.aiProvider || "SYSTEM"}</span>
                  </div>
                </div>
              );
            })
          ) : isRefreshing ? (
            [1, 2, 3, 4].map(i => <div key={i} className="h-24 rounded-2xl bg-slate-200 animate-pulse"></div>)
          ) : (
            <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-10 text-center">
              <span className="material-symbols-outlined text-slate-200 text-5xl">sync_disabled</span>
              <p className="text-slate-400 text-sm font-bold mt-2">未连接情报数据</p>
              <p className="text-[10px] text-slate-300 mt-1 uppercase italic">请检查 API 配置后手动刷新</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
