import { Routes, UrlMatcher } from '@angular/router';
import { PortfolioLayout } from './portfolio-layout/portfolio-layout';
import { PORTFOLIO_SECTIONS } from './core/navbar/navbar.translations';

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

export const routes: Routes = [
  { matcher: matchPortfolio, component: PortfolioLayout },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((module) => module.NotFound),
  },
];
