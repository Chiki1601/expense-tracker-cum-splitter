import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ExpenseService } from '../../../core/services/expense';
import { ExpenseCategory } from '../../../core/models/expense';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';
import { CurrencyInput } from '../../../shared/currency-input/currency-input';

@Component({
  selector: 'app-expense-detail',
  standalone: true,
  imports: [
    FormsModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, CurrencyInput,
  ],
  templateUrl: './expense-detail.html',
  styleUrl: './expense-detail.scss',
})
export class ExpenseDetail {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private expenseService = inject(ExpenseService);
  private dialog = inject(MatDialog);

  expenseId = this.route.snapshot.paramMap.get('id')!;

  expense = computed(() =>
    this.expenseService.expenses().find(e => e.id === this.expenseId)
  );

  categories: ExpenseCategory[] = ['food', 'travel', 'utilities', 'rent', 'entertainment', 'other'];

  description = this.expense()?.description ?? '';
  amount: number | null = this.expense()?.amount ?? null;
  category: ExpenseCategory = this.expense()?.category ?? 'food';
  paidBy = this.expense()?.paidBy ?? '';

  save(): void {
    if (!this.description.trim() || !this.amount || this.amount <= 0) return;

    this.expenseService.update(this.expenseId, {
      description: this.description.trim(),
      amount: this.amount,
      category: this.category,
      paidBy: this.paidBy.trim(),
    });
    this.router.navigate(['/expenses']);
  }

  delete(): void {
    const ref = this.dialog.open(ConfirmDialog, {
      data: {
        title: 'Delete expense?',
        message: `Remove "${this.expense()?.description}"? This can't be undone.`,
      },
    });

    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.expenseService.remove(this.expenseId);
        this.router.navigate(['/expenses']);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/expenses']);
  }
}