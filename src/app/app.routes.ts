import { Routes } from '@angular/router';
import { PortfolioLayout, PortfolioRouteData } from './portfolio-layout/portfolio-layout';

const portfolioRoutes = [
  { path: '', pathMatch: 'full', redirectTo: 'hero' },
  { path: 'hero', data: { language: 'en', section: 'hero' } },
  { path: 'professional-highlights', data: { language: 'en', section: 'professional-highlights' } },
  { path: 'featured-projects', data: { language: 'en', section: 'featured-projects' } },
  { path: 'es', pathMatch: 'full', redirectTo: 'es/hero' },
  { path: 'es/hero', data: { language: 'es', section: 'hero' } },
  {
    path: 'es/professional-highlights',
    data: { language: 'es', section: 'professional-highlights' },
  },
  { path: 'es/featured-projects', data: { language: 'es', section: 'featured-projects' } },
] satisfies {
  path: string;
  data?: PortfolioRouteData;
  redirectTo?: string;
  pathMatch?: 'full';
}[];

export const routes: Routes = [
  ...portfolioRoutes.map((route) => ({ ...route, component: route.redirectTo ? undefined : PortfolioLayout })),
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((module) => module.NotFound),
  },
];
