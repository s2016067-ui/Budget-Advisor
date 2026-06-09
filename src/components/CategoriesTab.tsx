import React, { useState } from 'react';
import { Budget, Transaction } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Utensils, 
  Home, 
  Car, 
  Tv, 
  ShoppingBag, 
  TrendingUp,
  AlertCircle,
  TrendingDown,
  Edit2,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';

interface CategoriesTabProps {
  budgets: Budget[];
  transactions: Transaction[];
  onUpdateBudgetLimit: (category: string, newLimit: number) => void;
}

const MONTHS = [
  'October 2023',
  'November 2023',
  'December 2023',
  'January 2024',
  'February 2024',
  'March 2024'
];

export default function CategoriesTab({ 
  budgets, 
  transactions, 
  onUpdateBudgetLimit 
}: CategoriesTabProps) {
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<string>('');

  // Move between months
  const handlePrevMonth = () => {
    setSelectedMonthIndex(prev => (prev === 0 ? MONTHS.length - 1 : prev - 1));
  };

  const handleNextMonth = () => {
    setSelectedMonthIndex(prev => (prev === MONTHS.length - 1 ? 0 : prev + 1));
  };

  // Get spent list aggregated across both seed base and new transactions
  const computeCategorySpent = (categoryName: string) => {
    // Initial seeded spent from screenshots
    let baseSpent = 0;
    if (categoryName === 'Food & Dining') baseSpent = 850.00;
    else if (categoryName === 'Housing & Utilities') baseSpent = 1500.00;
    else if (categoryName === 'Transportation') baseSpent = 120.50;
    else if (categoryName === 'Entertainment') baseSpent = 450.00;
    else if (categoryName === 'Shopping') baseSpent = 200.00;
    else if (categoryName === 'Savings & Others') baseSpent = 0.00;

    // Filter and add live transactions
    const liveSpent = transactions
      .filter(t => t.category === categoryName && t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return baseSpent + liveSpent;
  };

  // Compute live budget summary metrics
  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0); // Seed sum is $4,500.00
  const totalSpent = budgets.reduce((sum, b) => sum + computeCategorySpent(b.category), 0);
  const totalRemaining = totalBudget - totalSpent;

  // Render icons corresponding to categories
  const getCategoryIcon = (category: string) => {
    if (category === 'Food & Dining') {
      return <Utensils className="w-5 h-5 text-emerald-400" />;
    }
    if (category === 'Housing & Utilities') {
      return <Home className="w-5 h-5 text-teal-400" />;
    }
    if (category === 'Transportation') {
      return <Car className="w-5 h-5 text-blue-400" />;
    }
    if (category === 'Entertainment') {
      return <Tv className="w-5 h-5 text-purple-400" />;
    }
    if (category === 'Shopping') {
      return <ShoppingBag className="w-5 h-5 text-rose-400" />;
    }
    return <TrendingUp className="w-5 h-5 text-amber-400" />;
  };

  const getPercentageColor = (pct: number) => {
    if (pct > 100) return 'text-brand-error';
    if (pct >= 90) return 'text-brand-error';
    return 'text-white/45';
  };

  const getProgressBarColor = (pct: number) => {
    if (pct > 100) return 'bg-brand-error';
    if (pct >= 90) return 'bg-brand-error';
    return 'bg-brand-secondary'; 
  };

  const startEdit = (category: string, currentLimit: number) => {
    setEditingCategory(category);
    setEditingValue(currentLimit.toString());
  };

  const saveEdit = (category: string) => {
    const val = parseFloat(editingValue);
    if (!isNaN(val) && val >= 0) {
      onUpdateBudgetLimit(category, val);
    }
    setEditingCategory(null);
  };

  return (
    <div className="flex flex-col space-y-md pb-24">
      {/* Date Toggle Header Picker */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-4 bg-[#121214] border border-white/10 rounded-2xl shadow-sm"
      >
        <button 
          onClick={handlePrevMonth}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-bold text-white text-sm tracking-wider font-mono">
          {MONTHS[selectedMonthIndex].toUpperCase()}
        </span>
        <button 
          onClick={handleNextMonth}
          className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </motion.div>

      {/* Main Stats Tonal cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {/* TOTAL BUDGET Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05 }}
          className="bg-[#121214] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold text-white/40">
            Total Budget
          </span>
          <span className="text-xl font-bold text-white mt-1.5 font-mono">
            ${totalBudget.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </motion.div>

        {/* TOTAL SPENT Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-[#121214] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold text-white/40">
            Total Spent
          </span>
          <span className="text-xl font-bold text-white mt-1.5 font-mono">
            ${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </motion.div>

        {/* REMAINING Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="bg-[#121214] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold text-white/40">
            Remaining
          </span>
          <span className={`text-xl font-bold mt-1.5 font-mono ${totalRemaining < 0 ? 'text-brand-error' : 'text-brand-on-secondary-container'}`}>
            ${totalRemaining.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </motion.div>
      </div>

      {/* Individual Categories Spending Limits Cards */}
      <div className="space-y-4 pt-2">
        {budgets.map((b, index) => {
          const spent = computeCategorySpent(b.category);
          const rawPct = b.limit > 0 ? (spent / b.limit) * 100 : 0;
          const pct = Math.round(rawPct);
          const left = b.limit - spent;

          return (
            <motion.div 
              key={b.category}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.04 }}
              className={`bg-[#121214] border ${pct > 100 ? 'border-red-500/25 bg-red-500/[0.02]' : 'border-white/10'} rounded-[1.75rem] p-6 shadow-sm`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5">
                    {getCategoryIcon(b.category)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-100">
                      {b.category}
                    </h4>
                    <span className="text-xs text-white/45 font-mono block mt-0.5">
                      {pct}% Used
                    </span>
                  </div>
                </div>

                {/* Edit & Limit Control */}
                <div className="text-right">
                  {editingCategory === b.category ? (
                    <div className="flex items-center gap-2 bg-black border border-white/10 rounded-lg p-1">
                      <span className="text-xs font-mono text-white/40 ml-1">$</span>
                      <input 
                        type="number"
                        className="w-16 text-xs font-mono font-bold text-center text-white bg-transparent outline-none focus:ring-0 border-none"
                        value={editingValue}
                        onChange={(e) => setEditingValue(e.target.value)}
                        autoFocus
                      />
                      <button 
                        onClick={() => saveEdit(b.category)}
                        className="p-1 rounded-md bg-brand-secondary text-white hover:bg-brand-secondary/85 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="group flex flex-col items-end">
                      <span className="text-sm font-bold text-white font-mono block">
                        ${spent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-xs text-white/40 font-mono">
                          of ${b.limit.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                        </span>
                        <button 
                          onClick={() => startEdit(b.category, b.limit)}
                          className="opacity-0 group-hover:opacity-100 p-0.5 focus:opacity-100 text-white/30 hover:text-brand-on-secondary-container transition-opacity cursor-pointer"
                          title="Adjust Limit"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress bar container */}
              <div className="w-full h-2.5 bg-black rounded-full overflow-hidden mb-4 border border-white/5">
                <div 
                  className={`h-full ${getProgressBarColor(rawPct)} transition-all duration-500 rounded-full`} 
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>

              {/* Sub status details footer */}
              <div className="flex justify-between items-center text-xs">
                <span className={`font-semibold font-mono ${getPercentageColor(rawPct)} flex items-center gap-1`}>
                  {pct > 100 ? (
                    <>
                      <AlertCircle className="w-3.5 h-3.5 text-brand-error" />
                      {pct}% Used (Over Limit)
                    </>
                  ) : `${pct}% Used`}
                </span>
                
                <span className="text-white/45 font-mono font-medium">
                  {left < 0 ? (
                    <span className="text-brand-on-error-container">
                      -${Math.abs(left).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} over
                    </span>
                  ) : (
                    <span>
                      ${left.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} left
                    </span>
                  )}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
