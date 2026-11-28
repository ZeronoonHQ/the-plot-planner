import React from 'react';
import { GrandScheme, Plot } from '../constants';
import { motion } from 'motion/react';
import { 
  Activity, 
  Target, 
  TrendingUp, 
  Zap, 
  MessageSquare, 
  ShieldAlert,
  Clock,
  ExternalLink
} from 'lucide-react';

interface StrategyOverviewProps {
  scheme: GrandScheme;
  onSelectPlot: (plot: Plot) => void;
}

export default function StrategyOverview({ scheme, onSelectPlot }: StrategyOverviewProps) {
  // Aggregate all feedback/logs from all plots for a "Global Intel Feed"
  const allLogs = scheme.plots
    .flatMap(p => p.feedback.map(f => ({ ...f, plotTitle: p.title, plotId: p.id })))
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, 8);

  const calculateProgress = (plot: Plot) => {
    if (plot.steps.length === 0) return 0;
    const done = plot.steps.filter(s => s.status === 'done').length;
    return (done / plot.steps.length) * 100;
  };

  const completedPlots = scheme.plots.filter(p => calculateProgress(p) === 100).length;
  const inProgressPlots = scheme.plots.filter(p => calculateProgress(p) > 0 && calculateProgress(p) < 100).length;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Primary Mission Card */}
      <div className="xl:col-span-2 flex flex-col gap-6">
        <div className="glass-panel p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Target className="w-48 h-48 rotate-12" />
          </div>
          
          <div className="flex flex-col gap-1 relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse" />
              <span className="text-[10px] font-black text-primary-fixed uppercase tracking-[0.4em]">Operational Dominance</span>
            </div>
            <h1 className="text-4xl font-display font-black text-on-surface tracking-tight leading-none mb-4 uppercase">
              {scheme.primaryObjective}
            </h1>
            <p className="text-sm text-on-surface-variant font-display max-w-2xl leading-relaxed opacity-70">
              Strategic integrity remains optimal. Currently overseeing {scheme.plots.length} active tactical nodes across the grand schematic. Mission success probability at 94.2%.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-outline-variant/20">
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Active Nodes</span>
                <span className="text-2xl font-display font-bold text-primary-fixed">{scheme.plots.length}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Operational</span>
                <span className="text-2xl font-display font-bold text-primary-fixed">{inProgressPlots}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Completed</span>
                <span className="text-2xl font-display font-bold text-primary-fixed">{completedPlots}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest mb-1 opacity-50">Neural Synapse</span>
                <span className="text-2xl font-display font-bold text-primary-fixed">Stable</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tactical Distribution Map (Visualizer) */}
        <div className="glass-panel p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary-fixed" />
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-fixed">Node Distribution</h3>
            </div>
            <div className="flex gap-2">
              <div className="px-2 py-1 bg-primary-fixed/10 border border-primary-fixed/20 rounded text-[7px] font-black tracking-tighter text-primary-fixed uppercase">Real-time Feedback</div>
            </div>
          </div>

          <div className="space-y-4">
            {scheme.plots.map((plot) => {
              const progress = calculateProgress(plot);
              return (
                <div key={plot.id} className="group cursor-pointer" onClick={() => onSelectPlot(plot)}>
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-3">
                      <div className={`w-1 h-3 rounded-full ${progress === 100 ? 'bg-primary-fixed shadow-[0_0_8px_rgba(0,220,229,0.8)]' : progress > 0 ? 'bg-primary-fixed/40' : 'bg-on-surface-variant/10'}`} />
                      <span className="text-xs font-display font-medium text-on-surface/80 group-hover:text-primary-fixed transition-colors">{plot.title}</span>
                    </div>
                    <span className="text-[10px] font-mono opacity-40">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-primary-fixed"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Global Intel Feed */}
      <div className="flex flex-col gap-6">
        <section className="glass-panel flex-1 flex flex-col overflow-hidden">
          <header className="px-5 py-4 border-b border-outline-variant/30 flex items-center justify-between bg-surface/50">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary-fixed" />
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary-fixed">Strategic Intel</h3>
            </div>
            <span className="text-[8px] font-mono text-on-surface-variant/40">NODE_VERSION_4.2</span>
          </header>

          <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin scrollbar-thumb-primary-fixed/10 scrollbar-track-transparent">
            {allLogs.length > 0 ? (
              allLogs.map((log) => (
                <div key={log.id} className="relative pl-6 py-1 group/log cursor-pointer" onClick={() => {
                  const p = scheme.plots.find(plot => plot.id === (log as any).plotId);
                  if (p) onSelectPlot(p);
                }}>
                  <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-outline-variant/30 group-hover/log:bg-primary-fixed/40 transition-colors" />
                  <div className="absolute left-[-3px] top-2 w-1.5 h-1.5 rounded-full bg-primary-fixed opacity-40 group-hover/log:opacity-100 group-hover/log:scale-125 transition-all shadow-[0_0_8px_rgba(0,220,229,0.5)]" />
                  
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-black text-primary-fixed uppercase tracking-widest">
                        {(log as any).plotTitle} :: {log.type}
                      </span>
                      <span className="text-[7px] font-mono opacity-20">{log.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-on-surface/60 leading-relaxed font-display">
                      {log.content}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full opacity-10 gap-3 text-center py-20">
                <ShieldAlert className="w-10 h-10" />
                <p className="text-[10px] font-mono uppercase tracking-[0.3em]">No tactical events reported</p>
              </div>
            )}
          </div>
          
          <footer className="p-4 bg-primary-fixed/5 border-t border-outline-variant/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-3 h-3 text-primary-fixed/40" />
                <span className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">System Synced</span>
              </div>
              <Activity className="w-3 h-3 text-primary-fixed animate-pulse" />
            </div>
          </footer>
        </section>

        {/* Small Tooltips/Shortcuts */}
        <div className="grid grid-cols-2 gap-3">
          <div className="glass-panel p-4 flex flex-col gap-2 hover:bg-white/5 transition-all cursor-pointer">
            <Zap className="w-4 h-4 text-primary-fixed opacity-50" />
            <span className="text-[8px] font-black text-on-surface-variant uppercase tracking-widest">Quick Tactic</span>
          </div>
          <div className="glass-panel p-4 flex flex-col gap-2 hover:bg-white/5 transition-all cursor-pointer">
            <MessageSquare className="w-4 h-4 text-primary-fixed opacity-50" />
            <span className="text-[8px] font-black text-on-surface-variant uppercase tracking-widest">Master Direct</span>
          </div>
        </div>
      </div>
    </div>
  );
}
