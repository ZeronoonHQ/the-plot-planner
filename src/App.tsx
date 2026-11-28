import { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import GrandScheme from './components/GrandScheme';
import PlotDetails from './components/PlotDetails';
import QuickEntry from './components/QuickEntry';
import PlotModal from './components/PlotModal';
import AuthPage from './components/AuthPage';
import ChatView from './components/ChatView';
import PlotChatHub from './components/PlotChatHub';
import StrategyOverview from './components/StrategyOverview';
import { INITIAL_SCHEME, OBFUSCATION_SCHEME, Plot, StepStatus, ChatMessage, SystemConfig } from './constants';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [session, setSession] = useState<{ email: string } | null>(null);
  const [scheme, setScheme] = useState(INITIAL_SCHEME);
  const [isObfuscated, setIsObfuscated] = useState(false);
  const [activePlotId, setActivePlotId] = useState<string | undefined>(scheme.plots[0]?.id);
  const [modalPlot, setModalPlot] = useState<Plot | null>(null);
  const [activeView, setActiveView] = useState<'dashboard' | 'ai'>('dashboard');
  const [systemConfig, setSystemConfig] = useState<SystemConfig>({
    personality: "Analytical, tactical AI core. Focused on mission success.",
    memory: ["Primary objective is $10K MRR"]
  });

  const displayScheme = isObfuscated ? OBFUSCATION_SCHEME : scheme;

  const activePlot = useMemo(() => 
    displayScheme.plots.find(p => p.id === activePlotId) || displayScheme.plots[0],
    [displayScheme.plots, activePlotId]
  );

  const handleUpdateStepStatus = (plotId: string, stepId: string, status: StepStatus) => {
    if (isObfuscated) return;
    setScheme(prev => ({
      ...prev,
      plots: prev.plots.map(p => p.id === plotId ? {
        ...p,
        steps: p.steps.map(s => s.id === stepId ? { ...s, status } : s)
      } : p)
    }));
  };

  const addPlot = (title: string) => {
    if (isObfuscated) return;
    const newPlot: Plot = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      objective: 'TBD',
      steps: [
        { id: Math.random().toString(), title: 'Define initial parameters', status: 'todo' }
      ],
      feedback: []
    };

    setScheme(prev => ({
      ...prev,
      plots: [...prev.plots, newPlot]
    }));
    setActivePlotId(newPlot.id);
  };

  const addStep = (plotId: string, title: string) => {
    if (isObfuscated) return;
    setScheme(prev => ({
      ...prev,
      plots: prev.plots.map(p => p.id === plotId ? {
        ...p,
        steps: [...p.steps, { id: Math.random().toString(), title, status: 'todo' }]
      } : p)
    }));
  };

  const handleQuickAdd = (type: 'task' | 'plot', title: string) => {
    if (type === 'plot') {
      addPlot(title);
    } else {
      if (activePlotId) {
        addStep(activePlotId, title);
      } else {
        alert('SELECT AN ACTIVE PLOT FIRST');
      }
    }
  };

  const handleAddTaskLegacy = (plotId: string) => {
    const title = prompt('Enter tactical step description:');
    if (title) addStep(plotId, title);
  };

  const handleUpdateChatHistory = (messages: ChatMessage[], plotId?: string) => {
    setScheme(prev => {
      if (plotId) {
        return {
          ...prev,
          plots: prev.plots.map(p => p.id === plotId ? { ...p, chatHistory: messages } : p)
        };
      }
      return {
        ...prev,
        globalChatHistory: messages
      };
    });
  };

  if (!session) {
    return <AuthPage onLogin={(email) => setSession({ email })} />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-surface text-on-surface">
      <Sidebar 
        plots={displayScheme.plots}
        activePlotId={activePlotId}
        onSelectPlot={(p) => setActivePlotId(p.id)}
        onOverviewClick={() => setActivePlotId(undefined)}
        onNavClick={setActiveView}
        activeView={activeView}
      />
      
      <main className="flex-1 flex flex-col h-full overflow-y-auto overflow-x-hidden relative scrollbar-thin scrollbar-thumb-primary-fixed/20 scrollbar-track-transparent">
        <TopBar 
          isObfuscated={isObfuscated} 
          onToggleObfuscation={() => setIsObfuscated(!isObfuscated)}
          userEmail={session.email}
          onLogout={() => setSession(null)}
        />
        
        <div className="p-6 flex flex-col gap-6 max-w-[1600px] mx-auto w-full">
          <QuickEntry onAdd={handleQuickAdd} />

          <AnimatePresence mode="wait">
            {activeView === 'dashboard' ? (
              <motion.div 
                key={isObfuscated ? 'obfuscated' : (activePlotId || 'overview')}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                className="flex flex-col gap-6"
              >
                <GrandScheme 
                  primaryObjective={displayScheme.primaryObjective}
                  plots={displayScheme.plots}
                  activePlotId={activePlotId}
                  onSelectPlot={(p) => setActivePlotId(p.id)}
                  onAddPlot={() => addPlot(prompt('Tactical plot name:') || '')}
                  onViewDetails={setModalPlot}
                />

                {activePlot ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    <PlotDetails 
                      plot={activePlot}
                      onUpdateStepStatus={handleUpdateStepStatus}
                      onAddTask={handleAddTaskLegacy}
                    />
                    
                    <PlotChatHub 
                      scheme={displayScheme}
                      plot={activePlot}
                      systemConfig={systemConfig}
                      onUpdateChatHistory={handleUpdateChatHistory}
                    />
                  </div>
                ) : (
                  <StrategyOverview 
                    scheme={displayScheme}
                    onSelectPlot={(p) => setActivePlotId(p.id)}
                  />
                )}
              </motion.div>
            ) : (
              <motion.div
                key="ai-view"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="h-full"
              >
                <ChatView 
                  scheme={displayScheme}
                  activePlot={activePlot}
                  systemConfig={systemConfig}
                  onUpdateSystemConfig={setSystemConfig}
                  onUpdateChatHistory={handleUpdateChatHistory}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <footer className="mt-auto flex justify-between items-center px-6 py-2 w-full text-[9px] font-mono text-on-surface-variant/40 border-t border-outline-variant/10 uppercase tracking-[0.2em] bg-surface/50 backdrop-blur-sm">
          <div>© 2026 THE PLOT // SYSTEM STATUS: OPTIMAL // ENCRYPTED NODE</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-fixed transition-colors">Tactical_Logs</a>
            <a href="#" className="hover:text-primary-fixed transition-colors">Auth_Check</a>
            <a href="#" className="hover:text-primary-fixed transition-colors">Manifesto</a>
          </div>
        </footer>

        {modalPlot && (
          <PlotModal 
            plot={modalPlot} 
            isOpen={!!modalPlot} 
            onClose={() => setModalPlot(null)} 
          />
        )}
      </main>
    </div>
  );
}

