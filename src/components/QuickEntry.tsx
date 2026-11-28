import React, { useState } from 'react';
import { Plus, Target, ListTodo } from 'lucide-react';
import { motion } from 'motion/react';

interface QuickEntryProps {
  onAdd: (type: 'task' | 'plot', title: string) => void;
}

export default function QuickEntry({ onAdd }: QuickEntryProps) {
  const [type, setType] = useState<'task' | 'plot'>('task');
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(type, title);
    setTitle('');
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <form 
        onSubmit={handleSubmit}
        className="glass-panel-high flex items-center p-0.5 rounded-none border-primary-fixed/20 focus-within:border-primary-fixed/40 transition-all group"
      >
        <div className="flex bg-surface/50 p-0.5">
          <button
            type="button"
            onClick={() => setType('task')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest transition-all ${
              type === 'task' 
                ? 'bg-primary-fixed text-surface' 
                : 'text-on-surface-variant hover:text-primary-fixed'
            }`}
          >
            <ListTodo className="w-2.5 h-2.5" />
            Task
          </button>
          <button
            type="button"
            onClick={() => setType('plot')}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest transition-all ${
              type === 'plot' 
                ? 'bg-primary-fixed text-surface' 
                : 'text-on-surface-variant hover:text-primary-fixed'
            }`}
          >
            <Target className="w-2.5 h-2.5" />
            Plot
          </button>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={type === 'task' ? "ENTER TACTICAL TASK..." : "INITIALIZE NEW PLOT..."}
          className="flex-1 bg-transparent border-none focus:ring-0 text-xs font-mono px-4 placeholder:text-on-surface-variant/20 text-primary-fixed"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="bg-primary-fixed/5 hover:bg-primary-fixed/15 text-primary-fixed p-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </form>
    </div>
  );
}
