import { Routes } from '@angular/router';
import { Auth } from './core/layout/auth/auth';
import { Guest } from './core/layout/guest/guest';
import { Main } from './core/layout/main/main';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'entrant',
  },
  {
    path: 'auth',
    component: Auth,
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.authRoutes),
  },
  {
    path: '',
    component: Guest,
    loadChildren: () => import('./features/guest/guest.routes').then((m) => m.guestRoutes),
  },
  {
    path: 'console',
    component: Main,
    children: [
      {
        path: 'entrant',
        loadChildren: () =>
          import('./features/entrant/entrant.routes').then((m) => m.entrantRoutes),
      },
      {
        path: 'judge',
        loadChildren: () =>
          import('./features/judge/judge.routes').then(m => m.judgeRoutes),
      },
      {
        path: 'organize',
        loadChildren: () =>
          import('./features/organize/organize.routes').then((m) => m.organizeRoutes),
      }
    ],
  },
];
