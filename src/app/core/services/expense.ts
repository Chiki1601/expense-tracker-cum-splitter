import { Injectable, signal, computed } from '@angular/core';
import { Expense } from '../models/expense';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private readonly _expenses = signal<Expense[]>(this.loadFromStorage());

  readonly expenses = this._expenses.asReadonly();

  readonly total = computed(() =>
    this._expenses().reduce((sum, e) => sum + e.amount, 0)
  );

  readonly byCategory = computed(() => {
    const map = new Map<string, number>();
    for (const e of this._expenses()) {
      map.set(e.category, (map.get(e.category) ?? 0) + e.amount);
    }
    return map;
  });

  add(expense: Omit<Expense, 'id'>): void {
    const newExpense: Expense = { ...expense, id: crypto.randomUUID() };
    this._expenses.update(list => [...list, newExpense]);
    this.persist();
  }

  update(id: string, changes: Partial<Expense>): void {
    this._expenses.update(list =>
      list.map(e => (e.id === id ? { ...e, ...changes } : e))
    );
    this.persist();
  }

  remove(id: string): void {
    this._expenses.update(list => list.filter(e => e.id !== id));
    this.persist();
  }

  private persist(): void {
    localStorage.setItem('expenses', JSON.stringify(this._expenses()));
  }

  private loadFromStorage(): Expense[] {
    const raw = localStorage.getItem('expenses');
    return raw ? JSON.parse(raw) : [];
  }
}