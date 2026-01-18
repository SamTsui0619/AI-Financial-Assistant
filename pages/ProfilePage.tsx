
import React from 'react';

interface ProfilePageProps {
  onSettingsClick: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onSettingsClick }) => {
  return (
    <div className="min-h-screen bg-bg-light pb-24 animate-in fade-in duration-300">
      <header className="p-4 flex justify-between items-center bg-white border-b border-slate-100 sticky top-0 z-50">
        <span className="material-symbols-outlined text-slate-600">settings</span>
        <h2 className="text-lg font-bold tracking-tight">个人中心</h2>
        <span className="material-symbols-outlined text-slate-600">help</span>
      </header>

      <div className="p-6 bg-white border-b border-slate-100 mb-6">
        <div className="flex items-center gap-5">
          <div className="size-20 rounded-full bg-slate-100 border-2 border-primary/20 overflow-hidden">
            <img src="https://picsum.photos/seed/user/200/200" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-black">投资智多星</h3>
              <span className="bg-primary/10 text-primary text-[10px] font-black px-1.5 py-0.5 rounded border border-primary/20">PRO</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">钻石会员 | 全球数据已解锁</p>
            <p className="text-slate-400 text-[10px] font-bold mt-1">UID: 88293410</p>
          </div>
        </div>
      </div>

      <div className="px-4 mb-8">
        <div className="bg-primary/10 border border-primary/20 rounded-3xl p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-black text-primary mb-1">当前计划: 终身全球权益</p>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">下次扣款: 2024-12-15</p>
          </div>
          <button className="bg-primary text-white text-xs font-black px-4 py-2 rounded-xl shadow-lg shadow-primary/20">
            管理订阅
          </button>
        </div>
      </div>

      <div className="px-4 space-y-4">
        <div onClick={onSettingsClick} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-all">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined">neurology</span>
            </div>
            <div>
              <p className="text-sm font-bold">AI 模型引擎管理</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">已连接 3 个大模型</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-300">chevron_right</span>
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-all">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <div>
              <p className="text-sm font-bold">我的持仓分析</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">24 只标的实时扫描</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-300">chevron_right</span>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
