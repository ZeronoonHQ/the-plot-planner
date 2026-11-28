import { ShieldCheck, Home, Target, Hash, BrainCircuit } from 'lucide-react';
import { motion } from 'motion/react';
import { Plot } from '../constants';

interface SidebarProps {
  plots: Plot[];
  activePlotId?: string;
  onSelectPlot: (plot: Plot) => void;
  onOverviewClick: () => void;
  activeView: 'dashboard' | 'ai';
  onNavClick: (view: 'dashboard' | 'ai') => void;
}

export default function Sidebar({ plots, activePlotId, onSelectPlot, onOverviewClick, activeView, onNavClick }: SidebarProps) {
  return (
    <aside className="hidden md:flex flex-col h-screen w-64 bg-surface-dim border-r border-outline-variant/30 py-8 font-display shrink-0">
      <div className="px-6 mb-8 flex flex-col items-center border-b border-outline-variant/20 pb-8">
        <div className="relative w-24 h-24 mb-6 group">
          {/* Tactical Corners */}
          <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-primary-fixed" />
          <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-primary-fixed" />
          <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-primary-fixed" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-primary-fixed" />
          
          <div className="w-full h-full border border-primary-fixed/30 p-1 bg-black/40 overflow-hidden backdrop-blur-sm">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbtcV9mkSwwVh-Wvng_LXy7gu_RX03Y0v2nWQi30AzQWNYCBJuA9QOTV8MCv-EZoQjZY15d0WsgpGIyi6PnJWIEYOEAKq5ST1Htn_D2kbm0FIc9iTP_g5WPI-olEjTQvQzPMH8OGMktWcHqQ-xB2dhAKzlcaMuMaaZEZnQN8cloDW-bEeCd79AoK83fDaHqhp5jGslUg7znrNnHI5heEw4VXL5_BXWwy73fk0TDGrFt0CIEPx9KJvLgLzdfYAwbtiEY7NhgujfRIr8" 
              alt="Logo"
              className="w-full h-full object-contain mix-blend-screen opacity-90 transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-primary-fixed text-surface text-[7px] font-black tracking-widest uppercase shadow-[0_0_10px_rgba(0,220,229,0.5)]">
            ACTIVE_NODE
          </div>
        </div>
        <h1 className="text-xl font-bold text-primary uppercase tracking-[0.1em]">Strategist_01</h1>
        <span className="text-[9px] font-bold text-on-surface-variant/50 mt-1 font-mono uppercase tracking-[0.3em]">AI_PLANNER_V.4</span>
      </div>

      <nav className="flex-1 flex flex-col gap-1 w-full px-2 overflow-y-auto scrollbar-none">
        <div className="grid grid-cols-2 gap-2 mb-6 px-2">
          <button 
            onClick={() => onNavClick('dashboard')}
            className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all gap-2 group ${activeView === 'dashboard' ? 'bg-primary-fixed/10 border-primary-fixed text-primary-fixed' : 'border-outline-variant/30 text-on-surface-variant hover:bg-surface-container'}`}
          >
            <Home className="w-4 h-4" />
            <span className="text-[8px] font-bold uppercase tracking-widest">Main</span>
          </button>
          <button 
            onClick={() => onNavClick('ai')}
            className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all gap-2 group relative overflow-hidden ${activeView === 'ai' ? 'bg-primary-fixed/10 border-primary-fixed text-primary-fixed' : 'border-outline-variant/30 text-on-surface-variant hover:bg-surface-container'}`}
          >
            <BrainCircuit className="w-4 h-4" />
            <span className="text-[8px] font-bold uppercase tracking-widest">Neural</span>
            {activeView === 'ai' && <motion.div layoutId="active-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-fixed" />}
          </button>
        </div>

        <button
          onClick={onOverviewClick}
          className={`flex items-center gap-3 w-full px-4 py-3 transition-all duration-200 uppercase text-[11px] font-bold tracking-[0.2em] group mb-2
            ${!activePlotId 
              ? 'text-primary-fixed border-r-2 border-primary-fixed bg-primary-fixed/5' 
              : 'text-on-surface-variant/70 hover:text-on-surface hover:bg-surface-container-highest/30'
            }`}
        >
          <Target className="w-4 h-4 opacity-70 group-hover:opacity-100" />
          <span>Unified View</span>
        </button>

        <div className="px-4 mt-4 mb-2">
          <span className="text-[8px] font-bold text-on-surface-variant/40 uppercase tracking-[0.3em]">Tactical_Plots</span>
        </div>

        {plots.map((plot, index) => (
          <button
            key={plot.id}
            onClick={() => onSelectPlot(plot)}
            className={`flex items-center justify-between w-full px-4 py-3 transition-all duration-200 uppercase text-[10px] font-bold tracking-[0.15em] group
              ${activePlotId === plot.id 
                ? 'text-primary-fixed border-r-2 border-primary-fixed bg-primary-fixed/5 translate-x-1' 
                : 'text-on-surface-variant/50 hover:text-on-surface hover:bg-surface-container-highest/20'
              }`}
          >
            <div className="flex items-center gap-3 truncate mr-2">
              <div className={`w-1 h-1 rounded-full ${activePlotId === plot.id ? 'bg-primary-fixed shadow-[0_0_5px_rgba(0,220,229,0.8)]' : 'bg-on-surface-variant/20'}`} />
              <span className="truncate">{plot.title}</span>
            </div>
            <span className="font-mono text-[8px] opacity-30 group-hover:opacity-60">{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}
        
        {plots.length === 0 && (
          <div className="px-4 py-8 text-center bg-surface-container/20 border border-dashed border-outline-variant/10">
            <Hash className="w-6 h-6 mx-auto mb-2 opacity-10" />
            <p className="text-[8px] font-mono opacity-30 uppercase tracking-widest leading-relaxed">No tactical data found in memory_core</p>
          </div>
        )}
      </nav>

      <div className="px-4 mt-auto">
        <motion.button 
          whileHover={{ boxShadow: 'inset 0 0 12px rgba(0, 220, 229, 0.3)' }}
          className="w-full border border-primary-fixed text-primary-fixed py-4 flex items-center justify-center gap-2 font-bold uppercase text-[11px] tracking-[0.2em] transition-all hover:bg-primary-fixed/5"
        >
          <ShieldCheck className="w-4 h-4" />
          EXECUTE_STRATEGY
        </motion.button>
      </div>
    </aside>
  );
}

