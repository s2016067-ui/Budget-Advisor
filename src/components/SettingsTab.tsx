import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  RefreshCw, 
  DollarSign, 
  HelpCircle, 
  Sparkles,
  Check,
  ShieldCheck,
  Mail,
  HardDrive
} from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsTabProps {
  onResetAllData: () => void;
  baseStartingPool: number;
  onSetBaseStartingPool: (pool: number) => void;
  userEmail: string;
}

export default function SettingsTab({ 
  onResetAllData, 
  baseStartingPool, 
  onSetBaseStartingPool,
  userEmail
}: SettingsTabProps) {
  const [userName, setUserName] = useState('Frankie');
  const [inputPool, setInputPool] = useState(baseStartingPool.toString());
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSavePool = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(inputPool);
    if (!isNaN(parsed) && parsed >= 0) {
      onSetBaseStartingPool(parsed);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }
  };

  return (
    <div className="flex flex-col space-y-md pb-24">
      
      {/* Settings Title */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-brand-primary">Settings</h2>
        <p className="text-sm text-white/45 mt-1">
          Customize your budget parameters and seed data.
        </p>
      </div>

      {/* User profile detail */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#121214] border border-white/10 rounded-[1.75rem] p-6 shadow-sm"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-brand-secondary/20 flex items-center justify-center text-brand-on-secondary-container border border-brand-secondary/35">
            <span className="font-bold text-xl uppercase">{userName[0]}</span>
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Frankie (Budget Advisor User)</h3>
            <p className="text-xs text-white/45 flex items-center gap-1 mt-1 font-mono">
              <Mail className="w-3" />
              {userEmail || 'frankielcm0314@gmail.com'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Base Financial parameters configuration */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-[#121214] border border-white/10 rounded-[1.75rem] p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-white/[0.06] pb-3.5">
          <DollarSign className="w-5 h-5 text-brand-on-secondary-container" />
          <h3 className="text-sm font-bold text-white">Liquidity Settings</h3>
        </div>

        <form onSubmit={handleSavePool} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-white/45" htmlFor="base-starting-pool">
              Starting Cash Pool Asset Base ($)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-white/40 font-mono">$</span>
              <input 
                id="base-starting-pool"
                type="number"
                className="w-full pl-8 pr-4 py-2.5 bg-black border border-white/10 rounded-xl text-sm text-white font-mono font-semibold focus:outline-none focus:ring-1 focus:ring-brand-secondary focus:border-brand-secondary transition-all"
                value={inputPool}
                onChange={(e) => setInputPool(e.target.value)}
              />
            </div>
            <p className="text-xs text-white/35 leading-normal">
              This pool base represents your savings/checking reserves before computing live transactions.
            </p>
          </div>

          <div className="flex justify-end">
            <button 
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-brand-secondary text-white text-xs font-semibold hover:bg-brand-secondary/85 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 border-none"
            >
              {saveSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Saved Successfully!
                </>
              ) : (
                'Save Cash Pool'
              )}
            </button>
          </div>
        </form>
      </motion.div>

      {/* Database control & Data reset options */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#121214] border border-red-500/20 rounded-[1.75rem] p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2 border-b border-white/[0.06] pb-3.5">
          <HardDrive className="w-5 h-5 text-brand-on-error-container" />
          <h3 className="text-sm font-bold text-white">Data Maintenance</h3>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-white/45 leading-relaxed">
            Reset all dynamic local data back to the high-fidelity demo values loaded directly from the prototype images (e.g. Food limit at $900, housing at $1,500, specific alerts, and core default transactions).
          </p>
        </div>

        <div className="pt-2">
          <button 
            type="button"
            onClick={() => {
              if (window.confirm('Are you sure you want to restore the default demo transaction lists and budget settings?')) {
                onResetAllData();
              }
            }}
            className="px-5 py-2.5 rounded-xl border border-brand-error text-brand-on-error-container text-xs font-semibold hover:bg-brand-error/5 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 bg-transparent"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset to Standard Seed Values
          </button>
        </div>
      </motion.div>

      {/* Diagnostics / Info */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-[#0a0a0c] border border-white/5 rounded-[1.5rem] p-5 space-y-3"
      >
        <div className="flex items-center gap-2 text-white/45">
          <ShieldCheck className="w-4 h-4 text-brand-on-secondary-container" />
          <span className="text-xs font-bold font-mono">System Status Diagnostics</span>
        </div>
        <div className="text-[11px] text-white/40 font-mono space-y-1.5">
          <div>Local Time: 2026-06-09</div>
          <div>Sandboxed Environment: Cloud Run Ingress</div>
          <div>Storage Engine: localStorage Client Hub</div>
          <div>Design Language: Bento Slate Dark Workspace Grid</div>
        </div>
      </motion.div>

    </div>
  );
}
