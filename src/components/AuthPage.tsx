import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Fingerprint, ChevronRight } from 'lucide-react';

interface AuthPageProps {
  onLogin: (email: string) => void;
}

export default function AuthPage({ onLogin }: AuthPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary-fixed/20 rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary-fixed/10 rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="glass-panel-high p-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-primary-fixed/10 flex items-center justify-center border border-primary-fixed/30 mb-8">
            <Shield className="w-8 h-8 text-primary-fixed" />
          </div>

          <h1 className="text-3xl font-display font-bold text-primary mb-2 uppercase tracking-tighter">Initialize Link</h1>
          <p className="text-on-surface-variant font-mono text-[10px] uppercase tracking-[0.3em] mb-10">Restricted Tactical Access Node</p>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Identity_Plex</label>
              <div className="relative">
                <Fingerprint className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/40" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="AGENT_EMAIL@NODE.LOCAL"
                  className="w-full bg-surface/50 border border-outline-variant/30 px-10 py-3 text-sm font-mono placeholder:text-on-surface-variant/20 focus:border-primary-fixed outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Cipher_Key</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/40" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-surface/50 border border-outline-variant/30 px-10 py-3 text-sm font-mono placeholder:text-on-surface-variant/20 focus:border-primary-fixed outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="mt-4 bg-primary-fixed text-surface py-4 font-display font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:shadow-[0_0_20px_rgba(0,220,229,0.4)] transition-all"
            >
              Authorize Session
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </form>

          <div className="mt-8 pt-8 border-t border-outline-variant/20 w-full flex justify-between items-center opacity-40">
            <span className="text-[8px] font-mono uppercase tracking-widest">v4.0.2 / secure_hash_256</span>
            <span className="text-[8px] font-mono uppercase tracking-widest">Node_Alpha_7</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
