import type { UrlSegment } from '@angular/router';
import type { Language } from '../language';

export const PORTFOLIO_SECTIONS = [
  'hero',
  'featured-projects',
  'professional-experience',
  'technical-expertise',
  'education',
  'professional-recommendations',
  'contact',
] as const;

export type PortfolioSection = (typeof PORTFOLIO_SECTIONS)[number];

export function readPortfolioPath(segments: readonly UrlSegment[]) {
  const language: Language = segments[0]?.path === 'es' ? 'es' : 'en';
  const sectionIndex = language === 'es' ? 1 : 0;
  const sectionSegment = segments[sectionIndex];
  const section = PORTFOLIO_SECTIONS.find((id) => id === sectionSegment?.path) ?? null;

  if (segments.length > sectionIndex + 1 || (sectionSegment && section === null)) {
    return null;
  }

  return { language, section };
}

export function portfolioSectionLink(
  language: Language,
  section: PortfolioSection | null,
): string[] {
  const prefix = language === 'es' ? '/es' : '/';
  return section ? [prefix, section] : [prefix];
}
