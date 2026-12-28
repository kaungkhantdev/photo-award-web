import { Routes } from '@angular/router';

/* The queue and the entry page share the `queue` path, so the rail's "Review
   queue" link stays lit on both: scoring an entry is still working the queue. */
export const judgeRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'queue' },
  {
    path: 'queue',
    title: 'Review Queue',
    loadComponent: () => import('./queue/queue').then(m => m.Queue),
  },
  {
    path: 'queue/:id',
    title: 'Review Entry',
    loadComponent: () => import('./review/review').then(m => m.Review),
  },
  {
    path: 'shortlist',
    title: 'Short List',
    loadComponent: () => import('./shortlist/shortlist').then(m => m.Shortlist),
  },
  {
    path: 'guide',
    title: 'Guide',
    loadComponent: () => import('./guide/guide').then(m => m.Guide),
  }
]
