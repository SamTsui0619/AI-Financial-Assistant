
import React, { useState, useEffect } from 'react';
import { MODEL_CONFIGS } from '../constants';
import { testModelConnection } from '../intelligenceService';

interface SettingsPageProps {
  onBack: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ onBack }) => {
  const [configs, setConfigs] = useState(MODEL_CONFIGS);
  const [checking, setChecking] = useState<string | null>(null);

  const toggleConnection = async (id: string) => {
    setChecking(id);
    const model = configs.find(c => c.id === id);
    if (!model) return;

    // 如果当前是断开状态，点击后尝试进行真实连接测试
    const isLive = await testModelConnection(model);
    
    setConfigs(prev => prev.map(c => c.id === id ? { ...c, connected: isLive } : c));
    setChecking(null);

    if (!isLive) {
      alert(`${model.name} 连接失败，请检查 API Key 或余额。`);
    }
  };

  return (
    <div className="bg-bg-light min-h-screen animate-in slide-in-from-left duration-300 pb-20 overflow-y-auto hide-scrollbar">
      <header className="sticky top-0 z-50 bg-bg-light/95 backdrop-blur-xl p-4 flex justify-between items-center border-b border-slate-200">
        <button className="p-2 text-primary active-scale" onClick={onBack}>
          <span className="material-symbols-outlined text-2xl font-black">chevron_left</span>
        </button>
        <h2 className="text-base font-black tracking-tight italic">AI ENGINE HUB</h2>
        <div className="p-2 opacity-0">
          <span className="material-symbols-outlined text-2xl">help</span>
        </div>
      </header>

      <div className="px-5 py-6">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 shadow-xl border border-white/5">
          <div className="absolute -bottom-10 -right-10 size-40 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">System Status</p>
              <h3 className="text-white text-xl font-black mt-1">多引擎智能核心</h3>
              <div className="mt-4 flex items-center gap-2 bg-primary/20 w-fit px-3 py-1.5 rounded-full border border-primary/30">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-primary text-[10px] font-black uppercase">
                  {configs.filter(c => c.connected).length} Engines Active
                </span>
              </div>
            </div>
            <div className="text-white/10">
              <span className="material-symbols-outlined !text-7xl">neurology</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-3 flex items-center justify-between">
        <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Connected Models</h3>
        <span className="material-symbols-outlined text-slate-300 text-sm">info</span>
      </div>

      <div className="space-y-3 px-5 mb-8">
        {configs.map((config) => (
          <div key={config.id} className="flex items-center gap-4 bg-white px-4 py-4 rounded-3xl shadow-sm border border-slate-100 transition-all active:scale-[0.99]">
            <div className="relative shrink-0">
              <img src={config.logo} alt={config.name} className="size-12 rounded-2xl bg-slate-100 object-cover border border-slate-100" />
              {/* 视觉连接状态指示灯 */}
              <div className={`absolute -top-1 -right-1 size-3.5 rounded-full border-2 border-white shadow-sm transition-colors duration-500 ${config.connected ? 'bg-green-500' : 'bg-slate-300'}`}></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-slate-900 text-sm font-black truncate">{config.name}</p>
                {config.connected && (
                  <span className="text-[8px] font-black text-green-600 bg-green-50 px-1 py-0.5 rounded border border-green-100 uppercase">Live</span>
                )}
              </div>
              <p className="text-slate-400 text-[9px] mt-1 font-bold uppercase tracking-tight truncate">{config.description}</p>
            </div>
            <div className="shrink-0">
              <button 
                onClick={() => toggleConnection(config.id)}
                disabled={checking === config.id}
                className={`flex items-center justify-center rounded-full px-3 py-1.5 text-[10px] font-black transition-all ${
                  config.connected 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'bg-slate-100 text-slate-400 border border-slate-200'
                } ${checking === config.id ? 'opacity-50 animate-pulse' : ''}`}
              >
                {checking === config.id ? '检测中...' : (config.connected ? '已关联' : '测试连接')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 pb-3">
        <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Safety & Security</h3>
      </div>

      <div className="mx-5 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
          <div className="flex gap-4 items-center">
            <div className="flex items-center justify-center size-9 rounded-xl bg-orange-50 text-orange-500">
              <span className="material-symbols-outlined text-xl">shield</span>
            </div>
            <div>
              <p className="text-slate-900 text-xs font-bold">API 数据加密存储</p>
              <p className="text-[9px] text-slate-400 font-bold mt-1 uppercase">AES-256 BANK GRADE</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-200">verified_user</span>
        </div>
      </div>
      
      <div className="px-5 text-center opacity-30">
        <p className="text-[8px] font-black uppercase tracking-[0.3em]">AI Engine v2.4.1 Final</p>
      </div>
    </div>
  );
};

export default SettingsPage;
