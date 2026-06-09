import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Settings as SettingsIcon, 
  LayoutGrid, 
  PieChart, 
  User,
  Activity,
  Receipt,
  X,
  CreditCard,
  Menu,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Models & initial datasets
import { Transaction, Budget, Alert, TabType } from './types';
import { 
  INITIAL_TRANSACTIONS, 
  INITIAL_BUDGETS, 
  INITIAL_ALERTS 
} from './data';

// Modular Tab views
import HomeTab from './components/HomeTab';
import CategoriesTab from './components/CategoriesTab';
import AlertsTab from './components/AlertsTab';
import SettingsTab from './components/SettingsTab';
import NewTransactionModal from './components/NewTransactionModal';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<TabType>('Home');
  const [isAddTxOpen, setIsAddTxOpen] = useState(false);

  // Core Data Lists with persistent fallback to localStorage
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('ba_transactions_v1');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [budgets, setBudgets] = useState<Budget[]>(() => {
    const saved = localStorage.getItem('ba_budgets_v1');
    return saved ? JSON.parse(saved) : INITIAL_BUDGETS;
  });

  const [alerts, setAlerts] = useState<Alert[]>(() => {
    const saved = localStorage.getItem('ba_alerts_v1');
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  const [baseStartingPool, setBaseStartingPool] = useState<number>(() => {
    const saved = localStorage.getItem('ba_base_pool_v1');
    return saved ? parseFloat(saved) : 8000;
  });

  // Sync back to storage
  useEffect(() => {
    localStorage.setItem('ba_transactions_v1', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('ba_budgets_v1', JSON.stringify(budgets));
  }, [budgets]);

  useEffect(() => {
    localStorage.setItem('ba_alerts_v1', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('ba_base_pool_v1', baseStartingPool.toString());
  }, [baseStartingPool]);

  // Actions
  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'isSystem'>) => {
    const generatedId = `tx-added-${Date.now()}`;
    const txComple: Transaction = {
      ...newTx,
      id: generatedId
    };

    const updatedTxs = [txComple, ...transactions];
    setTransactions(updatedTxs);

    // Dynamic warning alert evaluator if it's an expense
    if (newTx.type === 'expense') {
      // Find the corresponding budget
      const targetCategory = newTx.category;
      
      // Calculate new total spent for that category
      // 1. Initial seeded spent values from screenshot setup
      let initialSeededSpent = 0;
      if (targetCategory === 'Food & Dining') initialSeededSpent = 850.00;
      else if (targetCategory === 'Housing & Utilities') initialSeededSpent = 1500.00;
      else if (targetCategory === 'Transportation') initialSeededSpent = 120.50;
      else if (targetCategory === 'Entertainment') initialSeededSpent = 450.00;
      else if (targetCategory === 'Shopping') initialSeededSpent = 200.00;

      // 2. Sum new added transactions
      const liveSpend = updatedTxs
        .filter(t => t.category === targetCategory && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      const totalSpentForCategory = initialSeededSpent + liveSpend;
      
      const budgetObj = budgets.find(b => b.category === targetCategory);
      if (budgetObj && totalSpentForCategory > budgetObj.limit) {
        // Create an alert immediately!
        const alertId = `al-added-${Date.now()}`;
        const newAlert: Alert = {
          id: alertId,
          title: `${targetCategory} budget limit exceeded!`,
          description: `Warning: You have spent $${totalSpentForCategory.toFixed(2)} of your $${budgetObj.limit.toFixed(0)} monthly limit inside '${targetCategory}'.`,
          type: 'warning',
          time: 'Just now',
          read: false,
          actionLabel: 'Review Budget',
          actionTab: 'Categories'
        };
        setAlerts(prev => [newAlert, ...prev]);
      }
    }
  };

  const handleDeleteTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
  };

  const handleUpdateBudgetLimit = (categoryName: string, newLimit: number) => {
    const updated = budgets.map(b => {
      if (b.category === categoryName) {
        return { ...b, limit: newLimit };
      }
      return b;
    });
    setBudgets(updated);
  };

  const handleMarkAllAsRead = () => {
    const updated = alerts.map(a => ({ ...a, read: true }));
    setAlerts(updated);
  };

  const handleDismissAlert = (id: string) => {
    const updated = alerts.filter(a => a.id !== id);
    setAlerts(updated);
  };

  const handleAlertActionClick = (alert: Alert) => {
    // Switch to category page or dismiss action
    if (alert.actionTab === 'Categories') {
      setActiveTab('Categories');
    } else if (alert.actionTab === 'Home') {
      setActiveTab('Home');
    }
    // Automatically mark the alert as read when clicked
    setAlerts(prev => prev.map(a => a.id === alert.id ? { ...a, read: true } : a));
  };

  const handleResetAllData = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(INITIAL_BUDGETS);
    setAlerts(INITIAL_ALERTS);
    setBaseStartingPool(8000.00);
    localStorage.clear();
  };

  // Compute unread alert notifications count to render beautiful badge
  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  return (
    <div className="min-h-screen bg-brand-background text-brand-on-surface flex flex-col antialiased">
      
      {/* Top Header Section compatible for both mobile views and desktop layouts */}
      <header className="sticky top-0 z-30 w-full h-16 bg-[#0c0c0e]/95 backdrop-blur-md border-b border-white/5 px-4 md:px-8 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          {/* Logo badge with Indigo design accent */}
          <div className="w-10 h-10 rounded-xl bg-brand-secondary/20 border border-brand-secondary/45 flex items-center justify-center text-white shadow-sm shrink-0">
            <Receipt className="w-5 h-5 text-brand-on-secondary-container" />
          </div>
          <div>
            <h1 className="text-sm font-bold font-sans text-brand-primary leading-tight tracking-tight flex items-center gap-1.5">
              Budget Advisor <span className="px-1.5 py-0.5 bg-brand-secondary/15 text-brand-on-secondary-container text-[8px] rounded-full uppercase font-mono border border-brand-secondary/20">Aura</span>
            </h1>
            <span className="text-[9px] font-bold font-mono text-brand-on-surface-variant tracking-wider uppercase block">
              Proton Ledger
            </span>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-2">
          {/* Alert shortcut bell */}
          <button 
            onClick={() => setActiveTab('Alerts')}
            className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:bg-white/5 transition-colors relative cursor-pointer"
            title="Notification alerts"
          >
            <Bell className="w-4 h-4 text-brand-on-surface-variant" />
            {unreadAlertsCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-brand-secondary text-white font-mono text-[9px] rounded-full flex items-center justify-center font-bold">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {/* Quick Settings shortcut */}
          <button 
            onClick={() => setActiveTab('Settings')}
            className={`w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:bg-white/5 transition-colors cursor-pointer ${activeTab === 'Settings' ? 'bg-white/5 ring-1 ring-brand-secondary/40' : ''}`}
            title="System parameters config"
          >
            <SettingsIcon className="w-4 h-4 text-brand-on-surface-variant" />
          </button>
        </div>
      </header>

      {/* Main Container Stage */}
      <main className="flex-1 w-full max-w-lg mx-auto px-4 pt-6 pb-28 md:pb-24">
        <AnimatePresence mode="wait">
          {activeTab === 'Home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomeTab 
                transactions={transactions}
                onOpenAddTransaction={() => setIsAddTxOpen(true)}
                onSetTab={setActiveTab}
                onDeleteTransaction={handleDeleteTransaction}
              />
            </motion.div>
          )}

          {activeTab === 'Categories' && (
            <motion.div
              key="categories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="pb-3 pt-1">
                <h2 className="text-2xl font-bold tracking-tight text-brand-primary">Categories</h2>
                <p className="text-sm text-brand-on-surface-variant mt-1">
                  Track and adjust your monthly spending limits.
                </p>
              </div>
              <CategoriesTab 
                budgets={budgets}
                transactions={transactions}
                onUpdateBudgetLimit={handleUpdateBudgetLimit}
              />
            </motion.div>
          )}

          {activeTab === 'Alerts' && (
            <motion.div
              key="alerts"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AlertsTab 
                alerts={alerts}
                onSetTab={setActiveTab}
                onMarkAllAsRead={handleMarkAllAsRead}
                onDismissAlert={handleDismissAlert}
                onActionClick={handleAlertActionClick}
              />
            </motion.div>
          )}

          {activeTab === 'Settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SettingsTab 
                onResetAllData={handleResetAllData}
                baseStartingPool={baseStartingPool}
                onSetBaseStartingPool={setBaseStartingPool}
                userEmail="frankielcm0314@gmail.com"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Tab Bar Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0c0c0e]/95 backdrop-blur-md border-t border-white/5 py-2 px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.4)]">
        <div className="max-w-md mx-auto flex justify-between items-center">
          
          {/* Tab Button Home */}
          <button 
            onClick={() => setActiveTab('Home')}
            className="flex-1 flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer border-none bg-transparent"
          >
            <div className={`w-14 py-1 rounded-full flex items-center justify-center transition-all ${activeTab === 'Home' ? 'bg-brand-secondary-container text-brand-on-secondary-container' : 'text-brand-on-surface-variant hover:text-brand-primary'}`}>
              <LayoutGrid className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold ${activeTab === 'Home' ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`}>
              Home
            </span>
          </button>

          {/* Tab Button Categories */}
          <button 
            onClick={() => setActiveTab('Categories')}
            className="flex-1 flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer border-none bg-transparent"
          >
            <div className={`w-14 py-1 rounded-full flex items-center justify-center transition-all ${activeTab === 'Categories' ? 'bg-brand-secondary-container text-brand-on-secondary-container' : 'text-brand-on-surface-variant hover:text-brand-primary'}`}>
              <PieChart className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold ${activeTab === 'Categories' ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`}>
              Categories
            </span>
          </button>

          {/* Tab Button Alerts */}
          <button 
            onClick={() => setActiveTab('Alerts')}
            className="flex-1 flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer border-none bg-transparent relative"
          >
            <div className={`w-14 py-1 rounded-full flex items-center justify-center transition-all ${activeTab === 'Alerts' ? 'bg-brand-secondary-container text-brand-on-secondary-container' : 'text-brand-on-surface-variant hover:text-brand-primary'}`}>
              <Bell className="w-5 h-5" />
            </div>
            {unreadAlertsCount > 0 && (
              <span className="absolute top-[3px] right-[26%] w-2 h-2 bg-brand-secondary rounded-full pointer-events-none" />
            )}
            <span className={`text-[10px] font-bold ${activeTab === 'Alerts' ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`}>
              Alerts
            </span>
          </button>

          {/* Tab Button Settings */}
          <button 
            onClick={() => setActiveTab('Settings')}
            className="flex-1 flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer border-none bg-transparent"
          >
            <div className={`w-14 py-1 rounded-full flex items-center justify-center transition-all ${activeTab === 'Settings' ? 'bg-brand-secondary-container text-brand-on-secondary-container' : 'text-brand-on-surface-variant hover:text-brand-primary'}`}>
              <User className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-bold ${activeTab === 'Settings' ? 'text-brand-primary' : 'text-brand-on-surface-variant'}`}>
              Settings
            </span>
          </button>

        </div>
      </nav>

      {/* Slide-over New Transaction custom Keypad Overlay */}
      <AnimatePresence>
        {isAddTxOpen && (
          <NewTransactionModal 
            onClose={() => setIsAddTxOpen(false)}
            onSave={handleAddTransaction}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
