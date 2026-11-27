import { Language } from '../language';

interface FeaturedProjectsTranslation {
  readonly title: string;
  readonly status: string;
  readonly role: string;
  readonly overview: string;
  readonly contributionTitle: string;
  readonly contribution: string;
  readonly workflowTitle: string;
  readonly workflow: string;
  readonly technologiesTitle: string;
}

export const FEATURED_PROJECT = {
  name: 'Smart Glass Construction Monitor',
  team: 'ColKoLabs',
  technologies: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'FastAPI',
    'PostgreSQL',
    'YOLOv11',
    'OCR',
  ],
} as const;

export const FEATURED_PROJECTS_TRANSLATIONS = {
  en: {
    title: 'Featured projects',
    status: 'In development',
    role: 'Frontend contributor',
    overview:
      'An IoT platform designed to automate measurement capture and centralize data from construction sites.',
    contributionTitle: 'Frontend contribution',
    contribution:
      'I build dashboards in Next.js, React, and TypeScript to manage connected devices and monitor readings. I integrate the dashboards with backend services that handle device and measurement data.',
    workflowTitle: 'How readings are captured',
    workflow:
      'A Raspberry Pi captures images, YOLOv11 detects the instruments, and optical character recognition (OCR) extracts the readings.',
    technologiesTitle: 'Technologies',
  },
  es: {
    title: 'Proyectos destacados',
    status: 'En desarrollo',
    role: 'Colaboradora frontend',
    overview:
      'Plataforma IoT diseñada para automatizar la captura de mediciones y centralizar los datos de las obras de construcción.',
    contributionTitle: 'Contribución frontend',
    contribution:
      'Desarrollo paneles con Next.js, React y TypeScript para gestionar dispositivos conectados y monitorear sus mediciones. Integro los paneles con los servicios backend que gestionan los datos de los dispositivos y sus mediciones.',
    workflowTitle: 'Cómo se obtienen las mediciones',
    workflow:
      'Una Raspberry Pi captura imágenes, YOLOv11 detecta los instrumentos y el reconocimiento óptico de caracteres (OCR) extrae las lecturas.',
    technologiesTitle: 'Tecnologías',
  },
} satisfies Record<Language, FeaturedProjectsTranslation>;
