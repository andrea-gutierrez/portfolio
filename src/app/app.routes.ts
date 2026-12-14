import { inject } from '@angular/core';
import { RedirectFunction, Router, Routes, UrlMatcher } from '@angular/router';
import { PROJECT_ROUTES } from './featured-projects/featured-projects.routes';
import { PortfolioLayout } from './portfolio-layout/portfolio-layout';
import { portfolioSectionLink, readPortfolioPath } from './portfolio-layout/portfolio-navigation';

const matchPortfolio: UrlMatcher = (segments) =>
  readPortfolioPath(segments) ? { consumed: segments } : null;

export const routes: Routes = [
  ...PROJECT_ROUTES,
  { matcher: matchPortfolio, component: PortfolioLayout },
  {
    path: '**',
    loadComponent: () => import('./not-found/not-found').then((module) => module.NotFound),
  },
];
