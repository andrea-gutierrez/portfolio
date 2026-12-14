import { Language } from '../language';

export type TechnicalExpertiseCategoryIcon =
  'frontend' | 'architecture' | 'ui' | 'quality' | 'backend' | 'tooling' | 'engineering' | 'ai';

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

const FRONTEND_SKILLS = [
  'TypeScript',
  'Angular',
  'React',
  'Next.js',
  'JavaScript (ES6+)',
  'HTML5',
  'CSS3',
] as const;
const UI_SKILLS = ['Angular Material', 'PrimeNG', 'Tailwind CSS', 'Headless UI'] as const;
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
            skills: FRONTEND_SKILLS,
            icon: 'frontend',
          },
          {
            title: 'Architecture & State Management',
            skills: [
              'Microfrontends',
              'Modular architecture',
              'Reusable components',
              'Nx',
              'RxJS',
              'Angular Signals',
              'NgRx',
            ],
            icon: 'architecture',
          },
          {
            title: 'UI Libraries & Styling',
            skills: UI_SKILLS,
            icon: 'ui',
          },
          {
            title: 'Testing & Engineering Quality',
            skills: [
              'Jest',
              'Cypress',
              'Unit testing',
              'Integration testing',
              'End-to-end testing',
              'Code reviews',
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
            ],
            icon: 'backend',
          },
          {
            title: 'Cloud & Developer Tooling',
            skills: CLOUD_AND_TOOLING_SKILLS,
            icon: 'tooling',
          },
          {
            title: 'IoT and systems integration',
            skills: ['IoT', 'Hardware and software integration'],
            icon: 'engineering',
          },
          {
            title: 'AI-assisted development',
            skills: AI_ASSISTED_DEVELOPMENT_SKILLS,
            icon: 'ai',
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
            skills: FRONTEND_SKILLS,
            icon: 'frontend',
          },
          {
            title: 'Arquitectura y gestión de estado',
            skills: [
              'Microfrontends',
              'Arquitectura modular',
              'Componentes reutilizables',
              'Nx',
              'RxJS',
              'Angular Signals',
              'NgRx',
            ],
            icon: 'architecture',
          },
          {
            title: 'Bibliotecas de interfaz y estilos',
            skills: UI_SKILLS,
            icon: 'ui',
          },
          {
            title: 'Pruebas y calidad de ingeniería',
            skills: [
              'Jest',
              'Cypress',
              'Pruebas unitarias',
              'Pruebas de integración',
              'Pruebas de extremo a extremo',
              'Revisiones de código',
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
            ],
            icon: 'backend',
          },
          {
            title: 'Servicios en la nube y herramientas de desarrollo',
            skills: CLOUD_AND_TOOLING_SKILLS,
            icon: 'tooling',
          },
          {
            title: 'IoT e integración de sistemas',
            skills: ['IoT', 'Integración de hardware y software'],
            icon: 'engineering',
          },
          {
            title: 'Desarrollo asistido por IA',
            skills: AI_ASSISTED_DEVELOPMENT_SKILLS,
            icon: 'ai',
          },
        ],
      },
    ],
  },
} satisfies Record<Language, TechnicalExpertiseTranslation>;
