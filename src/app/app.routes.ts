import { inject } from '@angular/core';
import { RedirectFunction, Router, Routes, UrlMatcher } from '@angular/router';
import { PortfolioLayout } from './portfolio-layout/portfolio-layout';
import { PORTFOLIO_SECTIONS } from './core/navbar/navbar.translations';
import { PROJECT_ROUTES } from './featured-projects/featured-projects.routes';

const matchPortfolio: UrlMatcher = (segments) => {
  const isSpanish = segments[0]?.path === 'es';
  const sectionIndex = isSpanish ? 1 : 0;
  const section = segments[sectionIndex];
  if (
    segments.length > sectionIndex + 1 ||
    (section && !PORTFOLIO_SECTIONS.some((id) => id === section.path))
  ) {
    return null;
  }

  return { consumed: segments };
};

const redirectHighlights: RedirectFunction = ({ url, queryParams }) =>
  inject(Router).createUrlTree([url[0]?.path === 'es' ? '/es' : '/', 'featured-projects'], {
    queryParams,
  });

export const routes: Routes = [
  { path: 'professional-highlights', pathMatch: 'full', redirectTo: redirectHighlights },
  { path: 'es/professional-highlights', pathMatch: 'full', redirectTo: redirectHighlights },
  ...PROJECT_ROUTES,
  { matcher: matchPortfolio, component: PortfolioLayout },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((module) => module.NotFound),
  },
];
