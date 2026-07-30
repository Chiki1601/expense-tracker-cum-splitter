import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { GroupService } from '../../../core/services/group';
import { Member } from '../../../core/models/member';
import { EmptyState } from '../../../shared/empty-state/empty-state';

const AVATAR_COLORS = ['#3730A3', '#065F46', '#B45309', '#9D174D', '#1D4ED8', '#047857'];

@Component({
  selector: 'app-group-list',
  standalone: true,
  imports: [
    FormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatListModule, MatIconModule, MatChipsModule,
    EmptyState,
  ],
  templateUrl: './group-list.html',
  styleUrl: './group-list.scss',
})
export class GroupList {
  private groupService = inject(GroupService);
  groups = this.groupService.groups;

  groupName = '';
  memberNameInput = '';
  pendingMembers: Member[] = [];

  addMemberToPending(): void {
    const name = this.memberNameInput.trim();
    if (!name) return;
    this.pendingMembers.push({
      id: crypto.randomUUID(),
      name,
      avatarColor: AVATAR_COLORS[this.pendingMembers.length % AVATAR_COLORS.length],
    });
    this.memberNameInput = '';
  }

  removePendingMember(id: string): void {
    this.pendingMembers = this.pendingMembers.filter(m => m.id !== id);
  }

  createGroup(): void {
    if (!this.groupName.trim() || this.pendingMembers.length < 2) return;
    this.groupService.createGroup(this.groupName.trim(), this.pendingMembers);
    this.groupName = '';
    this.pendingMembers = [];
  }
}