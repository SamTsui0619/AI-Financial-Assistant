
import React, { useState, useRef, useEffect } from 'react';
import { MODEL_CONFIGS } from '../constants';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const AIActionPage: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState(MODEL_CONFIGS[0]);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '你好！我是你的 AI 金融助手。我已经准备好为您分析大盘走势、诊断个股或解读宏观政策。请问今天有什么可以帮您的？',
      timestamp: '14:30'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI Response
    setTimeout(() => {
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `针对您提到的“${userMsg.content}”，基于 ${selectedModel.name} 的实时分析：目前市场处于宽幅震荡阶段，建议关注核心资产的支撑位。从量价关系来看，多头动能正在积蓄...`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-bg-light animate-in fade-in duration-300">
      {/* Header with Model Selector */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 sticky top-0 z-50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-1.5 rounded-lg">
              <span className="material-symbols-outlined text-primary text-xl">bolt</span>
            </div>
            <h1 className="text-lg font-black tracking-tight">AI 投研助手</h1>
          </div>
          <div className="bg-green-50 px-2 py-1 rounded-full flex items-center gap-1 border border-green-100">
            <span className="size-1.5 rounded-full bg-green-500"></span>
            <span className="text-[10px] font-black text-green-700 uppercase">Secure API</span>
          </div>
        </div>
        
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {MODEL_CONFIGS.map((model) => (
            <button
              key={model.id}
              onClick={() => setSelectedModel(model)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all whitespace-nowrap ${
                selectedModel.id === model.id
                  ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-white border-slate-100 text-slate-500'
              }`}
            >
              <img src={model.logo} className="size-4 rounded-full" alt="" />
              {model.name}
            </button>
          ))}
        </div>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 pb-40"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
          >
            <div className={`max-w-[85%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
              }`}>
                {msg.content}
              </div>
              <span className="text-[10px] text-slate-400 font-bold mt-1 px-1">{msg.timestamp}</span>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
              <span className="size-1.5 bg-slate-300 rounded-full animate-bounce"></span>
              <span className="size-1.5 bg-slate-300 rounded-full animate-bounce delay-75"></span>
              <span className="size-1.5 bg-slate-300 rounded-full animate-bounce delay-150"></span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="fixed bottom-24 left-0 right-0 max-w-[430px] mx-auto px-4 pointer-events-none">
        <div className="pointer-events-auto bg-white rounded-3xl shadow-2xl border border-slate-200 p-2 flex flex-col gap-2">
          {/* Presets */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar p-1">
            {['分析大盘', '个股诊股', '宏观研报', '异动解释'].map(p => (
              <button 
                key={p} 
                onClick={() => setInputValue(prev => prev + p)}
                className="bg-slate-50 text-slate-500 text-[10px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap border border-slate-100 active:bg-slate-200"
              >
                {p}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-primary">
              <span className="material-symbols-outlined">add_circle</span>
            </button>
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={`问问 ${selectedModel.name}...`}
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-3 px-1"
            />
            <button 
              onClick={handleSendMessage}
              disabled={!inputValue.trim()}
              className={`size-10 rounded-full flex items-center justify-center transition-all ${
                inputValue.trim() ? 'bg-primary text-white' : 'bg-slate-100 text-slate-300'
              }`}
            >
              <span className="material-symbols-outlined">arrow_upward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIActionPage;
