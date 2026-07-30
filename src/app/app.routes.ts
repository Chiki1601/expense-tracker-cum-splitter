import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/shell/shell').then(m => m.Shell),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'expenses',
        loadComponent: () =>
          import('./features/expenses/expense-list/expense-list').then(m => m.ExpenseList),
      },
      {
        path: 'groups',
        loadComponent: () =>
          import('./features/splitter/group-list/group-list').then(m => m.GroupList),
      },
      {
        path: 'groups/:id',
        loadComponent: () =>
          import('./features/splitter/group-detail/group-detail').then(m => m.GroupDetail),
      },
      {
        path: 'expenses/:id',
        loadComponent: () =>
          import('./features/expenses/expense-detail/expense-detail').then(m => m.ExpenseDetail),
      },
    ],
  },
];