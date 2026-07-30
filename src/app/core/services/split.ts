import { Injectable } from '@angular/core';
import { Balance, Settlement } from '../models/group';
import { Expense } from '../models/expense';

@Injectable({ providedIn: 'root' })
export class SplitService {
  /** Net balance per member for a given set of expenses (equal split among splitAmong). */
  computeBalances(expenses: Expense[]): Balance[] {
    const net = new Map<string, number>();

    for (const e of expenses) {
      const participants = e.splitAmong?.length ? e.splitAmong : [e.paidBy];
      const share = e.amount / participants.length;

      net.set(e.paidBy, (net.get(e.paidBy) ?? 0) + e.amount);
      for (const memberId of participants) {
        net.set(memberId, (net.get(memberId) ?? 0) - share);
      }
    }

    return Array.from(net.entries()).map(([memberId, netAmount]) => ({
      memberId,
      netAmount: Math.round(netAmount * 100) / 100,
    }));
  }

  /** Greedy settle-up: minimizes number of transactions. */
  simplifySettlements(balances: Balance[]): Settlement[] {
    const debtors = balances.filter(b => b.netAmount < 0)
      .map(b => ({ ...b })).sort((a, b) => a.netAmount - b.netAmount);
    const creditors = balances.filter(b => b.netAmount > 0)
      .map(b => ({ ...b })).sort((a, b) => b.netAmount - a.netAmount);

    const settlements: Settlement[] = [];
    let i = 0, j = 0;

    while (i < debtors.length && j < creditors.length) {
      const debtor = debtors[i];
      const creditor = creditors[j];
      const amount = Math.min(-debtor.netAmount, creditor.netAmount);

      if (amount > 0.01) {
        settlements.push({
          from: debtor.memberId,
          to: creditor.memberId,
          amount: Math.round(amount * 100) / 100,
        });
      }

      debtor.netAmount += amount;
      creditor.netAmount -= amount;

      if (Math.abs(debtor.netAmount) < 0.01) i++;
      if (Math.abs(creditor.netAmount) < 0.01) j++;
    }

    return settlements;
  }
}