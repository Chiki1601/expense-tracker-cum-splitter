export type ExpenseCategory =
  | 'food' | 'travel' | 'utilities' | 'rent' | 'entertainment' | 'other';

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: string;          // ISO string
  paidBy: string;         // Member id
  groupId?: string;       // present if this expense belongs to a split group
  splitAmong?: string[];  // Member ids sharing this expense
}