import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatTabsModule } from '@angular/material/tabs';
import { GroupService } from '../../../core/services/group';
import { ExpenseService } from '../../../core/services/expense';
import { SplitService } from '../../../core/services/split';
import { ExpenseCategory } from '../../../core/models/expense';
import { SplitCalculator } from '../split-calculator/split-calculator';
import { SettleUp } from '../settle-up/settle-up';
import { EmptyState } from '../../../shared/empty-state/empty-state';

@Component({
  selector: 'app-group-detail',
  standalone: true,
  imports: [
    FormsModule, CurrencyPipe, DatePipe,
    MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule,
    MatCheckboxModule, MatButtonModule, MatListModule, MatTabsModule,
    SplitCalculator, SettleUp,EmptyState
  ],
  templateUrl: './group-detail.html',
  styleUrl: './group-detail.scss',
})
export class GroupDetail {
  private route = inject(ActivatedRoute);
  private groupService = inject(GroupService);
  private expenseService = inject(ExpenseService);
  private splitService = inject(SplitService);

  groupId = this.route.snapshot.paramMap.get('id')!;

  group = computed(() =>
    this.groupService.groups().find(g => g.id === this.groupId)
  );

  groupExpenses = computed(() =>
    this.expenseService.expenses().filter(e => e.groupId === this.groupId)
  );

  balances = computed(() =>
    this.splitService.computeBalances(this.groupExpenses())
  );

  settlements = computed(() =>
    this.splitService.simplifySettlements(this.balances())
  );

  categories: ExpenseCategory[] = ['food', 'travel', 'utilities', 'rent', 'entertainment', 'other'];

  description = '';
  amount: number | null = null;
  category: ExpenseCategory = 'food';
  paidBy = '';
  splitAmong: string[] = [];

  toggleSplitMember(memberId: string, checked: boolean): void {
    this.splitAmong = checked
      ? [...this.splitAmong, memberId]
      : this.splitAmong.filter(id => id !== memberId);
  }

  addExpense(): void {
    if (!this.description.trim() || !this.amount || this.amount <= 0 || !this.paidBy) return;
    if (this.splitAmong.length === 0) return;

    this.expenseService.add({
      description: this.description.trim(),
      amount: this.amount,
      category: this.category,
      paidBy: this.paidBy,
      date: new Date().toISOString(),
      groupId: this.groupId,
      splitAmong: this.splitAmong,
    });

    this.description = '';
    this.amount = null;
    this.category = 'food';
    this.paidBy = '';
    this.splitAmong = [];
  }

  nameFor(memberId: string): string {
    return this.group()?.members.find(m => m.id === memberId)?.name ?? 'Unknown';
  }
}