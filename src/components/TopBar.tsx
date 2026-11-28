import { Settings, UserCircle, Menu, Eye, EyeOff, LogOut } from 'lucide-react';

interface TopBarProps {
  isObfuscated: boolean;
  onToggleObfuscation: () => void;
  userEmail?: string;
  onLogout: () => void;
}

export default function TopBar({ isObfuscated, onToggleObfuscation, userEmail, onLogout }: TopBarProps) {
  return (
    <header className="flex justify-between items-center px-8 py-4 w-full z-50 bg-surface-container/40 backdrop-blur-xl border-b border-outline-variant/30 sticky top-0">
      <div className="md:hidden">
        <button className="text-primary-fixed">
          <Menu className="w-6 h-6" />
        </button>
      </div>
      
      <div className="hidden md:block">
        <h2 className="font-display text-2xl font-semibold text-primary-container tracking-widest uppercase">The Plot</h2>
      </div>

      <div className="flex items-center gap-6 text-primary-fixed">
        <div className="flex items-center gap-2 px-3 py-1 bg-surface-container border border-outline-variant/30 rounded-none group cursor-pointer" onClick={onToggleObfuscation}>
          {isObfuscated ? (
            <EyeOff className="w-3.5 h-3.5 text-error" />
          ) : (
            <Eye className="w-3.5 h-3.5 text-primary-fixed" />
          )}
          <span className={`text-[9px] font-bold uppercase tracking-widest font-mono ${isObfuscated ? 'text-error' : 'text-primary-fixed'}`}>
            {isObfuscated ? 'STRICT_MODE_ACTIVE' : 'SECURITY_BYPASS_ENGAGED'}
          </span>
        </div>

        <div className="h-6 w-[1px] bg-outline-variant/30 hidden md:block" />

        <div className="hidden lg:flex flex-col items-end">
          <span className="text-[10px] font-bold text-on-surface-variant font-mono uppercase tracking-[0.2em]">{userEmail}</span>
          <span className="text-[8px] font-mono text-primary-fixed opacity-60">ADMIN_CLEARANCE_L8</span>
        </div>

        <button className="p-1 hover:text-white transition-colors">
          <Settings className="w-6 h-6" />
        </button>
        <button className="p-1 hover:text-error transition-colors" onClick={onLogout}>
          <LogOut className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
