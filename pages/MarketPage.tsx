
import React, { useEffect, useState } from 'react';
import { MarketIntelligence } from '../types';

interface MarketPageProps {
  data: MarketIntelligence | null;
  isRefreshing: boolean;
  onRefresh: () => void;
  error?: string | null;
}

const MarketPage: React.FC<MarketPageProps> = ({ data, isRefreshing, onRefresh, error }) => {
  const [countdown, setCountdown] = useState(300); // 5分钟倒计时

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          onRefresh();
          return 300;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onRefresh]);

  // 当外部刷新完成时，重置倒计时
  useEffect(() => {
    if (!isRefreshing && data) {
      setCountdown(300);
    }
  }, [isRefreshing, data]);

  const renderIndexCard = (idx: any, i: number) => (
    <div key={i} className="min-w-[140px] bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-1 transition-all active:scale-95">
      <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{idx.name}</p>
      <p className="text-lg font-black tracking-tighter text-slate-900">{idx.value}</p>
      <div className={`flex items-center gap-1 text-xs font-bold ${idx.isUp ? 'text-up' : 'text-down'}`}>
        <span className="material-symbols-outlined text-sm">{idx.isUp ? 'trending_up' : 'trending_down'}</span>
        {idx.change}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-light pb-32 animate-in fade-in duration-300">
      <header className="sticky top-0 z-50 bg-bg-light/80 backdrop-blur-md p-4 border-b border-slate-200 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-black tracking-tight">全球全资产行情</h1>
          <p className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-[12px] animate-pulse text-primary">schedule</span>
            {Math.floor(countdown / 60)}分{countdown % 60}秒后自动更新
          </p>
        </div>
        <button 
          onClick={onRefresh}
          disabled={isRefreshing}
          className={`p-2.5 rounded-2xl bg-white shadow-sm border border-slate-200 transition-all active:scale-90 ${isRefreshing ? 'animate-spin text-primary' : 'text-slate-700'}`}
        >
          <span className="material-symbols-outlined">refresh</span>
        </button>
      </header>

      {error && (
        <div className="mx-4 mt-4 bg-red-50 p-4 rounded-3xl border border-red-100 flex items-center gap-3 text-red-600">
          <span className="material-symbols-outlined">error</span>
          <p className="text-xs font-bold">{error}</p>
        </div>
      )}

      {/* 全球主要指数 */}
      <section className="mt-6">
        <div className="px-5 flex items-center justify-between mb-3">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">全球核心指数</h2>
          <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded">GLOBAL</span>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar gap-3 px-5 pb-2">
          {data?.globalIndices ? (
            data.globalIndices.map((idx, i) => renderIndexCard(idx, i))
          ) : (
            [1, 2, 3].map(i => <div key={i} className="min-w-[140px] h-24 bg-slate-200 rounded-3xl animate-pulse"></div>)
          )}
        </div>
      </section>

      {/* 国内市场快讯 */}
      <section className="mt-8">
        <div className="px-5 flex items-center justify-between mb-3">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">国内市场概览</h2>
          <span className="bg-up/10 text-up text-[10px] font-black px-2 py-0.5 rounded">CHINA</span>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar gap-3 px-5 pb-2">
          {data?.indices ? (
            data.indices.map((idx, i) => renderIndexCard(idx, i))
          ) : (
            [1, 2, 3].map(i => <div key={i} className="min-w-[140px] h-24 bg-slate-200 rounded-3xl animate-pulse"></div>)
          )}
        </div>
      </section>

      {/* 大宗商品及加密货币 */}
      <section className="mt-8">
        <div className="px-5 flex items-center justify-between mb-3">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">避险及另类资产</h2>
          <span className="bg-amber-100 text-amber-700 text-[10px] font-black px-2 py-0.5 rounded">ALT</span>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar gap-3 px-5 pb-2">
          {data?.commodities ? (
            data.commodities.map((idx, i) => renderIndexCard(idx, i))
          ) : (
            [1, 2].map(i => <div key={i} className="min-w-[140px] h-24 bg-slate-200 rounded-3xl animate-pulse"></div>)
          )}
        </div>
      </section>

      <section className="px-4 mt-8">
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-lg font-black tracking-tight">AI 潜力异动榜</h2>
          <div className="flex items-center gap-1 text-primary text-[10px] font-black bg-primary/10 px-2 py-1 rounded-full uppercase">
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            实时全扫描
          </div>
        </div>

        <div className="space-y-4">
          {[
            { name: '英伟达 (NVDA)', code: 'NASDAQ', price: '128.50', change: '+2.45%', score: 92, desc: '数据中心需求持续旺盛，AI 算力龙头地位不可撼动。' },
            { name: '宁德时代', code: '300750', price: '185.30', change: '+1.20%', score: 85, desc: '麒麟电池大规模装车，市场份额进一步提升，模型看多。' },
            { name: '特斯拉 (TSLA)', code: 'NASDAQ', price: '240.15', change: '-1.15%', score: 68, desc: 'FSD V12 评价分化，当前处于震荡筑底阶段。' },
          ].map((stock, i) => (
            <div key={i} className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black text-slate-900">{stock.name}</span>
                    <span className="text-[10px] text-slate-400 font-bold border border-slate-200 px-1.5 py-0.5 rounded-lg uppercase">{stock.code}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={`text-xl font-black ${stock.change.startsWith('+') ? 'text-up' : 'text-down'}`}>{stock.price}</span>
                    <div className={`flex items-center text-sm font-bold ${stock.change.startsWith('+') ? 'text-up' : 'text-down'}`}>
                      <span className="material-symbols-outlined text-sm">{stock.change.startsWith('+') ? 'arrow_drop_up' : 'arrow_drop_down'}</span>
                      {stock.change}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="size-14 rounded-full border-[6px] border-primary/5 flex items-center justify-center relative">
                    <svg className="absolute inset-0 size-14 -rotate-90">
                      <circle cx="28" cy="28" r="22" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-primary" strokeDasharray={138} strokeDashoffset={138 - (138 * stock.score) / 100} />
                    </svg>
                    <span className="text-sm font-black text-primary">{stock.score}</span>
                  </div>
                  <p className="text-[9px] font-black text-primary mt-1 uppercase tracking-tighter">AI 潜力值</p>
                </div>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-2xl border border-slate-100">
                <p className="text-[11px] leading-relaxed text-slate-500 font-medium">
                  <span className="font-black text-primary uppercase mr-1">AI 解析:</span>
                  {stock.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-10 px-10 text-center opacity-30 pb-10">
        <p className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.3em]">Market Intelligence Data Node 0x721</p>
      </footer>
    </div>
  );
};

export default MarketPage;
