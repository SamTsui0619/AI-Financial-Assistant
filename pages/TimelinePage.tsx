
import React, { useState, useMemo, useEffect } from 'react';
import { NewsItem } from '../types';
import { deepIntelligenceScan } from '../intelligenceService';

interface TimelinePageProps {
  news: NewsItem[];
  onUpdateNews: (newItems: NewsItem[]) => void;
  onGenerateReport: (newsList: NewsItem[]) => Promise<void>;
}

const TimelinePage: React.FC<TimelinePageProps> = ({ news, onUpdateNews, onGenerateReport }) => {
  const [selectedDayOffset, setSelectedDayOffset] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [foundCount, setFoundCount] = useState(0);

  const scanSteps = [
    "解析集群就绪，正在分配算力节点...",
    "DeepSeek 穿透逻辑层，挖掘潜在异动...",
    "Kimi 检索全球宏观背景数据...",
    "豆包 追踪主力资金实时动向...",
    "通义 & 文心 正在聚合舆情情绪...",
    "正在核验 15 条核心情报真实性与网址...",
    "多模型逻辑校验中，剔除非共识噪音..."
  ];

  useEffect(() => {
    let timer: any;
    if (isScanning) {
      timer = setInterval(() => {
        setScanStep(s => (s + 1) % scanSteps.length);
      }, 1500);
    }
    return () => clearInterval(timer);
  }, [isScanning]);

  const last7Days = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayStr = date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' });
      return {
        label: i === 0 ? '今日' : i === 1 ? '昨日' : dayStr,
        weekday: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()],
        offset: i,
        fullDate: date.toISOString().split('T')[0]
      };
    });
  }, []);

  const handleDeepScan = async () => {
    if (isScanning) return;
    setIsScanning(true);
    setFoundCount(0);
    try {
      const selectedDay = last7Days.find(d => d.offset === selectedDayOffset);
      const targetDate = selectedDay ? selectedDay.fullDate : undefined;
      
      const results = await deepIntelligenceScan(targetDate);
      if (results && results.length > 0) {
        for (let i = 0; i < results.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 450)); 
          setFoundCount(i + 1);
          const item = { ...results[i], isHistorical: selectedDayOffset > 0 };
          onUpdateNews([item]);
        }
      } else {
        alert("全量扫描完毕，暂未发现足以影响盘面的非共识情报。");
      }
    } catch (e: any) {
      alert(e.message || "全量扫描失败");
    } finally {
      setIsScanning(false);
    }
  };

  const handleCreateReport = async () => {
    const currentNews = currentDisplayNews;
    if (currentNews.length < 5) {
      alert("当前情报样本不足（建议至少 5 条），请先执行深度挖掘。");
      return;
    }
    setIsReporting(true);
    try {
      await onGenerateReport(currentNews);
    } catch (e: any) {
      alert(e.message);
    } finally {
      setIsReporting(false);
    }
  };

  const handleSourceClick = (e: React.MouseEvent, news: NewsItem) => {
    e.stopPropagation();
    if (news.sourceUrl) {
      window.open(news.sourceUrl, '_blank');
    }
  };

  const currentDisplayNews = useMemo(() => {
    if (selectedDayOffset === 0) {
      return news.filter(item => !item.isHistorical);
    }
    return news.filter(item => item.isHistorical);
  }, [news, selectedDayOffset]);

  const getTagStyle = (tagType: NewsItem['tagType']) => {
    switch (tagType) {
      case 'bullish': return 'bg-up/10 text-up border-up/20';
      case 'bearish': return 'bg-down/10 text-down border-down/20';
      case 'critical_bullish': return 'bg-premium text-white border-premium';
      case 'critical_bearish': return 'bg-black text-white border-black';
      default: return 'bg-slate-100 text-slate-500 border-slate-200';
    }
  };

  return (
    <div className="relative h-full flex flex-col bg-bg-light overflow-hidden">
      <header className="shrink-0 bg-white/95 backdrop-blur-md border-b border-slate-100 z-40">
        <div className="p-3 flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <div className="size-7 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-lg">history</span>
            </div>
            <h1 className="text-base font-black tracking-tighter italic">INTEL TIMELINE</h1>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleCreateReport}
              disabled={isReporting || isScanning}
              className={`flex items-center gap-1 bg-slate-900 text-white px-2.5 py-1.5 rounded-full text-[10px] font-black shadow-lg shadow-slate-900/20 active:scale-95 transition-all ${isReporting ? 'animate-pulse' : ''}`}
            >
              <span className="material-symbols-outlined text-[14px]">analytics</span>
              全量分析报
            </button>
            <button 
              onClick={handleDeepScan}
              disabled={isScanning || isReporting}
              className={`flex items-center gap-1 bg-primary text-white px-2.5 py-1.5 rounded-full text-[10px] font-black shadow-lg shadow-primary/20 active:scale-95 transition-all ${isScanning ? 'opacity-30' : ''}`}
            >
              <span className="material-symbols-outlined text-[14px]">bolt</span>
              扫描挖掘
            </button>
          </div>
        </div>
        <div className="flex gap-2 px-3 pb-3 overflow-x-auto hide-scrollbar">
          {last7Days.map((day) => (
            <button
              key={day.offset}
              onClick={() => setSelectedDayOffset(day.offset)}
              className={`flex flex-col items-center min-w-[48px] py-2 rounded-xl transition-all border ${
                selectedDayOffset === day.offset 
                ? 'bg-primary text-white border-primary shadow-sm scale-105' 
                : 'bg-white text-slate-400 border-slate-100'
              }`}
            >
              <span className="text-[8px] font-black opacity-60">{day.weekday}</span>
              <span className="text-[11px] font-black tracking-tight">{day.label}</span>
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-5 hide-scrollbar relative">
        <div className="mb-6 bg-slate-900 rounded-[2rem] p-5 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined !text-6xl text-white">event_note</span>
          </div>
          <div className="relative z-10">
            <h3 className="text-white text-sm font-black mb-1">
              {selectedDayOffset === 0 ? "实时情报流" : `${last7Days[selectedDayOffset].label} 历史挖掘`}
            </h3>
            <p className="text-slate-400 text-[11px] font-medium leading-relaxed">
              数据来源于 AI 集群并行挖掘。收集足够情报后，可点击“全量分析报”由 AI 执行跨维度研判。
            </p>
          </div>
        </div>

        <div className="relative pl-6 border-l border-slate-200/50 ml-2 space-y-10 pb-32">
          {currentDisplayNews.length > 0 ? (
            currentDisplayNews.map((news, i) => {
              const isSearchLink = news.sourceUrl?.includes('baidu') || news.sourceUrl?.includes('bing');
              return (
                <div key={news.id} className="relative animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className={`absolute -left-[33px] top-1 size-3.5 rounded-full border-2 border-white shadow-sm ${
                    news.tagType.includes('critical') ? 'bg-slate-900 ring-2 ring-slate-100' : 'bg-slate-300'
                  }`}></div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{news.displayTime}</span>
                      <span className={`px-1.5 py-0.5 rounded-lg border text-[8px] font-black uppercase tracking-tight ${getTagStyle(news.tagType)}`}>
                        {news.tag}
                      </span>
                    </div>
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-[0.98] transition-transform">
                      <h4 className="font-bold text-slate-900 text-[13px] leading-snug mb-2">{news.title}</h4>
                      {news.content && <p className="text-[11px] text-slate-500 font-medium leading-relaxed line-clamp-3">{news.content}</p>}
                      
                      <div className="mt-3 pt-3 border-t border-slate-50 flex justify-between items-center">
                        <div className="flex items-center gap-1.5">
                           <span className="size-1.5 rounded-full bg-primary/40 animate-pulse"></span>
                           <span className="text-[9px] font-black text-primary/70 uppercase">AI: {news.aiProvider || "未知"}</span>
                        </div>
                        <span 
                          onClick={(e) => handleSourceClick(e, news)}
                          className={`text-[8px] font-black px-2 py-1 rounded-full flex items-center gap-1 cursor-pointer uppercase italic transition-all ${
                            isSearchLink ? 'bg-primary/5 text-primary border border-primary/20' : 'bg-slate-50 text-slate-400 border border-slate-100'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[12px]">{isSearchLink ? 'fact_check' : 'link'}</span>
                          {news.source} • {isSearchLink ? '信源核验' : '跳转原文'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center py-20 opacity-20 text-center">
              <span className="material-symbols-outlined !text-6xl mb-2">find_in_page</span>
              <p className="text-xs font-black tracking-widest uppercase">No Records for this day</p>
              <button onClick={handleDeepScan} className="mt-4 text-[10px] font-black underline text-primary">点击执行深度全量扫描</button>
            </div>
          )}
        </div>
      </main>

      {/* 扫描覆盖层 */}
      {isScanning && (
        <div className="absolute inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
          <div className="relative mb-8">
            <div className="size-44 rounded-full border border-primary/10 flex items-center justify-center animate-[spin_8s_linear_infinite]">
              <div className="absolute top-0 size-4 bg-primary rounded-full shadow-[0_0_15px_#135bec]"></div>
              <div className="absolute bottom-0 size-4 bg-premium rounded-full"></div>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="material-symbols-outlined !text-6xl text-primary animate-pulse">hub</span>
              <div className="text-[10px] font-black text-primary mt-3 tracking-[0.5em] uppercase">Deep Scan</div>
            </div>
          </div>
          <div className="space-y-4 w-full max-w-[300px]">
            <h3 className="text-white text-base font-black tracking-widest uppercase italic leading-tight">全集群分布式情报穿透</h3>
            <p className="text-primary text-[10px] font-bold h-12 flex items-center justify-center italic leading-relaxed px-4">{scanSteps[scanStep]}</p>
            
            <div className="pt-8">
              <div className="flex justify-between text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">
                <span>Verification Queue</span>
                <span className="text-primary animate-pulse">{foundCount} Valid Sources</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                <div 
                  className="h-full bg-primary transition-all duration-700 shadow-[0_0_15px_#135bec]" 
                  style={{ width: `${Math.min((foundCount / 15) * 100, 100)}%` }}
                ></div>
              </div>
              <p className="text-[9px] text-slate-400 font-bold mt-3 uppercase tracking-tighter opacity-60">执行 10+ 高价值情报的逻辑闭环校验...</p>
            </div>
          </div>
        </div>
      )}

      {/* 报告生成覆盖层 */}
      {isReporting && (
        <div className="absolute inset-0 z-[110] bg-slate-900/95 backdrop-blur-3xl flex flex-col items-center justify-center p-10 text-center animate-in zoom-in duration-500">
           <div className="size-24 mb-6 relative">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-symbols-outlined !text-4xl text-primary animate-pulse">analytics</span>
              </div>
           </div>
           <h2 className="text-white text-lg font-black tracking-widest uppercase mb-2 italic">宏观决策引擎启动</h2>
           <p className="text-slate-400 text-xs font-bold leading-relaxed max-w-[240px]">
              正在综合深度扫描挖掘的所有情报点位，执行跨资产逻辑推演并生成最终决策方案...
           </p>
        </div>
      )}

      {!isScanning && !isReporting && (
        <button 
          onClick={handleDeepScan}
          className="absolute bottom-28 right-6 size-14 bg-slate-900 rounded-full shadow-2xl flex items-center justify-center text-white z-40 active:scale-90 transition-all border border-white/10"
        >
          <div className="absolute inset-0 rounded-full border border-primary animate-ping opacity-30"></div>
          <span className="material-symbols-outlined !text-3xl">radar</span>
        </button>
      )}
    </div>
  );
};

export default TimelinePage;
