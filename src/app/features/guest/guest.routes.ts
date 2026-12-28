import { Routes } from '@angular/router';

export const guestRoutes: Routes = [
  {
    path: 'entrant',
    title: 'Entrant',
    loadComponent: () => import('./entrant/entrant').then(m => m.Entrant),
  },
  {
    path: 'result',
    title: 'Result',
    loadComponent: () => import('./result/result').then(m => m.Result),
  }
]
