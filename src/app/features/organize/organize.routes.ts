import { Routes } from '@angular/router';

export const organizeRoutes: Routes = [
  {
    path: '',
    title: 'Overview',
    loadComponent: () =>
      import('./overview/overview').then(m => m.Overview),
  },
  {
    path: 'submissions',
    title: 'Submissions',
    loadComponent: () =>
      import('./submission/submission').then(m => m.Submission)
  },
  {
    path: 'judging-room',
    title: 'Judging Room',
    loadComponent: () =>
      import('./judging-room/judging-room').then(m => m.JudgingRoom),
  },
  {
    path: 'result',
    title: 'Results',
    loadComponent: () =>
      import('./result/result').then(m => m.Result),
  },
  {
    path: 'category',
    title: 'Category',
    loadComponent: () =>
      import('./category/category').then(m => m.Category),
  },
  {
    path: 'judge',
    title: 'Judges',
    loadComponent: () =>
      import('./judge/judge').then(m => m.Judge),
  },
  {
    path: 'entrant',
    title: 'Entrants',
    loadComponent: () =>
      import('./entrant/entrant').then(m => m.Entrant),
  },
  {
    path: 'payment',
    title: 'Payment',
    loadComponent: () =>
      import('./payment/payment').then(m => m.Payment),
  },
  {
    path: 'history',
    title: 'History',
    loadComponent: () =>
      import('./history/history').then(m => m.History),
  },
  {
    path: 'setting',
    title: 'Settings',
    loadComponent: () =>
      import('./setting/setting').then(m => m.Setting),
  }
]
