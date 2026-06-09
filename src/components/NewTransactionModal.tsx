import React, { useState } from 'react';
import { 
  X, 
  Utensils, 
  Car, 
  ShoppingBag, 
  Home, 
  Tv, 
  TrendingUp, 
  Calendar, 
  Edit3, 
  Check, 
  ArrowLeft,
  ChevronRight,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { Transaction } from '../types';

interface NewTransactionModalProps {
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, 'id' | 'isSystem'>) => void;
}

const CATEGORIES_MAPPING = [
  { name: 'Food & Dining', label: 'Food', icon: <Utensils className="w-5 h-5" />, color: '#10b981' },
  { name: 'Transportation', label: 'Transport', icon: <Car className="w-5 h-5" />, color: '#3b82f6' },
  { name: 'Shopping', label: 'Shopping', icon: <ShoppingBag className="w-5 h-5" />, color: '#ec4899' },
  { name: 'Housing & Utilities', label: 'Housing', icon: <Home className="w-5 h-5" />, color: '#0d9488' },
  { name: 'Entertainment', label: 'Entertainment', icon: <Tv className="w-5 h-5" />, color: '#a855f7' }
];

export default function NewTransactionModal({ onClose, onSave }: NewTransactionModalProps) {
  // Keypad & display state
  const [currentAmount, setCurrentAmount] = useState('0');
  const [hasDecimal, setHasDecimal] = useState(false);
  const [mode, setMode] = useState<'expense' | 'income'>('expense');
  const [selectedCategory, setSelectedCategory] = useState<string>('Food & Dining');
  const [notes, setNotes] = useState('');
  const [dateStr, setDateStr] = useState('Today, Oct 24');

  // Digit key press actions
  const appendDigit = (digit: string) => {
    if (currentAmount === '0' && digit !== '0') {
      setCurrentAmount(digit);
    } else if (currentAmount !== '0') {
      // Prevent more than 2 decimal places
      if (hasDecimal) {
        const parts = currentAmount.split('.');
        const decimals = parts[1];
        if (decimals && decimals.length >= 2) return;
      }
      // Max digit limits
      if (currentAmount.replace(/[.,]/g, '').length < 9) {
        setCurrentAmount(prev => prev + digit);
      }
    } else if (digit === '0') {
      return;
    }
  };

  const appendDecimal = () => {
    if (!hasDecimal) {
      setCurrentAmount(prev => prev + '.');
      setHasDecimal(true);
    }
  };

  const deleteDigit = () => {
    if (currentAmount.length > 1) {
      const last = currentAmount.slice(-1);
      if (last === '.') setHasDecimal(false);
      setCurrentAmount(prev => prev.slice(0, -1));
    } else {
      setCurrentAmount('0');
      setHasDecimal(false);
    }
  };

  const handleSave = () => {
    const val = parseFloat(currentAmount);
    if (val <= 0 || isNaN(val)) {
      alert('Please enter a valid amount greater than zero.');
      return;
    }

    const targetDate = dateStr.includes('Oct 24') ? '2023-10-24' : '2023-10-25';

    onSave({
      merchant: notes.trim() || (mode === 'income' ? 'Received Funds' : `Expense: ${selectedCategory.split(' ')[0]}`),
      category: mode === 'income' ? 'Income' : selectedCategory,
      amount: val,
      type: mode,
      date: targetDate,
      notes: notes.trim() || undefined
    });
    
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      className="fixed inset-0 bg-brand-background z-50 flex flex-col h-full overflow-hidden"
    >
      {/* Top Header */}
      <header className="w-full h-16 flex justify-between items-center px-6 bg-[#0c0c0e]/95 backdrop-blur-md border-b border-white/5 shrink-0">
        <button 
          onClick={onClose}
          aria-label="Close" 
          className="w-10 h-10 flex items-center justify-center text-white/45 hover:bg-white/5 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <h1 className="text-sm font-bold text-white tracking-wide uppercase font-sans">New Transaction</h1>
        <div className="w-10" />
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-md mx-auto flex flex-col h-full overflow-hidden">
        
        {/* Sliding toggle button */}
        <div className="px-6 pt-6 pb-4 shrink-0">
          <div className="flex bg-[#121214] border border-white/5 rounded-2xl p-1 w-full relative">
            
            {/* Animated background chip indicator */}
            <div 
              className="absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] bg-brand-secondary/25 rounded-xl transition-transform duration-200 ease-in-out border border-brand-secondary/45" 
              style={{
                transform: mode === 'income' ? 'translateX(100%)' : 'translateX(0)'
              }}
            />

            <button 
              className={`flex-1 py-2 text-center relative z-10 text-xs font-bold transition-colors cursor-pointer border-0 bg-transparent ${mode === 'expense' ? 'text-white' : 'text-white/40'}`} 
              onClick={() => {
                setMode('expense');
                setSelectedCategory('Food & Dining');
              }}
            >
              Expense
            </button>
            <button 
              className={`flex-1 py-2 text-center relative z-10 text-xs font-bold transition-colors cursor-pointer border-0 bg-transparent ${mode === 'income' ? 'text-white' : 'text-white/40'}`} 
              onClick={() => {
                setMode('income');
                setSelectedCategory('Income');
              }}
            >
              Income
            </button>
          </div>
        </div>

        {/* Amount Display area */}
        <div className="px-6 py-4 flex flex-col items-center justify-center shrink-0 min-h-[100px]">
          <span className="text-2xl font-bold text-white/30 leading-none mb-1">
            {mode === 'expense' ? '-' : '+'}
          </span>
          <div className="flex items-baseline text-white">
            <span className="text-2xl font-light text-white/45 mr-1 font-mono">$</span>
            <span className="text-5xl font-bold tracking-tighter font-mono">{currentAmount}</span>
          </div>
        </div>

        {/* Scrollable category selection and text fields */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-6 space-y-6">
          
          {/* Categories Horizontal scrolling slider */}
          {mode === 'expense' && (
            <div className="px-6">
              <h2 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3.5 font-mono">
                Category
              </h2>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x">
                {CATEGORIES_MAPPING.map((cat) => {
                  const isSelected = selectedCategory === cat.name;
                  return (
                    <div 
                      key={cat.name} 
                      onClick={() => setSelectedCategory(cat.name)}
                      className="snap-start flex flex-col items-center gap-2 cursor-pointer group min-w-[72px]"
                    >
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-200 group-active:scale-95 ${isSelected ? 'bg-brand-secondary-container text-brand-on-secondary-container border border-brand-secondary/45 ring-2 ring-brand-secondary/40' : 'bg-[#121214] border border-white/5 text-white/40'}`}>
                        {cat.icon}
                      </div>
                      <span className={`text-[11px] font-bold ${isSelected ? 'text-white' : 'text-white/40'}`}>
                        {cat.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Date & Optional notes form fields */}
          <div className="px-6 space-y-4">
            
            {/* Date Input Card */}
            <div className="relative group">
              <div className="flex items-center gap-4 p-4 bg-[#121214] border border-white/10 rounded-2xl focus-within:border-brand-secondary transition-all">
                <Calendar className="w-5 h-5 text-white/45 shrink-0" />
                <div className="flex flex-col flex-1">
                  <span className="text-[10px] uppercase font-bold text-white/35 tracking-wider font-mono">Date</span>
                  
                  <select 
                    value={dateStr} 
                    onChange={(e) => setDateStr(e.target.value)}
                    className="bg-transparent border-none p-0 text-sm font-semibold text-white focus:ring-0 cursor-pointer outline-none mt-1"
                  >
                    <option value="Today, Oct 24">Today, Oct 24</option>
                    <option value="Yesterday, Oct 23">Yesterday, Oct 23</option>
                    <option value="Tomorrow, Oct 25">Tomorrow, Oct 25</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Note input custom card */}
            <div className="relative group">
              <div className="flex items-start gap-4 p-4 bg-[#121214] border border-white/10 rounded-2xl focus-within:border-brand-secondary transition-all">
                <Edit3 className="w-5 h-5 text-white/45 mt-1 shrink-0" />
                <div className="flex flex-col w-full">
                  <label htmlFor="modal-notes" className="text-[10px] uppercase font-bold text-white/35 tracking-wider font-mono mb-1">
                    Notes (Optional)
                  </label>
                  <input 
                    id="modal-notes"
                    className="w-full bg-transparent border-0 p-0 text-sm font-semibold text-white focus:ring-0 placeholder:text-white/20 focus:outline-none" 
                    placeholder="Add description... (e.g. Starbucks)" 
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Keypad selector and Action Save button docking at bottom */}
        <div className="bg-[#0c0c0e] border-t border-white/5 px-6 py-4 shrink-0 rounded-t-3xl shadow-[0_-4px_12px_rgba(0,0,0,0.4)]">
          
          <div className="grid grid-cols-3 gap-y-2 gap-x-4 mb-4">
            
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button 
                key={digit}
                type="button"
                className="h-12 rounded-xl bg-[#121214] border border-white/5 hover:bg-white/[0.04] active:scale-95 text-base font-bold text-white transition-all flex items-center justify-center cursor-pointer" 
                onClick={() => appendDigit(digit)}
              >
                {digit}
              </button>
            ))}

            {/* Decimal point */}
            <button 
              type="button"
              className="h-12 rounded-xl bg-[#121214] border border-white/5 hover:bg-white/[0.04] active:scale-95 text-base font-bold text-white transition-all flex items-center justify-center cursor-pointer font-mono" 
              onClick={appendDecimal}
            >
              .
            </button>

            {/* Zero */}
            <button 
              type="button"
              className="h-12 rounded-xl bg-[#121214] border border-white/5 hover:bg-white/[0.04] active:scale-95 text-base font-bold text-white transition-all flex items-center justify-center cursor-pointer" 
              onClick={() => appendDigit('0')}
            >
              0
            </button>

            {/* Backspace Icon key */}
            <button 
              type="button"
              aria-label="Backspace" 
              className="h-12 rounded-xl bg-[#121214] border border-white/5 hover:bg-white/[0.04] active:scale-95 text-white transition-all flex items-center justify-center cursor-pointer" 
              onClick={deleteDigit}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Large prominent Save Action bar */}
          <button 
            onClick={handleSave}
            className="w-full h-14 rounded-2xl bg-brand-secondary text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 active:scale-[0.98] transition-transform hover:bg-indigo-600 cursor-pointer border-0"
          >
            <span>Save Transaction</span>
            <Check className="w-5 h-5" />
          </button>
        </div>

      </main>
    </motion.div>
  );
}
