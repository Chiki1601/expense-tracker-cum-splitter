import { Injectable, signal } from '@angular/core';
import { ExpenseGroup } from '../models/group';
import { Member } from '../models/member';

@Injectable({ providedIn: 'root' })
export class GroupService {
  private readonly _groups = signal<ExpenseGroup[]>(this.loadFromStorage());
  readonly groups = this._groups.asReadonly();

  createGroup(name: string, members: Member[]): ExpenseGroup {
    const group: ExpenseGroup = {
      id: crypto.randomUUID(),
      name,
      members,
      createdAt: new Date().toISOString(),
    };
    this._groups.update(list => [...list, group]);
    this.persist();
    return group;
  }

  addMember(groupId: string, member: Member): void {
    this._groups.update(list =>
      list.map(g =>
        g.id === groupId ? { ...g, members: [...g.members, member] } : g
      )
    );
    this.persist();
  }

  private persist(): void {
    localStorage.setItem('groups', JSON.stringify(this._groups()));
  }

  private loadFromStorage(): ExpenseGroup[] {
    const raw = localStorage.getItem('groups');
    return raw ? JSON.parse(raw) : [];
  }
}