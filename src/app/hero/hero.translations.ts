export const HERO_TECHNOLOGIES = [
  'TypeScript',
  'Angular',
  'React',
  'Next.js',
  'RxJS',
  'NgRx',
] as const;

const HERO_LOCATION = 'Medellín, Colombia · UTC−5';

export const HERO_TRANSLATIONS = {
  en: {
    role: 'Senior Frontend Engineer',
    location: HERO_LOCATION,
    workContext: '6+ years of engineering experience · International teams',
    availability: 'Open to opportunities · Remote, hybrid & on-site',
    tagline: 'I build frontends designed to evolve and help teams build better software.',
    experience:
      'Experienced in enterprise applications, frontend architecture, and technical leadership, with a broader engineering perspective shaped by backend development and embedded systems.',
    technologiesLabel: 'Core technologies',
    linkedin: 'LinkedIn',
    email: 'Email',
    downloadCv: 'Download CV',
    portraitAlt: 'Portrait of Maribel Andrea Gutierrez',
    description:
      'Maribel Andrea Gutierrez, Senior Frontend Engineer with 6+ years in software engineering. Experienced in Angular, React, Next.js, and TypeScript.',
  },
  es: {
    role: 'Ingeniera frontend sénior',
    location: HERO_LOCATION,
    workContext: 'Más de 6 años de experiencia en ingeniería · Equipos internacionales',
    availability: 'Abierta a oportunidades · Remoto, híbrido y presencial',
    tagline:
      'Desarrollo interfaces frontend pensadas para evolucionar y ayudo a los equipos a crear mejor software.',
    experience:
      'Tengo experiencia en aplicaciones empresariales, arquitectura frontend y liderazgo técnico, con una perspectiva de ingeniería más amplia gracias a mi trayectoria en backend y sistemas embebidos.',
    technologiesLabel: 'Tecnologías principales',
    linkedin: 'LinkedIn',
    email: 'Correo',
    downloadCv: 'Descargar CV (en inglés)',
    portraitAlt: 'Retrato de Maribel Andrea Gutierrez',
    description:
      'Maribel Andrea Gutierrez, ingeniera frontend sénior con más de 6 años en ingeniería de software y experiencia en Angular, React, Next.js y TypeScript.',
  },
} as const;
