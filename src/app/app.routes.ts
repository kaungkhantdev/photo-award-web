import { Routes } from '@angular/router';
import { Auth } from './core/layout/auth/auth';
import { Guest } from './core/layout/guest/guest';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'entrant',
  },
  {
    path: 'auth',
    component: Auth,
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.authRoutes)
  },
  {
    path: '',
    component: Guest,
    loadChildren: () => import('./features/guest/guest.routes').then((m) => m.guestRoutes)
  }
];
