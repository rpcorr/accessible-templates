export interface AccountBalance {
  id: string;
  name: string;
  type: 'chequing' | 'savings' | 'investment';
  balance: number;
}

export interface MonthlyFinancial {
  month: string;
  income: number;
  expenses: number;
}

export interface SpendingCategory {
  label: string;
  value: number;
}

export interface SavingsHistory {
  month: string;
  balance: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
  reviewed: boolean;
}

export interface Budget {
  id: string;
  category: string;
  spent: number;
  limit: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  currentAmount: number;
  targetAmount: number;
  targetDate: string;
}

// Fictional account balances in CAD.
export const accountBalances: AccountBalance[] = [
  {
    id: 'account-1',
    name: 'Everyday Chequing',
    type: 'chequing',
    balance: 4200,
  },
  {
    id: 'account-2',
    name: 'High-Interest Savings',
    type: 'savings',
    balance: 3250,
  },
  {
    id: 'account-3',
    name: 'Investment Account',
    type: 'investment',
    balance: 5000,
  },
];

// Monthly income and expenses for the bar chart.
export const monthlyFinancials: MonthlyFinancial[] = [
  { month: 'June', income: 4200, expenses: 2300 },
  { month: 'July', income: 4350, expenses: 2450 },
  { month: 'August', income: 4200, expenses: 2200 },
  { month: 'September', income: 4500, expenses: 2400 },
  { month: 'October', income: 4400, expenses: 2250 },
  { month: 'November', income: 4500, expenses: 2150 },
];

// November spending breakdown for the donut chart.
export const spendingCategories: SpendingCategory[] = [
  { label: 'Housing', value: 1100 },
  { label: 'Groceries', value: 450 },
  { label: 'Transportation', value: 250 },
  { label: 'Utilities', value: 200 },
  { label: 'Entertainment', value: 150 },
];

// Monthly savings balance for the line chart.
export const savingsHistory: SavingsHistory[] = [
  { month: 'June', balance: 1800 },
  { month: 'July', balance: 2050 },
  { month: 'August', balance: 2300 },
  { month: 'September', balance: 2600 },
  { month: 'October', balance: 2900 },
  { month: 'November', balance: 3250 },
];

// Selected recent transactions.
// These are illustrative examples, not a complete monthly statement.
export const transactions: Transaction[] = [
  {
    id: 'transaction-1',
    date: '2026-11-30',
    description: 'Monthly salary',
    category: 'Income',
    amount: 4500,
    type: 'income',
    reviewed: true,
  },
  {
    id: 'transaction-2',
    date: '2026-11-28',
    description: 'Rent payment',
    category: 'Housing',
    amount: 1100,
    type: 'expense',
    reviewed: true,
  },
  {
    id: 'transaction-3',
    date: '2026-11-26',
    description: 'Grocery store',
    category: 'Groceries',
    amount: 125,
    type: 'expense',
    reviewed: false,
  },
  {
    id: 'transaction-4',
    date: '2026-11-24',
    description: 'Public transit',
    category: 'Transportation',
    amount: 75,
    type: 'expense',
    reviewed: false,
  },
  {
    id: 'transaction-5',
    date: '2026-11-21',
    description: 'Electricity bill',
    category: 'Utilities',
    amount: 95,
    type: 'expense',
    reviewed: true,
  },
  {
    id: 'transaction-6',
    date: '2026-11-18',
    description: 'Restaurant',
    category: 'Entertainment',
    amount: 65,
    type: 'expense',
    reviewed: false,
  },
  {
    id: 'transaction-7',
    date: '2026-11-15',
    description: 'Grocery store',
    category: 'Groceries',
    amount: 110,
    type: 'expense',
    reviewed: true,
  },
];

// November monthly budgets.
export const budgets: Budget[] = [
  {
    id: 'budget-1',
    category: 'Housing',
    spent: 1100,
    limit: 1200,
  },
  {
    id: 'budget-2',
    category: 'Groceries',
    spent: 450,
    limit: 500,
  },
  {
    id: 'budget-3',
    category: 'Transportation',
    spent: 250,
    limit: 300,
  },
  {
    id: 'budget-4',
    category: 'Utilities',
    spent: 200,
    limit: 250,
  },
  {
    id: 'budget-5',
    category: 'Entertainment',
    spent: 150,
    limit: 200,
  },
];

// Primary savings goal.
export const savingsGoals: SavingsGoal[] = [
  {
    id: 'goal-1',
    name: 'Emergency Fund',
    currentAmount: 3250,
    targetAmount: 5000,
    targetDate: '2027-06-30',
  },
];
