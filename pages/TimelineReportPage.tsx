
import React from 'react';
import { GlobalReportData } from '../types';

interface TimelineReportPageProps {
  report: GlobalReportData | null;
  onBack: () => void;
}

const TimelineReportPage: React.FC<TimelineReportPageProps> = ({ report, onBack }) => {
  if (!report) return null;

  const getOutlookStyle = (outlook: string) => {
    switch (outlook) {
      case '看多': return 'text-up bg-up/10 border-up/20';
      case '看空': return 'text-down bg-down/10 border-down/20';
      case '谨慎': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 animate-in fade-in slide-in-from-bottom-10 duration-500 pb-32 overflow-y-auto hide-scrollbar">
      <header className="p-4 flex items-center justify-between border-b border-white/10 sticky top-0 bg-slate-950/90 backdrop-blur-xl z-50">
        <button onClick={onBack} className="p-2 bg-white/5 rounded-xl">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-base font-black tracking-widest uppercase italic text-primary">Macro Decision Report</h2>
        <div className="p-2 opacity-0"><span className="material-symbols-outlined">share</span></div>
      </header>

      <main className="p-6 space-y-10">
        {/* Market Sentiment Overview */}
        <section className="relative bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-8 overflow-hidden">
           <div className="absolute -top-12 -right-12 size-48 bg-primary/20 rounded-full blur-[80px]"></div>
           <div className="relative z-10 flex flex-col items-center text-center">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4">综合研判展望</p>
              <div className={`text-4xl font-black px-8 py-3 rounded-full mb-4 border ${getOutlookStyle(report.outlook)}`}>
                 {report.outlook}
              </div>
              <div className="flex items-center gap-2 mb-8">
                 <span className="text-slate-400 text-xs font-bold">全量模型置信分:</span>
                 <span className="text-primary text-xl font-black">{report.sentimentScore}</span>
              </div>
              <p className="text-sm text-slate-300 font-medium leading-relaxed italic">
                 "{report.executiveSummary}"
              </p>
           </div>
        </section>

        {/* Macro Themes */}
        <section className="space-y-4">
           <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2 px-2">
              <span className="size-1.5 bg-primary rounded-full animate-pulse"></span>
              核心逻辑主线
           </h4>
           <div className="grid grid-cols-2 gap-3">
              {report.macroThemes.map((theme, i) => (
                <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-3xl text-center">
                   <p className="text-xs font-black text-white leading-tight">{theme}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Narrative Deep Dive */}
        <section className="space-y-6">
           <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-2">深度叙事拆解</h4>
           {report.keyNarratives.map((narrative, i) => (
             <div key={i} className="group bg-white/5 border border-white/5 rounded-3xl p-6 transition-all hover:bg-white/[0.08]">
                <div className="flex items-center gap-3 mb-3">
                   <div className="size-8 bg-primary/20 rounded-xl flex items-center justify-center text-primary text-sm font-black italic">
                      {i + 1}
                   </div>
                   <h5 className="text-sm font-black text-white">{narrative.title}</h5>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-medium pl-11">
                   {narrative.detail}
                </p>
             </div>
           ))}
        </section>

        {/* Asset Allocation */}
        <section className="space-y-4">
           <h4 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] px-2">资产配置建议</h4>
           <div className="space-y-3">
              {report.assetAllocation.map((item, i) => (
                <div key={i} className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-5 rounded-3xl">
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-black text-white">{item.asset}</span>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{item.reason}</span>
                   </div>
                   <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                      item.action === '增持' ? 'text-up border border-up/30 bg-up/10' : 
                      item.action === '减持' ? 'text-down border border-down/30 bg-down/10' :
                      'text-primary border border-primary/30 bg-primary/10'
                   }`}>
                      {item.action}
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* Risk Management */}
        <section className="bg-amber-500/5 border border-amber-500/10 rounded-3xl p-6">
           <div className="flex items-center gap-2 mb-3 text-amber-500">
              <span className="material-symbols-outlined text-lg">warning</span>
              <h4 className="text-xs font-black uppercase tracking-[0.2em]">风险敞口警示</h4>
           </div>
           <p className="text-xs text-slate-400 font-medium leading-relaxed">
              {report.riskAssessment}
           </p>
        </section>

        <footer className="text-center pt-10 pb-10 opacity-20 space-y-2">
           <p className="text-[9px] font-black uppercase tracking-[0.4em]">Finalized AI Macro Node</p>
           <p className="text-[7px] px-12 leading-relaxed font-bold uppercase">
              THIS REPORT IS GENERATED BY COLLABORATIVE AI CLUSTER. NOT FINANCIAL ADVICE. EXECUTE WITH CAUTION.
           </p>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent flex justify-center">
         <button 
           onClick={onBack} 
           className="w-full max-w-[320px] bg-slate-900 border border-white/10 py-4 rounded-3xl font-black text-sm tracking-widest shadow-2xl active:scale-95 transition-all text-white"
         >
           完成阅读并返回
         </button>
      </div>
    </div>
  );
};

export default TimelineReportPage;
