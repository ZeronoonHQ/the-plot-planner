import { SquarePen, Plus } from 'lucide-react';
import { Plot } from '../constants';
import { motion } from 'motion/react';

interface GrandSchemeProps {
  primaryObjective: string;
  plots: Plot[];
  onSelectPlot: (plot: Plot) => void;
  activePlotId?: string;
  onAddPlot: () => void;
}

export default function GrandScheme({ 
  primaryObjective, 
  plots, 
  onSelectPlot, 
  activePlotId,
  onAddPlot,
  onViewDetails
}: GrandSchemeProps & { onViewDetails: (plot: Plot) => void }) {
  
  const calculateProgress = (plot: Plot) => {
    if (plot.steps.length === 0) return 0;
    const done = plot.steps.filter(s => s.status === 'done').length;
    return Math.round((done / plot.steps.length) * 100);
  };

  const overallProgress = plots.length > 0 
    ? Math.round(plots.reduce((acc, p) => acc + calculateProgress(p), 0) / plots.length)
    : 0;

  return (
    <section className="flex flex-col gap-3">
      <header className="flex items-center gap-2 border-b border-outline-variant/50 pb-1">
        <SquarePen className="w-3 h-3 text-primary-fixed" />
        <h2 className="font-display text-[9px] font-bold text-primary-fixed uppercase tracking-[0.2em]">The Grand Scheme</h2>
      </header>

      <div className="glass-panel-high p-6 flex flex-col relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/5 to-transparent pointer-events-none" />
        
        {/* Overall Progress Gauge */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4 relative z-10">
          <div className="flex flex-col">
            <span className="text-[8px] font-bold text-on-surface-variant font-mono tracking-[0.4em] mb-0.5">STRATEGIC OBJECTIVE</span>
            <h1 className="text-3xl font-display font-bold text-primary tracking-tighter uppercase">{primaryObjective}</h1>
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-baseline gap-2">
              <span className="text-[8px] font-bold text-on-surface-variant font-mono tracking-widest">TOTAL_COMPLETION</span>
              <span className="text-4xl font-display font-extrabold text-primary-fixed drop-shadow-[0_0_10px_rgba(0,220,229,0.5)]">
                {overallProgress}%
              </span>
            </div>
            <div className="w-48 h-1 bg-surface-container-highest relative overflow-hidden">
               <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgress}%` }}
                  transition={{ duration: 1.5, ease: "circOut" }}
                  className="bg-primary-fixed h-full" 
                />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
          {plots.map((plot, index) => {
            const progress = calculateProgress(plot);
            const isActive = activePlotId === plot.id;

            return (
              <motion.div 
                key={plot.id} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex flex-col gap-2 p-4 border transition-all duration-300 relative group/plot
                  ${isActive 
                    ? 'border-primary-fixed bg-primary-fixed/5 shadow-[0_0_15px_rgba(0,220,229,0.1)]' 
                    : 'border-outline-variant/30 hover:border-primary-fixed/40 hover:bg-white/5'}`}
              >
                <div 
                  className="flex flex-col gap-0.5 cursor-pointer"
                  onClick={() => onSelectPlot(plot)}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[8px] text-on-surface-variant uppercase tracking-widest">PLOT_{index + 1}</span>
                    <span className="font-mono text-[10px] text-primary-fixed-dim">{progress}%</span>
                  </div>
                  <h3 className={`text-sm font-display font-semibold truncate transition-colors ${isActive ? 'text-primary-fixed' : 'text-on-surface'}`}>
                    {plot.title}
                  </h3>
                </div>

                <div className="w-full bg-surface-container-highest h-[1px] relative overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full ${isActive ? 'bg-primary-fixed shadow-[0_0_8px_rgba(99,247,255,0.8)]' : 'bg-primary-fixed-dim opacity-50'}`} 
                  />
                </div>

                <div className="mt-1 flex justify-between items-center">
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-widest border
                    ${isActive ? 'border-primary-fixed/30 bg-primary-fixed/10 text-primary-fixed' : 'border-outline-variant/20 text-on-surface-variant/50'}`}
                  >
                    SYNC_CONNECTED
                  </span>
                  <button 
                    onClick={() => onViewDetails(plot)}
                    className="text-[8px] font-bold text-primary-fixed opacity-0 group-hover/plot:opacity-100 transition-opacity uppercase tracking-widest hover:underline"
                  >
                    DETAILS
                  </button>
                </div>
              </motion.div>
            );
          })}

          <motion.button 
            whileHover={{ scale: 1.01 }}
            onClick={onAddPlot}
            className="flex items-center justify-center gap-3 p-4 border border-dashed border-outline-variant/20 hover:border-primary-fixed/40 hover:bg-primary-fixed/5 transition-all text-on-surface-variant/30 hover:text-primary-fixed group"
          >
            <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
            <span className="font-display text-[9px] font-bold uppercase tracking-[0.2em]">INIT_NEW_PLOT</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
