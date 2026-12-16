import { Routes } from '@angular/router';

export const entrantRoutes: Routes = [
  {
    path: 'entrant',
    children: [
      {
        path: '',
        title: 'Dashboard',
        loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'entries',
        title: 'Entries',
        loadComponent: () => import('./entries/entries').then((m) => m.Entries),
      },
      {
        path: 'guide',
        title: 'Guide',
        loadComponent: () => import('./guide/guide').then((m) => m.Guide),
      },
    ],
  },
];
