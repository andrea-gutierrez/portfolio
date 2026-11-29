import { Language } from '../language';

export type TechnicalExpertiseCategoryIcon =
  'frontend' | 'architecture' | 'ui' | 'quality' | 'backend' | 'tooling' | 'engineering' | 'ai';

interface TechnicalExpertiseTranslation {
  readonly title: string;
  readonly specialization: string;
  readonly categories: readonly {
    readonly title: string;
    readonly skills: string;
    readonly icon: TechnicalExpertiseCategoryIcon;
  }[];
}

export const ANGULAR_TECHNOLOGIES = [
  'Angular',
  'TypeScript',
  'RxJS',
  'Angular Signals',
  'NgRx',
  'Nx',
] as const;

export const TECHNICAL_EXPERTISE_TRANSLATIONS = {
  en: {
    title: 'Technical skills',
    specialization: 'Angular',
    categories: [
      {
        title: 'Frontend development',
        skills: 'React · Next.js · JavaScript (ES6+) · HTML5 · CSS3',
        icon: 'frontend',
      },
      {
        title: 'Frontend architecture',
        skills: 'Micro-frontends · Modular architecture · Reusable components',
        icon: 'architecture',
      },
      {
        title: 'UI libraries and styling',
        skills: 'Angular Material · PrimeNG · Tailwind CSS · Headless UI',
        icon: 'ui',
      },
      {
        title: 'Testing and code quality',
        skills:
          'Jest · Cypress · Unit testing · Integration testing · End-to-end testing · Code review',
        icon: 'quality',
      },
      {
        title: 'Backend and APIs',
        skills: 'Node.js · Python · FastAPI · PostgreSQL · REST APIs · Auth0 · Sanity CMS',
        icon: 'backend',
      },
      {
        title: 'Cloud and developer tools',
        skills: 'Git · GitHub Actions · Docker · Microsoft Azure · AWS',
        icon: 'tooling',
      },
      {
        title: 'IoT and systems integration',
        skills: 'IoT · Hardware and software integration',
        icon: 'engineering',
      },
      {
        title: 'AI-assisted development',
        skills: 'GitHub Copilot · Claude Code · Codex',
        icon: 'ai',
      },
    ],
  },
  es: {
    title: 'Habilidades técnicas',
    specialization: 'Angular',
    categories: [
      {
        title: 'Desarrollo frontend',
        skills: 'React · Next.js · JavaScript (ES6+) · HTML5 · CSS3',
        icon: 'frontend',
      },
      {
        title: 'Arquitectura frontend',
        skills: 'Microfrontends · Arquitectura modular · Componentes reutilizables',
        icon: 'architecture',
      },
      {
        title: 'Bibliotecas de interfaz y estilos',
        skills: 'Angular Material · PrimeNG · Tailwind CSS · Headless UI',
        icon: 'ui',
      },
      {
        title: 'Pruebas y calidad del código',
        skills:
          'Jest · Cypress · Pruebas unitarias · Pruebas de integración · Pruebas de extremo a extremo · Revisión de código',
        icon: 'quality',
      },
      {
        title: 'Backend y APIs',
        skills: 'Node.js · Python · FastAPI · PostgreSQL · APIs REST · Auth0 · Sanity CMS',
        icon: 'backend',
      },
      {
        title: 'Cloud y herramientas de desarrollo',
        skills: 'Git · GitHub Actions · Docker · Microsoft Azure · AWS',
        icon: 'tooling',
      },
      {
        title: 'IoT e integración de sistemas',
        skills: 'IoT · Integración de hardware y software',
        icon: 'engineering',
      },
      {
        title: 'Desarrollo asistido por IA',
        skills: 'GitHub Copilot · Claude Code · Codex',
        icon: 'ai',
      },
    ],
  },
} satisfies Record<Language, TechnicalExpertiseTranslation>;
