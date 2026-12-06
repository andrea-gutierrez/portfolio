import { CanMatchFn, Routes } from '@angular/router';
import { Language } from '../language';
import { FEATURED_PROJECTS } from './featured-projects.translations';

export const FOCUS_PROJECTS_SECTION = Symbol('focus projects section');

export function projectLink(language: Language, id: string): string {
  return `${language === 'es' ? '/es' : ''}/project/${id}`;
}

const isKnownProject: CanMatchFn = (_route, segments) =>
  FEATURED_PROJECTS.some(({ id }) => id === segments.at(-1)?.path);

const loadProjectDetail = () =>
  import('./project-detail/project-detail').then((module) => module.ProjectDetail);

export const PROJECT_ROUTES: Routes = [
  {
    path: 'project/:id',
    pathMatch: 'full',
    canMatch: [isKnownProject],
    loadComponent: loadProjectDetail,
    data: { language: 'en' },
  },
  {
    path: 'es/project/:id',
    pathMatch: 'full',
    canMatch: [isKnownProject],
    loadComponent: loadProjectDetail,
    data: { language: 'es' },
  },
];
