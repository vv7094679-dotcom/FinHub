import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Transaction } from '../types';

export type UserRole = 'viewer' | 'admin';

interface DashboardContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  editTransaction: (id: string, transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
  exportTransactions: (format: 'csv' | 'json') => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

const defaultTransactions: Transaction[] = [
  {
    id: '1',
    date: new Date('2026-04-02'),
    description: 'Salary Deposit',
    amount: 5000,
    type: 'income',
    category: 'Salary',
    account: '1',
  },
  {
    id: '2',
    date: new Date('2026-04-01'),
    description: 'Grocery Shopping',
    amount: 125.50,
    type: 'expense',
    category: 'Food & Dining',
    account: '1',
  },
  {
    id: '3',
    date: new Date('2026-03-31'),
    description: 'Electric Bill',
    amount: 89.99,
    type: 'expense',
    category: 'Utilities',
    account: '1',
  },
  {
    id: '4',
    date: new Date('2026-03-30'),
    description: 'Gas Station',
    amount: 45.00,
    type: 'expense',
    category: 'Transportation',
    account: '1',
  },
  {
    id: '5',
    date: new Date('2026-03-29'),
    description: 'Netflix Subscription',
    amount: 15.99,
    type: 'expense',
    category: 'Entertainment',
    account: '1',
  },
  {
    id: '6',
    date: new Date('2026-03-28'),
    description: 'Restaurant',
    amount: 62.50,
    type: 'expense',
    category: 'Food & Dining',
    account: '1',
  },
  {
    id: '7',
    date: new Date('2026-03-27'),
    description: 'Freelance Project',
    amount: 1500,
    type: 'income',
    category: 'Other Income',
    account: '1',
  },
  {
    id: '8',
    date: new Date('2026-03-26'),
    description: 'Gym Membership',
    amount: 50.00,
    type: 'expense',
    category: 'Health & Fitness',
    account: '1',
  },
];

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole>('viewer');
  const [darkMode, setDarkModeState] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [transactionsData, setTransactionsData] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((t: any) => ({ ...t, date: new Date(t.date) }));
    }
    return defaultTransactions;
  });

  // Persist transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactionsData));
  }, [transactionsData]);

  // Apply dark mode to document
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [darkMode]);

  const setDarkMode = (mode: boolean) => {
    setDarkModeState(mode);
  };

  const addTransaction = (transaction: Transaction) => {
    setTransactionsData([transaction, ...transactionsData]);
  };

  const editTransaction = (id: string, updatedTransaction: Transaction) => {
    setTransactionsData(transactionsData.map((t) => (t.id === id ? updatedTransaction : t)));
  };

  const deleteTransaction = (id: string) => {
    setTransactionsData(transactionsData.filter((t) => t.id !== id));
  };

  const exportTransactions = (format: 'csv' | 'json') => {
    if (format === 'csv') {
      const headers = ['Date', 'Description', 'Amount', 'Type', 'Category'];
      const rows = transactionsData.map((t) => [
        t.date.toLocaleDateString(),
        t.description,
        t.amount.toString(),
        t.type,
        t.category,
      ]);
      const csvContent = [headers, ...rows].map((r) => r.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transactions-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
    } else {
      const jsonContent = JSON.stringify(transactionsData, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transactions-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
    }
  };

  return (
    <DashboardContext.Provider
      value={{
        userRole,
        setUserRole,
        transactions: transactionsData,
        addTransaction,
        editTransaction,
        deleteTransaction,
        darkMode,
        setDarkMode,
        exportTransactions,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
}
