import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { ExpenseService } from '../../core/services/expense';
import { EmptyState } from '../../shared/empty-state/empty-state';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, CurrencyPipe,EmptyState],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  expenseService = inject(ExpenseService);
  total = this.expenseService.total;
  byCategory = this.expenseService.byCategory;
}