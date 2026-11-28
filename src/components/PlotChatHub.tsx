import React, { useState, useRef, useEffect } from 'react';
import { Plot, GrandScheme, ChatMessage, SystemConfig, Feedback } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Send, BrainCircuit, MessageSquareCode, Sparkles, Terminal, ListChecks } from 'lucide-react';
import { sendMessage } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface PlotChatHubProps {
  scheme: GrandScheme;
  plot: Plot;
  systemConfig: SystemConfig;
  onUpdateChatHistory: (messages: ChatMessage[], plotId?: string) => void;
}

export default function PlotChatHub({ scheme, plot, systemConfig, onUpdateChatHistory }: PlotChatHubProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'logs'>('chat');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const currentChatHistory = plot.chatHistory || [];
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && activeTab === 'chat') {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentChatHistory, isLoading, activeTab]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...currentChatHistory, userMsg];
    onUpdateChatHistory(newHistory, plot.id);
    setInput('');
    setIsLoading(true);

    const aiResponse = await sendMessage(input, currentChatHistory, {
      scheme,
      activePlot: plot,
      systemConfig
    });

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      content: aiResponse || "...",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onUpdateChatHistory([...newHistory, aiMsg], plot.id);
    setIsLoading(false);
  };

  return (
    <section className="flex flex-col gap-3 h-[500px]">
      <header className="flex items-center justify-between border-b border-outline-variant/30 pb-1 shrink-0">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-3 h-3 text-primary-fixed" />
          <h2 className="font-display text-[9px] font-bold text-primary-fixed uppercase tracking-[0.2em]">
            Tactical Hub: {plot.title}
          </h2>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('chat')}
            className={`text-[8px] font-black uppercase tracking-widest transition-colors ${activeTab === 'chat' ? 'text-primary-fixed' : 'text-on-surface-variant/40 hover:text-on-surface-variant'}`}
          >
            Neural_Link
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`text-[8px] font-black uppercase tracking-widest transition-colors ${activeTab === 'logs' ? 'text-primary-fixed' : 'text-on-surface-variant/40 hover:text-on-surface-variant'}`}
          >
            Strategic_Logs
          </button>
        </div>
      </header>

      <div className="glass-panel flex-1 flex flex-col overflow-hidden relative border-primary-fixed/10">
        <AnimatePresence mode="wait">
          {activeTab === 'chat' ? (
            <motion.div 
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-primary-fixed/5 scrollbar-track-transparent"
              >
                {currentChatHistory.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full opacity-20 text-center gap-2">
                    <Sparkles className="w-8 h-8" />
                    <p className="font-mono text-[8px] uppercase tracking-widest">Awaiting tactical command...</p>
                  </div>
                ) : (
                  currentChatHistory.map((msg) => (
                    <div key={msg.id} className={`flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <span className="text-[7px] font-mono uppercase tracking-widest opacity-30 px-1">
                        {msg.role === 'model' ? 'STRATEGIST' : 'ORIGIN'}
                      </span>
                      <div className={`px-3 py-2 rounded-lg text-xs leading-relaxed max-w-[90%] ${
                        msg.role === 'user' 
                          ? 'bg-primary-fixed/5 text-primary-fixed border border-primary-fixed/20' 
                          : 'bg-surface-container-highest/30 border border-outline-variant/20 text-on-surface/80'
                      }`}>
                        <div className="markdown-body prose prose-invert prose-xs max-w-none">
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                              ul: ({ children }) => <ul className="list-disc ml-3 mb-2 space-y-0.5 tracking-normal lowercase">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal ml-3 mb-2 space-y-0.5 tracking-normal lowercase">{children}</ol>,
                              code: ({ children }) => <code className="bg-black/40 px-1 py-0.5 rounded font-mono text-[10px] border border-white/5">{children}</code>,
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  ))
                )}
                {isLoading && (
                  <div className="flex gap-1 items-center px-1">
                    <div className="w-1 h-1 bg-primary-fixed rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1 h-1 bg-primary-fixed rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1 h-1 bg-primary-fixed rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                )}
              </div>

              <div className="p-3 border-t border-outline-variant/20 bg-black/20">
                <div className="relative flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Inquire plot destiny..."
                    className="flex-1 bg-surface-dim border border-outline-variant/30 focus:border-primary-fixed/40 outline-none px-3 py-2 rounded-lg text-[11px] transition-all font-display"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="px-3 bg-primary-fixed text-surface rounded-lg disabled:opacity-30 transition-all hover:shadow-[0_0_10px_rgba(0,220,229,0.3)]"
                  >
                    <Send className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="logs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-thin scrollbar-thumb-primary-fixed/5 scrollbar-track-transparent"
            >
              {plot.feedback.length > 0 ? (
                plot.feedback.map((item) => (
                  <div key={item.id} className="p-3 bg-surface-container/30 border border-outline-variant/10 rounded-lg group hover:border-primary-fixed/20 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[7px] font-black px-1.5 py-0.5 bg-primary-fixed/10 text-primary-fixed border border-primary-fixed/20 uppercase tracking-widest">
                        {item.type}
                      </span>
                      <span className="text-[7px] font-mono text-on-surface-variant/40">{item.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-on-surface/70 leading-relaxed italic border-l border-primary-fixed/20 pl-3">
                      "{item.content}"
                    </p>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-full opacity-20 text-center gap-2">
                  <Terminal className="w-8 h-8" />
                  <p className="font-mono text-[8px] uppercase tracking-widest">No strategic drift logged...</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
