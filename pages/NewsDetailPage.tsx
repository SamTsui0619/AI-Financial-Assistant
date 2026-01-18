
import React, { useState } from 'react';
import { NewsItem } from '../types';

interface NewsDetailPageProps {
  news: NewsItem | null;
  onBack: () => void;
  onGenerateStrategy: (news: NewsItem) => Promise<void>;
}

const NewsDetailPage: React.FC<NewsDetailPageProps> = ({ news, onBack, onGenerateStrategy }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!news) return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    setStatusMessage("正在调用 AI 专家系统...");
    
    try {
      // 这里的逻辑已经由 intelligenceService 处理了自动切换
      await onGenerateStrategy(news);
    } catch (e: any) {
      setError(e.message || "策略生成失败，请检查 API 配置。");
      setStatusMessage(null);
    } finally {
      setIsGenerating(false);
    }
  };

  const getSentimentInfo = (tagType: NewsItem['tagType']) => {
    switch (tagType) {
      case 'bullish': return { label: '看多', color: 'text-up', bg: 'bg-up/10', icon: 'trending_up' };
      case 'bearish': return { label: '看空', color: 'text-down', bg: 'bg-down/10', icon: 'trending_down' };
      case 'critical_bullish': return { label: '极度看多', color: 'text-premium', bg: 'bg-premium/10', icon: 'auto_awesome' };
      case 'critical_bearish': return { label: '极度看空', color: 'text-black', bg: 'bg-black/10', icon: 'warning' };
      default: return { label: '中性', color: 'text-slate-500', bg: 'bg-slate-100', icon: 'info' };
    }
  };

  const sent = getSentimentInfo(news.tagType);

  return (
    <div className="bg-white min-h-screen animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 p-4 flex justify-between items-center">
        <button className="flex items-center gap-1 text-slate-700" onClick={onBack}>
          <span className="material-symbols-outlined">arrow_back_ios</span>
          <span className="font-bold">返回</span>
        </button>
        <div className="flex gap-4 text-slate-500">
          <span className="material-symbols-outlined cursor-pointer">bookmark</span>
          <span className="material-symbols-outlined cursor-pointer">share</span>
        </div>
      </header>

      <main className="pb-40">
        <div className="px-5 pt-6">
          <h1 className="text-2xl font-black leading-tight tracking-tight mb-4 text-slate-900">{news.title}</h1>
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>{news.source} · {news.displayTime}</span>
            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">visibility</span>12.8k</span>
          </div>
        </div>

        <article className="px-5 py-8 space-y-6 text-slate-700 leading-relaxed text-[17px]">
          <p>{news.content || '该情报正在等待深度解析，请点击下方按钮由 AI 生成研报。'}</p>
        </article>

        <section className="px-4 py-6">
          <div className="rounded-3xl p-6 bg-slate-50 border border-slate-200 shadow-xl">
            <div className="flex items-center justify-between mb-6 pb-5 border-b">
              <h4 className={`text-xl font-black flex items-center gap-2 ${sent.color}`}>{sent.label}<span className="material-symbols-outlined text-2xl">{sent.icon}</span></h4>
              <div className={`p-3 rounded-2xl ${sent.bg} ${sent.color}`}><span className="material-symbols-outlined text-3xl font-fill">{sent.icon}</span></div>
            </div>
            <p className="text-sm text-slate-600 font-medium leading-relaxed italic">AI 分析提示：此情报具有高度实时性，建议结合量价模型参考。</p>
          </div>
        </section>

        {error && (
          <div className="mx-4 mt-2 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              <span className="text-xs font-black">生成研报失败</span>
            </div>
            <p className="text-[10px] opacity-80 leading-relaxed">{error}</p>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-5 max-w-[430px] mx-auto bg-gradient-to-t from-white via-white to-transparent">
        <div className="mb-2 text-center">
          {isGenerating && (
            <p className="text-[10px] text-primary font-black animate-pulse uppercase tracking-widest">
              {statusMessage}
            </p>
          )}
        </div>
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`w-full font-black py-4 rounded-3xl shadow-2xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
            isGenerating ? 'bg-slate-400 cursor-not-allowed text-white/50' : 'bg-slate-900 hover:bg-black text-white'
          }`}
        >
          {isGenerating ? (
            <>
              <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>正在构建策略研报...</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-2xl">bolt</span>
              <span>生成 AI 交易策略</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default NewsDetailPage;
