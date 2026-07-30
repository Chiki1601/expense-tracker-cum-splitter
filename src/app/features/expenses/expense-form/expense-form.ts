import { Component, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ExpenseService } from '../../../core/services/expense';
import { ExpenseCategory } from '../../../core/models/expense';
import { CurrencyInput } from '../../../shared/currency-input/currency-input';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, CurrencyInput],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.scss',
})
export class ExpenseForm {
  private expenseService = inject(ExpenseService);
  saved = output<void>();

  categories: ExpenseCategory[] = ['food', 'travel', 'utilities', 'rent', 'entertainment', 'other'];

  description = '';
  amount: number | null = null;
  category: ExpenseCategory = 'food';
  paidBy = '';

  submit(): void {
    if (!this.description.trim() || !this.amount || this.amount <= 0) return;

    this.expenseService.add({
      description: this.description.trim(),
      amount: this.amount,
      category: this.category,
      paidBy: this.paidBy.trim() || 'You',
      date: new Date().toISOString(),
    });

    this.description = '';
    this.amount = null;
    this.category = 'food';
    this.paidBy = '';
    this.saved.emit();
  }
}