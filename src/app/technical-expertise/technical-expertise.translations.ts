import { Language } from '../language';

interface TechnicalExpertiseTranslation {
  readonly title: string;
  readonly specialization: string;
  readonly categories: readonly {
    readonly title: string;
    readonly skills: string;
  }[];
}

export const ANGULAR_TECHNOLOGIES = [
  'Angular',
  'TypeScript',
  'RxJS',
  'Signals',
  'NgRx',
  'Nx',
] as const;

const FRONTEND_TECHNOLOGIES = 'React, Next.js, HTML, CSS, Tailwind CSS, Angular Material, PrimeNG';
const TOOLING_TECHNOLOGIES = 'Git, GitHub Actions, Docker, Azure, AWS';

export const TECHNICAL_EXPERTISE_TRANSLATIONS = {
  en: {
    title: 'Technical expertise',
    specialization: 'Angular ecosystem',
    categories: [
      { title: 'Frontend development', skills: FRONTEND_TECHNOLOGIES },
      {
        title: 'Frontend architecture',
        skills: 'Micro-frontends, modular architecture, reusable components',
      },
      {
        title: 'Testing and quality',
        skills: 'Jest, Cypress, unit, integration and end-to-end testing, code review',
      },
      { title: 'DevOps and tooling', skills: TOOLING_TECHNOLOGIES },
      { title: 'Backend integration', skills: 'Python, FastAPI, PostgreSQL, REST APIs' },
      { title: 'Additional engineering', skills: 'IoT, hardware and software integration' },
    ],
  },
  es: {
    title: 'Experiencia técnica',
    specialization: 'Ecosistema Angular',
    categories: [
      { title: 'Desarrollo frontend', skills: FRONTEND_TECHNOLOGIES },
      {
        title: 'Arquitectura frontend',
        skills: 'Microfrontends, arquitectura modular, componentes reutilizables',
      },
      {
        title: 'Pruebas y calidad',
        skills:
          'Jest, Cypress, pruebas unitarias, de integración y de extremo a extremo, revisión de código',
      },
      { title: 'DevOps y herramientas', skills: TOOLING_TECHNOLOGIES },
      { title: 'Integración con backend', skills: 'Python, FastAPI, PostgreSQL, APIs REST' },
      { title: 'Ingeniería complementaria', skills: 'IoT, integración de hardware y software' },
    ],
  },
} satisfies Record<Language, TechnicalExpertiseTranslation>;
