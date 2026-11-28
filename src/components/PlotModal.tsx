import { X, TrendingUp, AlertTriangle, CheckCircle2, Target, BarChart3 } from 'lucide-react';
import { Plot } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface PlotModalProps {
  plot: Plot;
  isOpen: boolean;
  onClose: () => void;
}

const mockData = [
  { name: 'Week 1', expected: 400, actual: 400, worst: 300, best: 500 },
  { name: 'Week 2', expected: 800, actual: 750, worst: 600, best: 1000 },
  { name: 'Week 3', expected: 1200, actual: 1350, worst: 900, best: 1600 },
  { name: 'Week 4', expected: 2000, actual: 1900, worst: 1500, best: 2500 },
  { name: 'Week 5', expected: 2800, actual: null, worst: 2200, best: 3600 },
  { name: 'Week 6', expected: 4000, actual: null, worst: 3200, best: 5500 },
];

export default function PlotModal({ plot, isOpen, onClose }: PlotModalProps) {
  const calculateProgress = () => {
    if (plot.steps.length === 0) return 0;
    const done = plot.steps.filter(s => s.status === 'done').length;
    return Math.round((done / plot.steps.length) * 100);
  };

  const progress = calculateProgress();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          className="fixed inset-0 z-[100] bg-surface flex flex-col overflow-y-auto"
        >
          {/* Grid Background Overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(rgba(0, 220, 229, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 220, 229, 0.05) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }} />

          {/* Header */}
          <header className="sticky top-0 z-20 glass-panel-high border-x-0 border-t-0 p-8 flex justify-between items-center">
            <div className="flex flex-col">
              <div className="flex items-center gap-4 mb-2">
                <Target className="w-8 h-8 text-primary-fixed" />
                <h1 className="text-4xl font-display font-bold text-primary uppercase tracking-tighter">
                  {plot.title}
                </h1>
              </div>
              <span className="font-mono text-xs text-on-surface-variant/70 tracking-widest uppercase">
                Tactical Breakdown / ID: {plot.id}
              </span>
            </div>

            <button 
              onClick={onClose}
              className="p-4 bg-white/5 hover:bg-white/10 text-on-surface transition-colors border border-outline-variant/30"
            >
              <X className="w-8 h-8" />
            </button>
          </header>

          <main className="flex-1 p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {/* Left Column: Key Metrics */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              <div className="glass-panel p-8">
                <h2 className="font-display text-[11px] font-bold text-primary-fixed uppercase tracking-[0.2em] mb-6 border-b border-outline-variant/20 pb-2">
                  Current Status
                </h2>
                <div className="flex flex-col gap-6">
                  <div className="flex justify-between items-baseline">
                    <span className="text-on-surface-variant text-xs uppercase tracking-widest">Progress</span>
                    <span className="text-4xl font-display font-bold text-primary-fixed">{progress}%</span>
                  </div>
                  <div className="w-full bg-surface-container-highest h-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-primary-fixed shadow-[0_0_20px_rgba(0,220,229,0.5)]"
                    />
                  </div>
                </div>
              </div>

              <div className="glass-panel p-8">
                <h2 className="font-display text-[11px] font-bold text-primary-fixed uppercase tracking-[0.2em] mb-6 border-b border-outline-variant/20 pb-2">
                  Tactical Projections
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex justify-between items-center p-3 border border-outline-variant/30 bg-surface/30">
                    <span className="text-xs text-on-surface-variant uppercase tracking-widest">Best Case</span>
                    <span className="text-primary-fixed font-mono">$5,500</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border border-primary-fixed/30 bg-primary-fixed/5">
                    <span className="text-xs text-primary-fixed uppercase tracking-widest">Expected</span>
                    <span className="text-primary-fixed font-mono">$4,000</span>
                  </div>
                  <div className="flex justify-between items-center p-3 border border-error/20 bg-error/5">
                    <span className="text-xs text-error/70 uppercase tracking-widest">Worst Case</span>
                    <span className="text-error/70 font-mono">$3,200</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel p-8 opacity-50 flex flex-col items-center justify-center gap-4 text-center">
                <BarChart3 className="w-12 h-12 text-primary-fixed/30" />
                <p className="text-[10px] font-mono uppercase tracking-widest">Deep Neural Forecasting Engaged</p>
              </div>
            </div>

            {/* Right Column: Visualization & Depth */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              <div className="glass-panel p-8 h-[400px]">
                <h2 className="font-display text-[11px] font-bold text-primary-fixed uppercase tracking-[0.2em] mb-6 border-b border-outline-variant/20 pb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Growth Delta Projection
                </h2>
                <div className="w-full h-full pb-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockData}>
                      <defs>
                        <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00dce5" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#00dce5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#3a494a" vertical={false} />
                      <XAxis 
                        dataKey="name" 
                        stroke="#849495" 
                        fontSize={10} 
                        tickLine={false}
                        axisLine={false}
                        tick={{ dy: 10 }}
                      />
                      <YAxis 
                        stroke="#849495" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tickFormatter={(value) => `$${value}`}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1d2023', 
                          border: '1px solid #3a494a',
                          borderRadius: '0px',
                          color: '#e1e2e7',
                          fontFamily: 'Space Grotesk'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="best" 
                        stroke="none" 
                        fill="#00dce5" 
                        fillOpacity={0.05} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="expected" 
                        stroke="#00dce5" 
                        strokeWidth={2} 
                        dot={{ r: 4, fill: '#00dce5' }}
                        activeDot={{ r: 6, fill: '#63f7ff' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="actual" 
                        stroke="#e9feff" 
                        strokeWidth={3} 
                        dot={{ r: 5, fill: '#e9feff' }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-panel p-8">
                  <h3 className="font-display text-[11px] font-bold text-primary-fixed uppercase tracking-[0.2em] mb-4">Tactical Summary</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Strategy focused on high-intent lead targeting and conversion optimization. 
                    Current velocity suggests a 15% delta above expected baseline if current 
                    outreach patterns hold for the next assessment cycle.
                  </p>
                </div>
                <div className="glass-panel p-8">
                  <h3 className="font-display text-[11px] font-bold text-primary-fixed uppercase tracking-[0.2em] mb-4">Risk Assessment</h3>
                  <div className="flex items-center gap-3 text-error">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Minimal Saturation Risk</span>
                  </div>
                  <div className="flex items-center gap-3 text-primary-fixed mt-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Inbound Pipeline Stable</span>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
