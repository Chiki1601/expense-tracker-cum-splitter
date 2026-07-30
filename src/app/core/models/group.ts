import { Member } from './member';

export interface ExpenseGroup {
  id: string;
  name: string;
  members: Member[];
  createdAt: string;
}

export interface Balance {
  memberId: string;
  netAmount: number; // positive = owed to them, negative = they owe
}

export interface Settlement {
  from: string;   // member id who pays
  to: string;     // member id who receives
  amount: number;
}