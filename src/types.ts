export interface Transaction {
  id: string;
  merchant: string;
  category: string; // "Food" | "Transport" | "Shopping" | "Housing" | "Entertainment" | "Income" | etc
  amount: number;
  type: 'expense' | 'income';
  date: string; // ISO string or simple string
  notes?: string;
  isSystem?: boolean;
}

export interface Budget {
  category: string;
  limit: number;
  spent: number;
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  type: 'warning' | 'info' | 'success' | 'reminder';
  time: string;
  read: boolean;
  actionLabel?: string;
  actionTab?: string;
}

export type TabType = 'Home' | 'Categories' | 'Alerts' | 'Settings';
