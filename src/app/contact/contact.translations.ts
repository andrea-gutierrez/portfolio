import { Language } from '../language';

export const CONTACT_TRANSLATIONS = {
  en: {
    heading: "Let's connect",
    invitation:
      "Interested in discussing frontend opportunities, engineering challenges, or complex software products? I'd be happy to hear from you.",
    availability: 'Open to frontend roles',
    details: 'Medellín, Colombia · Spanish & English',
    email: 'Email me',
    linkedin: 'LinkedIn',
    downloadCv: 'Download CV',
  },
  es: {
    heading: 'Conectemos',
    invitation:
      '¿Te interesa conversar sobre oportunidades en frontend, retos de ingeniería o productos de software complejos? Me encantaría saber de ti.',
    availability: 'Abierta a roles de frontend',
    details: 'Medellín, Colombia · Español e inglés',
    email: 'Escríbeme',
    linkedin: 'LinkedIn',
    downloadCv: 'Descargar CV (en inglés)',
  },
} satisfies Record<
  Language,
  {
    heading: string;
    invitation: string;
    availability: string;
    details: string;
    email: string;
    linkedin: string;
    downloadCv: string;
  }
>;
