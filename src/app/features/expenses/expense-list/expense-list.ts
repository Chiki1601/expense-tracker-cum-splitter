import { Component, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ExpenseForm } from '../expense-form/expense-form';
import { ExpenseService } from '../../../core/services/expense';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';
import { EmptyState } from '../../../shared/empty-state/empty-state';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, MatCardModule, MatListModule, MatIconModule, MatIconButton, ExpenseForm, EmptyState],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.scss',
})
export class ExpenseList {
  expenseService = inject(ExpenseService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  expenses = this.expenseService.expenses;

  goToDetail(id: string): void {
    this.router.navigate(['/expenses', id]);
  }

  remove(id: string, description: string, event: Event): void {
    event.stopPropagation();

    const ref = this.dialog.open(ConfirmDialog, {
      data: {
        title: 'Delete expense?',
        message: `Remove "${description}"? This can't be undone.`,
      },
    });

    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) this.expenseService.remove(id);
    });
  }
}