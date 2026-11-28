import React, { useState, useRef, useEffect } from 'react';
import { Plot, GrandScheme, ChatMessage, SystemConfig } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, BrainCircuit, Sparkles, Settings2, Terminal, Cpu } from 'lucide-react';
import { sendMessage } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface ChatViewProps {
  scheme: GrandScheme;
  activePlot?: Plot;
  systemConfig: SystemConfig;
  onUpdateSystemConfig: (config: SystemConfig) => void;
  onUpdateChatHistory: (messages: ChatMessage[], plotId?: string) => void;
}

export default function ChatView({ scheme, activePlot, systemConfig, onUpdateSystemConfig, onUpdateChatHistory }: ChatViewProps) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const currentChatHistory = activePlot?.chatHistory || scheme.globalChatHistory || [];
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentChatHistory, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...currentChatHistory, userMsg];
    onUpdateChatHistory(newHistory, activePlot?.id);
    setInput('');
    setIsLoading(true);

    const aiResponse = await sendMessage(input, currentChatHistory, {
      scheme,
      activePlot,
      systemConfig
    });

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      content: aiResponse || "...",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onUpdateChatHistory([...newHistory, aiMsg], activePlot?.id);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] max-w-5xl mx-auto w-full glass-panel overflow-hidden border-primary-fixed/20 shadow-2xl relative">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#00dce5_1px,transparent_1px)] [background-size:20px_20px]" />
      
      <header className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface/80 backdrop-blur-xl relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute -inset-1 bg-primary-fixed/20 blur-sm rounded-lg animate-pulse" />
            <div className="relative p-2 bg-black border border-primary-fixed/30 text-primary-fixed rounded-lg">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-primary-fixed uppercase tracking-[0.2em]">Neural Intelligence Core</h2>
              <span className="px-1.5 py-0.5 bg-primary-fixed/10 border border-primary-fixed/20 rounded text-[7px] font-black text-primary-fixed">V4.2.1</span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="w-1 h-1 rounded-full bg-primary-fixed animate-pulse" />
              <p className="text-[10px] font-mono text-on-surface-variant/60 uppercase tracking-widest">
                Scope: {activePlot ? `Tactic_${activePlot.title.toUpperCase()}` : 'GRAND_STRATEGY'}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all border text-[10px] font-bold uppercase tracking-widest ${showSettings ? 'bg-primary-fixed text-surface border-primary-fixed shadow-[0_0_15px_rgba(0,220,229,0.3)]' : 'border-outline-variant/30 text-on-surface-variant hover:bg-surface-container'}`}
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Personality_Hooks</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex relative">
        <div className="flex-1 flex flex-col min-w-0 bg-black/20">
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-8 flex flex-col gap-8 scrollbar-thin scrollbar-thumb-primary-fixed/10 scrollbar-track-transparent"
          >
            <AnimatePresence initial={false}>
              {currentChatHistory.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center gap-6"
                >
                  <div className="p-6 rounded-full bg-primary-fixed/5 border border-primary-fixed/10 relative">
                    <Sparkles className="w-12 h-12 text-primary-fixed opacity-30" />
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute inset-0 bg-primary-fixed/20 blur-2xl rounded-full" 
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-primary-fixed/40 uppercase tracking-[0.5em]">Awaiting Instruction</p>
                    <p className="text-[10px] text-on-surface-variant/30 uppercase tracking-widest leading-relaxed max-w-xs mx-auto">
                      All communications are encrypted and synchronized with primary directive cores.
                    </p>
                  </div>
                </motion.div>
              ) : (
                currentChatHistory.map((msg, i) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`flex items-center gap-2.5 px-2 opacity-50 text-[9px] font-black uppercase tracking-[0.2em]`}>
                        {msg.role === 'model' ? (
                          <>
                            <div className="w-1.5 h-1.5 bg-primary-fixed blur-[1px]" />
                            <span className="text-primary-fixed">Intelligence_Output</span>
                          </>
                        ) : (
                          <>
                            <span>Command_Origin</span>
                            <div className="w-1.5 h-1.5 bg-on-surface-variant/40" />
                          </>
                        )}
                      </div>
                      
                      <div className={`group relative p-4 rounded-xl text-sm leading-relaxed transition-all duration-300 ${
                        msg.role === 'user' 
                          ? 'bg-primary-fixed/5 text-primary-fixed border border-primary-fixed/20 rounded-tr-none shadow-[inset_0_0_20px_rgba(0,220,229,0.02)]' 
                          : 'bg-surface-container/50 border border-outline-variant/30 text-on-surface/90 rounded-tl-none pr-6 backdrop-blur-sm'
                      }`}>
                        <div className="markdown-body prose prose-invert prose-sm max-w-none">
                          <ReactMarkdown
                            components={{
                              p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                              ul: ({ children }) => <ul className="list-disc ml-4 mb-3 space-y-1 tracking-normal lowercase">{children}</ul>,
                              ol: ({ children }) => <ol className="list-decimal ml-4 mb-3 space-y-1 tracking-normal lowercase">{children}</ol>,
                              code: ({ children }) => <code className="bg-black/40 px-1.5 py-0.5 rounded font-mono text-xs border border-white/5">{children}</code>,
                              h1: ({ children }) => <h1 className="text-base font-bold mb-2 text-primary-fixed uppercase tracking-wider">{children}</h1>,
                              h2: ({ children }) => <h2 className="text-sm font-bold mb-2 text-primary-fixed/80 uppercase">{children}</h2>,
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>
                        </div>
                        
                        {msg.role === 'model' && (
                          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Terminal className="w-3 h-3 text-primary-fixed/20" />
                          </div>
                        )}
                      </div>
                      <span className="text-[8px] opacity-20 mt-1 font-mono tracking-widest px-2">{msg.timestamp} // NODE_SECURE</span>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start items-center gap-3 text-primary-fixed/40 px-2"
              >
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-primary-fixed rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-primary-fixed rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-primary-fixed rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] font-bold">Synthesizing Tactical Data...</span>
              </motion.div>
            )}
          </div>

          <div className="p-6 border-t border-outline-variant/20 bg-black/40 backdrop-blur-xl relative z-10">
            <div className="relative group max-w-4xl mx-auto">
              {/* Input box glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary-fixed/20 to-transparent rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity blur-md" />
              
              <div className="relative flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Transmit tactical directive..."
                  className="flex-1 bg-surface-container-highest/30 border border-outline-variant/30 focus:border-primary-fixed/50 outline-none px-5 py-4 rounded-xl text-sm transition-all focus:ring-1 focus:ring-primary-fixed/20 font-display"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className={`px-6 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-30 ${
                    !input.trim() 
                      ? 'bg-surface-container-highest text-on-surface-variant' 
                      : 'bg-primary-fixed text-surface font-bold hover:shadow-[0_0_20px_rgba(0,220,229,0.4)] active:scale-95'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span className="text-[10px] uppercase tracking-widest hidden sm:block">Transmit</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Sidebar */}
        <AnimatePresence>
          {showSettings && (
            <motion.div 
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              className="absolute right-0 top-0 bottom-0 w-96 bg-surface-dim border-l border-outline-variant/50 z-50 shadow-[-20px_0_40px_rgba(0,0,0,0.5)] p-8 overflow-y-auto backdrop-blur-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xs font-black text-primary-fixed uppercase tracking-[0.4em] flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary-fixed animate-pulse" />
                  Kernel Configuration
                </h3>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="text-[10px] font-bold text-on-surface-variant/40 hover:text-primary-fixed transition-colors uppercase tracking-widest"
                >
                  Close [ESC]
                </button>
              </div>
              
              <div className="flex flex-col gap-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em] flex items-center gap-2">
                       Personalization Engine
                    </label>
                  </div>
                  <div className="group relative">
                    <div className="absolute -inset-0.5 bg-primary-fixed/10 blur rounded-lg opacity-0 group-focus-within:opacity-100 transition-opacity" />
                    <textarea 
                      value={systemConfig.personality}
                      onChange={(e) => onUpdateSystemConfig({ ...systemConfig, personality: e.target.value })}
                      className="relative w-full h-40 bg-black/40 text-[11px] p-4 border border-outline-variant/30 rounded-lg focus:border-primary-fixed/50 outline-none resize-none font-display leading-relaxed text-on-surface/80"
                      placeholder="Define the demeanor and tone of the tactical intelligence unit..."
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[9px] font-black text-on-surface-variant uppercase tracking-[0.2em] flex items-center gap-2">
                    Systemic Memory Repository
                  </label>
                  <div className="flex flex-col gap-3">
                    {systemConfig.memory.map((fact, i) => (
                      <div key={i} className="flex items-center gap-3 group relative">
                        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-3 bg-primary-fixed/20 opacity-0 group-hover:opacity-100 transition-all" />
                        <input 
                          value={fact}
                          onChange={(e) => {
                            const newMemory = [...systemConfig.memory];
                            newMemory[i] = e.target.value;
                            onUpdateSystemConfig({ ...systemConfig, memory: newMemory });
                          }}
                          className="flex-1 bg-black/20 border border-outline-variant/20 rounded-lg px-4 py-2.5 text-[11px] font-display focus:border-primary-fixed/40 transition-all text-on-surface/70"
                        />
                        <button 
                          onClick={() => {
                            const newMemory = systemConfig.memory.filter((_, idx) => idx !== i);
                            onUpdateSystemConfig({ ...systemConfig, memory: newMemory });
                          }}
                          className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/20 text-[10px] text-error/50 hover:bg-error/10 hover:text-error transition-all"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => onUpdateSystemConfig({ ...systemConfig, memory: [...systemConfig.memory, ''] })}
                      className="text-[9px] font-black text-primary-fixed/60 hover:text-primary-fixed hover:bg-primary-fixed/5 transition-all uppercase tracking-[0.2em] border border-dashed border-primary-fixed/30 rounded-lg py-3 mt-2"
                    >
                      + Register New Datum
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
