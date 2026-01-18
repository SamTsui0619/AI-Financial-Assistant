
import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  setView: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const tabs = [
    { view: View.HOME, icon: 'home', label: '首页' },
    { view: View.MARKET, icon: 'monitoring', label: '行情' },
    { view: View.AI_ACTION, icon: 'psychology', label: 'AI 引擎', special: true },
    { view: View.TIMELINE, icon: 'timeline', label: '深度' },
    { view: View.PROFILE, icon: 'person', label: '我的' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-6 py-2 flex justify-between items-center z-[100] max-w-[430px] mx-auto pb-safe">
      {tabs.map((tab) => (
        <button 
          key={tab.view}
          onClick={() => setView(tab.view)}
          className={`flex flex-col items-center gap-1 transition-all ${
            tab.special ? 'relative -top-6' : ''
          } ${currentView === tab.view ? 'text-primary' : 'text-slate-400'}`}
        >
          {tab.special ? (
            <div className={`bg-primary shadow-2xl shadow-primary/40 rounded-full p-4 flex items-center justify-center text-white active:scale-90 transition-transform`}>
              <span className="material-symbols-outlined text-3xl font-fill">bolt</span>
            </div>
          ) : (
            <>
              <span className={`material-symbols-outlined text-2xl ${currentView === tab.view ? 'font-fill' : ''}`}>
                {tab.icon}
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
            </>
          )}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
