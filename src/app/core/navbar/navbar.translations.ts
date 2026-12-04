import { Language } from '../../language';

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

export const PORTFOLIO_LANGUAGE_LABELS = {
  en: { short: 'EN', name: 'English' },
  es: { short: 'ES', name: 'Español' },
} as const;

interface PortfolioNavigationTranslation {
  readonly label: string;
  readonly menu: string;
  readonly language: string;
  readonly darkMode: string;
  readonly skipToContent: string;
  readonly sections: Record<PortfolioSection, string>;
}

export const PORTFOLIO_NAVIGATION_TRANSLATIONS = {
  en: {
    label: 'Portfolio sections',
    menu: 'Navigation menu',
    language: 'Page language',
    darkMode: 'Dark mode',
    skipToContent: 'Skip to content',
    sections: {
      hero: 'Home',
      'featured-projects': 'Projects',
      'professional-experience': 'Experience',
      'technical-expertise': 'Technical skills',
      education: 'Education',
      'professional-recommendations': 'Recommendations',
      contact: 'Contact',
    },
  },
  es: {
    label: 'Secciones del portafolio',
    menu: 'Menú de navegación',
    darkMode: 'Modo oscuro',
    language: 'Idioma de la página',
    skipToContent: 'Saltar al contenido',
    sections: {
      hero: 'Inicio',
      'featured-projects': 'Proyectos',
      'professional-experience': 'Experiencia',
      'technical-expertise': 'Habilidades técnicas',
      education: 'Estudios',
      'professional-recommendations': 'Recomendaciones',
      contact: 'Contacto',
    },
  },
} satisfies Record<Language, PortfolioNavigationTranslation>;
