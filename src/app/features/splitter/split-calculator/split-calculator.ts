import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { Balance } from '../../../core/models/group';
import { Member } from '../../../core/models/member';
import { EmptyState } from '../../../shared/empty-state/empty-state';

@Component({
  selector: 'app-split-calculator',
  standalone: true,
  imports: [CurrencyPipe, MatListModule, EmptyState],
  templateUrl: './split-calculator.html',
  styleUrl: './split-calculator.scss',
})
export class SplitCalculator {
  balances = input.required<Balance[]>();
  members = input.required<Member[]>();

  nameFor(memberId: string): string {
    return this.members().find(m => m.id === memberId)?.name ?? 'Unknown';
  }
}