import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Settlement } from '../../../core/models/group';
import { Member } from '../../../core/models/member';

@Component({
  selector: 'app-settle-up',
  standalone: true,
  imports: [CurrencyPipe, MatListModule, MatIconModule],
  templateUrl: './settle-up.html',
  styleUrl: './settle-up.scss',
})
export class SettleUp {
  settlements = input.required<Settlement[]>();
  members = input.required<Member[]>();

  nameFor(memberId: string): string {
    return this.members().find(m => m.id === memberId)?.name ?? 'Unknown';
  }
}