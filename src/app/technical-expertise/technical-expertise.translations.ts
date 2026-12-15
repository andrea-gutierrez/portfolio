import { Language } from '../language';

export type TechnicalExpertiseCategoryIcon =
  'frontend' | 'architecture' | 'ui' | 'quality' | 'backend' | 'tooling' | 'engineering';

interface TechnicalExpertiseTranslation {
  readonly title: string;
  readonly groups: readonly {
    readonly id: 'core' | 'complementary';
    readonly title: string;
    readonly categories: readonly {
      readonly title: string;
      readonly skills: readonly string[];
      readonly icon: TechnicalExpertiseCategoryIcon;
    }[];
  }[];
}

const FRONTEND_SKILLS = ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'] as const;
const ANGULAR_SKILLS = [
  'Angular',
  'RxJS',
  'NgRx',
  'Angular Signals',
  'Angular Material',
  'PrimeNG',
] as const;
const UI_SKILLS = ['Tailwind CSS', 'Headless UI'] as const;
const CLOUD_AND_TOOLING_SKILLS = [
  'Git',
  'GitHub Actions',
  'Docker',
  'Microsoft Azure',
  'AWS',
] as const;
const AI_ASSISTED_DEVELOPMENT_SKILLS = ['GitHub Copilot', 'Claude Code', 'Codex'] as const;

export const TECHNICAL_EXPERTISE_TRANSLATIONS = {
  en: {
    title: 'Technical skills',
    groups: [
      {
        id: 'core',
        title: 'Core Frontend Expertise',
        categories: [
          {
            title: 'Frontend Development',
            skills: [
              ...FRONTEND_SKILLS,
              'Complex forms',
              ...UI_SKILLS,
              'Frontend performance optimization',
            ],
            icon: 'frontend',
          },
          {
            title: 'Angular Ecosystem',
            skills: ANGULAR_SKILLS,
            icon: 'engineering',
          },
          {
            title: 'React & Next.js',
            skills: [
              'React',
              'Next.js',
              'App Router',
              'Server-side rendering (SSR)',
              'React Hooks',
              'Custom hooks',
              'Context API',
              'Authentication',
              'React testing',
            ],
            icon: 'ui',
          },
          {
            title: 'Frontend Architecture',
            skills: [
              'Microfrontends',
              'Nx',
              'Modular architecture',
              'Component-based architecture',
              'Reusable component libraries',
            ],
            icon: 'architecture',
          },
          {
            title: 'Testing & Engineering Quality',
            skills: [
              'Jest',
              'Cypress',
              'Unit testing',
              'Integration testing',
              'End-to-end testing',
              'Test-driven development (TDD)',
              'Code reviews',
              'Refactoring',
            ],
            icon: 'quality',
          },
        ],
      },
      {
        id: 'complementary',
        title: 'Complementary Engineering Skills',
        categories: [
          {
            title: 'Backend & Integration',
            skills: [
              'Node.js',
              'Python',
              'FastAPI',
              'PostgreSQL',
              'REST APIs',
              'Auth0',
              'Sanity CMS',
              'IoT',
              'Hardware and software integration',
            ],
            icon: 'backend',
          },
          {
            title: 'Development Practices & Tooling',
            skills: [
              ...CLOUD_AND_TOOLING_SKILLS,
              'AI-assisted development',
              ...AI_ASSISTED_DEVELOPMENT_SKILLS,
            ],
            icon: 'tooling',
          },
        ],
      },
    ],
  },
  es: {
    title: 'Habilidades técnicas',
    groups: [
      {
        id: 'core',
        title: 'Competencias principales en frontend',
        categories: [
          {
            title: 'Desarrollo frontend',
            skills: [
              ...FRONTEND_SKILLS,
              'Formularios complejos',
              ...UI_SKILLS,
              'Optimización del rendimiento frontend',
            ],
            icon: 'frontend',
          },
          {
            title: 'Ecosistema Angular',
            skills: ANGULAR_SKILLS,
            icon: 'engineering',
          },
          {
            title: 'React y Next.js',
            skills: [
              'React',
              'Next.js',
              'App Router',
              'Renderizado del lado del servidor (SSR)',
              'React Hooks',
              'Hooks personalizados',
              'Context API',
              'Autenticación',
              'Pruebas en React',
            ],
            icon: 'ui',
          },
          {
            title: 'Arquitectura frontend',
            skills: [
              'Microfrontends',
              'Nx',
              'Arquitectura modular',
              'Arquitectura basada en componentes',
              'Bibliotecas de componentes reutilizables',
            ],
            icon: 'architecture',
          },
          {
            title: 'Pruebas y calidad de ingeniería',
            skills: [
              'Jest',
              'Cypress',
              'Pruebas unitarias',
              'Pruebas de integración',
              'Pruebas de extremo a extremo',
              'Desarrollo guiado por pruebas (TDD)',
              'Revisiones de código',
              'Refactorización',
            ],
            icon: 'quality',
          },
        ],
      },
      {
        id: 'complementary',
        title: 'Competencias complementarias de ingeniería',
        categories: [
          {
            title: 'Backend e integración',
            skills: [
              'Node.js',
              'Python',
              'FastAPI',
              'PostgreSQL',
              'APIs REST',
              'Auth0',
              'Sanity CMS',
              'IoT',
              'Integración de hardware y software',
            ],
            icon: 'backend',
          },
          {
            title: 'Prácticas y herramientas de desarrollo',
            skills: [
              ...CLOUD_AND_TOOLING_SKILLS,
              'Desarrollo asistido por IA',
              ...AI_ASSISTED_DEVELOPMENT_SKILLS,
            ],
            icon: 'tooling',
          },
        ],
      },
    ],
  },
} satisfies Record<Language, TechnicalExpertiseTranslation>;
