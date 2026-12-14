import { Language } from '../language';

const CONTACT_LOCATION = 'Medellín, Colombia · UTC−5';

export const CONTACT_TRANSLATIONS = {
  en: {
    identity: "Let's Connect",
    heading: "Let's build better software together.",
    invitation:
      "I'm open to frontend engineering opportunities, technical collaboration, and conversations about challenging software products.",
    availability: 'Open to opportunities · Remote, hybrid & on-site',
    details: CONTACT_LOCATION,
    email: 'Email me',
    linkedin: 'LinkedIn',
    downloadCv: 'Download CV',
  },
  es: {
    identity: 'Conectemos',
    heading: 'Construyamos mejor software juntos.',
    invitation:
      'Estoy abierta a oportunidades en ingeniería frontend, colaboraciones técnicas y conversaciones sobre productos de software que planteen nuevos desafíos.',
    availability: 'Abierta a oportunidades · Remoto, híbrido y presencial',
    details: CONTACT_LOCATION,
    email: 'Enviar correo',
    linkedin: 'LinkedIn',
    downloadCv: 'Descargar CV (en inglés)',
  },
} satisfies Record<
  Language,
  {
    identity: string;
    heading: string;
    invitation: string;
    availability: string;
    details: string;
    email: string;
    linkedin: string;
    downloadCv: string;
  }
>;
