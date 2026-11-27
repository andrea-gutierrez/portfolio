import { Routes } from '@angular/router';
import { Hero } from './hero/hero';

export const routes: Routes = [
  {
    matcher: (segments) =>
      segments.length === 0 || (segments.length === 1 && segments[0].path === 'es')
        ? { consumed: segments }
        : null,
    component: Hero,
  },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((module) => module.NotFound),
  },
];
