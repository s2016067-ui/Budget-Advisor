import { Transaction, Budget, Alert } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't-1',
    merchant: 'Whole Foods Market',
    category: 'Food & Dining',
    amount: 145.20,
    type: 'expense',
    date: '2023-10-24',
    notes: 'Weekly organic groceries'
  },
  {
    id: 't-2',
    merchant: 'Acme Corp Salary',
    category: 'Income',
    amount: 4100.00,
    type: 'income',
    date: '2023-10-23',
    notes: 'Monthly standard payroll'
  },
  {
    id: 't-3',
    merchant: 'PG&E Utility',
    category: 'Housing & Utilities',
    amount: 95.00,
    type: 'expense',
    date: '2023-10-24',
    notes: 'Electricity bill gas'
  },
  {
    id: 't-4',
    merchant: 'Blue Bottle Coffee',
    category: 'Food & Dining',
    amount: 6.50,
    type: 'expense',
    date: '2023-10-23',
    notes: 'Cortado espresso'
  }
];

export const INITIAL_BUDGETS: Budget[] = [
  {
    category: 'Food & Dining',
    limit: 900.00,
    spent: 850.00
  },
  {
    category: 'Housing & Utilities',
    limit: 1500.00,
    spent: 1500.00
  },
  {
    category: 'Transportation',
    limit: 300.00,
    spent: 120.50
  },
  {
    category: 'Entertainment',
    limit: 600.00,
    spent: 450.00
  },
  {
    category: 'Shopping',
    limit: 150.00,
    spent: 200.00
  },
  {
    category: 'Savings & Others',
    limit: 1050.00,
    spent: 0.00
  }
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'a-1',
    title: 'Food budget exceeded!',
    description: 'You have spent $520 of your $500 monthly budget for Dining & Groceries.',
    type: 'warning',
    time: 'Just now',
    read: false,
    actionLabel: 'Review Budget',
    actionTab: 'Categories'
  },
  {
    id: 'a-2',
    title: 'Rent due in 2 days',
    description: 'Upcoming scheduled transfer of $1,850 to \'Property Management\'.',
    type: 'reminder',
    time: '2 hours ago',
    read: false,
    actionLabel: 'Pay Rent Now',
    actionTab: 'Home'
  },
  {
    id: 'a-3',
    title: 'Savings Goal Reached',
    description: 'Congratulations! You\'ve reached your $5,000 Emergency Fund goal.',
    type: 'success',
    time: 'Yesterday',
    read: false
  },
  {
    id: 'a-4',
    title: 'New Feature: Auto-Categorization',
    description: 'Transactions are now automatically tagged based on vendor history.',
    type: 'info',
    time: 'Mon, 10:00 AM',
    read: true
  }
];

export const CATEGORY_ICONS: Record<string, string> = {
  'Food & Dining': 'Utensils', // restaurant equivalent in lucide
  'Housing & Utilities': 'Home',
  'Transportation': 'Car',
  'Entertainment': 'Tv',
  'Shopping': 'ShoppingBag',
  'Savings & Others': 'TrendingUp',
  'Income': 'TrendingUp',
  'Default': 'CreditCard'
};

export const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': 'bg-emerald-50 text-emerald-600 border-emerald-100',
  'Housing & Utilities': 'bg-teal-50 text-teal-600 border-teal-100',
  'Transportation': 'bg-blue-50 text-blue-600 border-blue-100',
  'Entertainment': 'bg-purple-50 text-purple-600 border-purple-100',
  'Shopping': 'bg-rose-50 text-rose-600 border-rose-100',
  'Savings & Others': 'bg-amber-50 text-amber-600 border-amber-100',
  'Income': 'bg-teal-50 text-teal-600 border-teal-100'
};
