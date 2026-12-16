import { Routes } from '@angular/router';

export const authRoutes: Routes = [
  {
    path: 'signin',
    title: 'Sign in',
    loadComponent: () => import('./signin/signin').then((m) => m.Signin),
  },
  {
    path: 'register',
    title: 'Register',
    loadComponent: () => import('./register/register').then((m) => m.Register),
  }
]
