
import React from 'react';
import { StrategyData, NewsItem } from '../types';

interface StrategyPageProps {
  strategy: StrategyData | null;
  news: NewsItem | null;
  onBack: () => void;
}

const StrategyPage: React.FC<StrategyPageProps> = ({ strategy, news, onBack }) => {
  if (!strategy || !news) return (
    <div className="flex flex-col items-center justify-center min-h-screen p-10 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
      <p className="text-slate-500 font-bold">策略引擎正在构建研报...</p>
    </div>
  );

  const getActionColor = (action: string) => {
    if (action.includes('买')) return 'bg-up text-white';
    if (action.includes('卖')) return 'bg-down text-white';
    return 'bg-slate-200 text-slate-700';
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 animate-in fade-in zoom-in duration-500 pb-20">
      <header className="p-4 flex items-center gap-4 border-b border-white/10 sticky top-0 bg-slate-950/80 backdrop-blur-md z-50">
        <button onClick={onBack} className="p-1">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-lg font-black uppercase tracking-tighter italic text-primary">AI Strategy Report</h2>
        <div className="ml-auto flex items-center gap-1 bg-primary/20 text-primary px-2 py-0.5 rounded text-[10px] font-black uppercase">
          <span className="size-1.5 bg-primary rounded-full animate-pulse"></span>
          机密研报
        </div>
      </header>

      <main className="p-6 space-y-8 pb-32">
        {/* News Context */}
        <section>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">情报来源</p>
          <h3 className="text-lg font-bold leading-tight line-clamp-2 opacity-80">{news.title}</h3>
        </section>

        {/* Primary Action Card */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-10 -right-10 size-40 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-widest">核心共识</p>
              <div className={`px-4 py-1.5 rounded-full text-sm font-black inline-block ${getActionColor(strategy.action)}`}>
                {strategy.action}
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-widest">置信度</p>
              <p className="text-3xl font-black text-primary">{strategy.confidence}%</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">风险等级</p>
              <p className={`font-black ${strategy.riskLevel === '高' ? 'text-up' : 'text-green-400'}`}>{strategy.riskLevel}风险</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
              <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">建议周期</p>
              <p className="font-black">{strategy.timeframe}</p>
            </div>
          </div>
        </div>

        {/* Trade Parameters */}
        <section className="space-y-4">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">交易矩阵参数</h4>
          <div className="space-y-3">
            {[
              { label: '入场区间', value: strategy.entryPrice, icon: 'login', color: 'text-blue-400' },
              { label: '目标止盈', value: strategy.takeProfit, icon: 'trending_up', color: 'text-up' },
              { label: '动态止损', value: strategy.stopLoss, icon: 'trending_down', color: 'text-down' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined ${item.color}`}>{item.icon}</span>
                  <span className="text-sm font-bold text-slate-300">{item.label}</span>
                </div>
                <span className="font-mono font-bold text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Logical Chain */}
        <section className="space-y-4">
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">逻辑推理链</h4>
          <div className="space-y-4">
            {strategy.reasoning.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="shrink-0 size-6 bg-primary/20 rounded-lg flex items-center justify-center text-primary text-[10px] font-black">
                  0{i + 1}
                </div>
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Targets */}
        <section>
          <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">重点监控标的</h4>
          <div className="flex flex-wrap gap-2">
            {strategy.targets.map((t, i) => (
              <span key={i} className="bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-lg">
                {t}
              </span>
            ))}
          </div>
        </section>

        <footer className="pt-10 text-center space-y-2 opacity-30 pb-10">
          <p className="text-[10px] font-black uppercase tracking-widest">End of Encrypted Report</p>
          <p className="text-[8px] font-medium leading-relaxed px-10">
            AI 策略仅供参考，不构成投资建议。市场有风险，入市需谨慎。所有分析基于大模型实时推演。
          </p>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent flex justify-center">
         <button 
           onClick={onBack} 
           className="w-[85%] max-w-[320px] bg-primary py-4 rounded-3xl font-black text-sm tracking-widest shadow-2xl shadow-primary/40 active:scale-95 transition-all text-white border border-white/10"
         >
           确认策略并返回
         </button>
      </div>
    </div>
  );
};

export default StrategyPage;
