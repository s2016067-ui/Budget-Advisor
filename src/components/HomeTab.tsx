import React from 'react';
import { Transaction, Budget } from '../types';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Utensils, 
  Home, 
  Car, 
  ShoppingBag, 
  Tv,
  Plus, 
  TrendingUp, 
  DollarSign, 
  ChevronRight,
  Zap,
  Coffee,
  Trash2,
  Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HomeTabProps {
  transactions: Transaction[];
  onOpenAddTransaction: () => void;
  onSetTab: (tab: 'Home' | 'Categories' | 'Alerts' | 'Settings') => void;
  onDeleteTransaction: (id: string) => void;
}

export default function HomeTab({ 
  transactions, 
  onOpenAddTransaction, 
  onSetTab,
  onDeleteTransaction 
}: HomeTabProps) {

  // Dynamic calculations
  const baseIncome = 4100.00; // Mock historical prior income
  const baseExpenses = 3503.30; // Mock historical prior expenses
  const basePool = 8000.00; // Baseline starting assets pool

  // Compute live amounts based on transactions list
  const liveIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const liveExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalIncome = baseIncome + liveIncome;
  const totalExpense = baseExpenses + liveExpense;
  const currentBalance = basePool + totalIncome - totalExpense;

  // Render icons helper
  const getTransactionIcon = (category: string, merchant: string) => {
    const merchantLower = merchant.toLowerCase();
    if (merchantLower.includes('coffee') || merchantLower.includes('starbucks') || merchantLower.includes('blue bottle')) {
      return <Coffee className="w-5 h-5 text-amber-400" />;
    }
    if (merchantLower.includes('utility') || merchantLower.includes('electricity') || merchantLower.includes('pg&e')) {
      return <Zap className="w-5 h-5 text-indigo-400" />;
    }
    if (category === 'Food & Dining') {
      return <Utensils className="w-5 h-5 text-emerald-400" />;
    }
    if (category === 'Housing & Utilities') {
      return <Home className="w-5 h-5 text-teal-400" />;
    }
    if (category === 'Transportation') {
      return <Car className="w-5 h-5 text-blue-400" />;
    }
    if (category === 'Shopping') {
      return <ShoppingBag className="w-5 h-5 text-rose-400" />;
    }
    if (category === 'Entertainment') {
      return <Tv className="w-5 h-5 text-purple-400" />;
    }
    if (category === 'Income' || category === 'Salary') {
      return <TrendingUp className="w-5 h-5 text-emerald-400" />;
    }
    return <DollarSign className="w-5 h-5 text-zinc-400" />;
  };

  const getIconContainerColor = (category: string) => {
    if (category === 'Food & Dining') return 'bg-emerald-500/10 border border-emerald-500/20';
    if (category === 'Housing & Utilities') return 'bg-teal-500/10 border border-teal-500/20';
    if (category === 'Transportation') return 'bg-blue-500/10 border border-blue-500/20';
    if (category === 'Shopping') return 'bg-rose-500/10 border border-rose-500/20';
    if (category === 'Entertainment') return 'bg-purple-500/10 border border-purple-500/20';
    if (category === 'Income') return 'bg-emerald-500/10 border border-emerald-500/20';
    return 'bg-zinc-500/10 border border-zinc-500/20';
  };

  // Build top categories spend sum (limit to top 3)
  const categorySpends: Record<string, { spent: number; limit: number; icon: React.ReactNode }> = {
    'Dining': { 
      spent: 850 + transactions.filter(t => t.category === 'Food & Dining').reduce((sum, t) => sum + t.amount, 0),
      limit: 900,
      icon: <Utensils className="w-4 h-4 text-emerald-400" />
    },
    'Housing': { 
      spent: 1500 + transactions.filter(t => t.category === 'Housing & Utilities').reduce((sum, t) => sum + t.amount, 0),
      limit: 1500,
      icon: <Home className="w-4 h-4 text-teal-400" />
    },
    'Transport': { 
      spent: 120.5 + transactions.filter(t => t.category === 'Transportation').reduce((sum, t) => sum + t.amount, 0),
      limit: 300,
      icon: <Car className="w-4 h-4 text-blue-400" />
    }
  };

  return (
    <div className="flex flex-col space-y-md pb-24">
      
      {/* Current Balance Card - High Premium Bento Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-[#121214] border border-white/10 rounded-[2rem] p-8 overflow-hidden shadow-2xl"
      >
        <div className="absolute right-0 top-0 -mr-6 -mt-6 w-36 h-36 bg-brand-secondary/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-white/45 uppercase tracking-widest block">
            Current Balance
          </span>
          <span className="px-3 py-1 bg-brand-secondary/15 text-brand-on-secondary-container text-[10px] font-bold rounded-full uppercase tracking-wider border border-brand-secondary/35">
            Active Ledger
          </span>
        </div>
        
        <h2 className="text-4xl font-bold tracking-tighter text-white mt-4 flex items-baseline leading-none">
          <span className="text-2xl font-light text-white/40 mr-1">$</span>
          {currentBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>

        {/* Income / Expense Stats */}
        <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
              <ArrowUpRight className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider block">Income</span>
              <span className="text-sm font-semibold text-white mt-0.5 block">
                +${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
              <ArrowDownLeft className="w-5 h-5 text-rose-400" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider block">Expenses</span>
              <span className="text-sm font-semibold text-white mt-0.5 block">
                -${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Top Categories Progress Area - Bento Grid Stat Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-[#121214] border border-white/10 rounded-[2rem] p-6 shadow-lg"
      >
        <div className="flex justify-between items-center mb-5">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Top Categories</p>
          <button 
            onClick={() => onSetTab('Categories')}
            className="text-xs font-semibold text-brand-on-secondary-container flex items-center hover:underline focus:outline-none"
          >
            Review Limits <ChevronRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        <div className="space-y-4">
          {Object.entries(categorySpends).map(([name, cat]) => {
            const pct = Math.min(Math.round((cat.spent / cat.limit) * 100), 100);
            return (
              <div key={name} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                      {cat.icon}
                    </div>
                    <span className="font-semibold text-zinc-200">{name}</span>
                  </div>
                  <span className="text-zinc-300 font-semibold font-mono text-xs">
                    ${cat.spent.toLocaleString('en-US', { maximumFractionDigits: 0 })} <span className="text-white/30 text-[10px]">/ ${cat.limit}</span>
                  </span>
                </div>
                {/* Progress Bar Track */}
                <div className="w-full h-2.5 bg-black rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-brand-secondary transition-all duration-500 rounded-full" 
                    style={{ width: `${pct}%` }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Transactions area */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#121214] border border-white/10 rounded-[2rem] p-6 shadow-lg"
      >
        <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-5">Recent Transactions</h3>
        
        <div className="divide-y divide-white/[0.06]">
          <AnimatePresence initial={false}>
            {transactions.map((t) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="py-3.5 flex justify-between items-center group relative overflow-hidden"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${getIconContainerColor(t.category)}`}>
                    {getTransactionIcon(t.category, t.merchant)}
                  </div>
                  <div>
                    <span className="text-sm font-bold text-zinc-100 block truncate max-w-[200px]">
                      {t.merchant}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-white/45 mt-0.5">
                      <span>{t.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-mono text-[11px]">
                        <Calendar className="w-3 h-3 text-white/20" />
                        {t.date}
                      </span>
                    </div>
                    {t.notes && (
                      <span className="text-xs italic text-white/40 block mt-1">
                        "{t.notes}"
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-sm font-semibold font-mono ${t.type === 'income' ? 'text-emerald-400' : 'text-zinc-200'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  
                  {/* Option to delete dynamically logged transactions */}
                  <button 
                    onClick={() => onDeleteTransaction(t.id)}
                    className="text-white/30 hover:text-rose-450 p-1 rounded-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                    title="Delete Transaction"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {transactions.length === 0 && (
            <div className="py-8 text-center text-white/30">
              No transactions listed. Click '+' to log your first transaction!
            </div>
          )}
        </div>

        <div className="mt-5 pt-4 text-center border-t border-white/[0.06]">
          <button 
            onClick={() => onSetTab('Categories')}
            className="inline-block text-xs font-semibold text-brand-on-secondary-container underline"
          >
            See all details in Categories
          </button>
        </div>
      </motion.div>

      {/* FAB Floating Action Button */}
      <div className="fixed bottom-24 right-6 z-20">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenAddTransaction}
          className="w-14 h-14 rounded-[1.25rem] bg-brand-secondary text-white flex items-center justify-center shadow-lg hover:bg-indigo-600 transition-colors cursor-pointer focus:outline-none border-0"
          id="btn-add-transaction"
        >
          <Plus className="w-7 h-7" />
        </motion.button>
      </div>
      
    </div>
  );
}
