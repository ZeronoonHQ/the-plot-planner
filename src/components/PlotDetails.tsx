import { ListChecks, Plus, Loader2 } from 'lucide-react';
import { Plot, StepStatus } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface PlotDetailsProps {
  plot?: Plot;
  onUpdateStepStatus: (plotId: string, stepId: string, status: StepStatus) => void;
  onAddTask: (plotId: string) => void;
}

export default function PlotDetails({ plot, onUpdateStepStatus, onAddTask }: PlotDetailsProps) {
  if (!plot) {
    return (
      <section className="flex flex-col gap-4">
        <header className="flex items-center gap-2 border-b border-outline-variant/30 pb-2 opacity-50">
          <ListChecks className="w-4 h-4 text-on-surface-variant" />
          <h2 className="font-display text-[11px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Select a Plot to reveal tasks</h2>
        </header>
        <div className="glass-panel p-12 flex flex-col items-center justify-center text-on-surface-variant/30 gap-4">
          <Loader2 className="w-8 h-8 animate-spin opacity-20" />
          <p className="font-mono text-[10px] uppercase tracking-widest">Awaiting tactical focus...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-3 h-[450px]">
      <header className="flex items-center gap-2 border-b border-outline-variant/30 pb-1 shrink-0">
        <ListChecks className="w-3 h-3 text-primary-fixed" />
        <h2 className="font-display text-[9px] font-bold text-primary-fixed uppercase tracking-[0.2em]">
          Tactical Focus: {plot.title}
        </h2>
      </header>

      <motion.div 
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-4 flex flex-col h-full"
      >
        <div className="flex justify-between items-center mb-3 shrink-0">
          <h3 className="font-display text-base text-on-surface font-medium tracking-wide">Actionable Steps</h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddTask(plot.id)}
            className="flex items-center gap-1.5 text-[8px] font-bold text-primary-fixed hover:text-white transition-colors uppercase tracking-[0.2em]"
          >
            <Plus className="w-3 h-3" />
            Add Task
          </motion.button>
        </div>
        
        <div className="flex-1 flex flex-col gap-2 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-primary-fixed/20 scrollbar-track-transparent">
          <AnimatePresence mode="popLayout">
            {plot.steps.map((step) => (
              <motion.div 
                key={step.id} 
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`flex items-center justify-between p-3 border rounded transition-all duration-300 group shrink-0
                  ${step.status === 'in-progress' 
                    ? 'border-primary-fixed/30 bg-primary-fixed/5' 
                    : 'border-outline-variant/20 bg-surface-container-low hover:border-primary-fixed/40'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => onUpdateStepStatus(plot.id, step.id, step.status === 'done' ? 'todo' : 'done')}
                    className={`w-4 h-4 flex items-center justify-center border transition-all duration-300
                      ${step.status === 'done' 
                        ? 'bg-primary-fixed border-primary-fixed shadow-[0_0_6px_rgba(0,220,229,0.4)]' 
                        : 'border-outline-variant/40 hover:border-primary-fixed'}`}
                  >
                    {step.status === 'done' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-surface" />}
                  </button>
                  <span className={`text-xs transition-all ${step.status === 'done' ? 'line-through text-on-surface-variant/40' : 'text-on-surface'}`}>
                    {step.title}
                  </span>
                </div>
                
                <select
                  value={step.status}
                  onChange={(e) => onUpdateStepStatus(plot.id, step.id, e.target.value as StepStatus)}
                  className={`px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.2em] border bg-transparent cursor-pointer outline-none appearance-none
                    ${step.status === 'done' ? 'bg-surface-container-highest/40 text-on-surface-variant border-outline-variant/20' : ''}
                    ${step.status === 'in-progress' ? 'bg-primary-fixed/10 text-primary-fixed border-primary-fixed/20' : ''}
                    ${step.status === 'todo' ? 'bg-surface-container-highest/20 text-on-surface-variant/50 border-outline-variant/20' : ''}
                  `}
                >
                  <option value="todo" className="bg-surface-container">Todo</option>
                  <option value="in-progress" className="bg-surface-container">In Progress</option>
                  <option value="done" className="bg-surface-container">Done</option>
                </select>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
