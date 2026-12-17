import { Routes } from '@angular/router';

export const entrantRoutes: Routes = [
  {
    path: 'entrant',
    children: [
      {
        path: '',
        title: 'Overview',
        loadComponent: () => import('./overview/overview').then((m) => m.Overview),
      },
      {
        path: 'entry',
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
