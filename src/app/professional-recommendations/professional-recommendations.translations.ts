import { Language } from '../language';

interface RecommendationTranslation {
  readonly topic: string;
  readonly quote: string;
  readonly role: string;
  readonly relationship: string;
}

interface ProfessionalRecommendation {
  readonly name: string;
  readonly company: string;
  readonly year: string;
  readonly translations: Record<Language, RecommendationTranslation>;
}

export const PROFESSIONAL_RECOMMENDATIONS_TRANSLATIONS = {
  en: {
    title: 'Professional recommendations',
    translation: '',
    source: 'View recommendations on LinkedIn',
  },
  es: {
    title: 'Recomendaciones profesionales',
    translation: 'Traducción del original en inglés',
    source: 'Ver recomendaciones en LinkedIn',
  },
};

export const PROFESSIONAL_RECOMMENDATIONS: readonly ProfessionalRecommendation[] = [
  {
    name: 'Martin Calderon Cortes',
    company: 'Global SEIS',
    year: '2024',
    translations: {
      en: {
        topic: 'Engineering practices & mentorship',
        quote:
          'Maribel consistently demonstrates a keen intellect and ingenuity in her approach to coding, always striving to implement solutions that adhere to the highest standards and best practices in the industry. [...] Her clear communication and willingness to mentor others contribute significantly to the success of any project she is involved in.',
        role: 'Senior Frontend Developer',
        relationship: 'Former Technical Lead at SoftwareOne',
      },
      es: {
        topic: 'Prácticas de ingeniería y mentoría',
        quote:
          'Maribel demuestra constantemente agudeza e ingenio en su forma de programar. Siempre procura implementar soluciones que se ajusten a los estándares más altos y a las mejores prácticas de la industria. [...] Su comunicación clara y su disposición para orientar a otras personas contribuyen significativamente al éxito de cualquier proyecto en el que participa.',
        role: 'Desarrollador frontend sénior',
        relationship: 'Fue líder técnico en SoftwareOne',
      },
    },
  },
  {
    name: 'Frederik Lefèvre',
    company: 'SoftwareOne',
    year: '2024',
    translations: {
      en: {
        topic: 'Frontend expertise & quality',
        quote:
          "She consistently demonstrates her extensive experience as a frontend developer, bringing a wealth of knowledge and expertise to the table. One of Maribel's standout qualities is her keen eye for detail. She ensures that every aspect of her work is polished and precise, resulting in high-quality outcomes that exceed expectations.",
        role: 'Head of Engineering',
        relationship: 'Former Manager at SoftwareOne',
      },
      es: {
        topic: 'Experiencia frontend y calidad',
        quote:
          'Maribel demuestra constantemente su amplia experiencia como desarrolladora frontend y aporta sólidos conocimientos especializados. Una de sus cualidades más destacadas es su atención al detalle. Se asegura de que cada aspecto de su trabajo esté cuidado y sea preciso, lo que se traduce en resultados de alta calidad que superan las expectativas.',
        role: 'Director de Ingeniería',
        relationship: 'Fue su gerente en SoftwareOne',
      },
    },
  },
  {
    name: 'Guillermo Guirales',
    company: 'Globant',
    year: '2024',
    translations: {
      en: {
        topic: 'Analytical thinking & problem-solving',
        quote:
          'Maribel not only contributes her technical knowledge to projects but also adds value with her analytical perspective and her ability to solve complex problems effectively. Her methodological approach and capacity to analyze situations from different angles make her an invaluable asset to any team.',
        role: 'Senior Backend Developer',
        relationship: 'Former Manager at Dinntec',
      },
      es: {
        topic: 'Pensamiento analítico y resolución de problemas',
        quote:
          'Maribel aporta sus conocimientos técnicos a los proyectos y añade valor con su perspectiva analítica y su capacidad para resolver problemas complejos de manera eficaz. Su enfoque metódico y su capacidad para analizar situaciones desde distintos ángulos hacen de ella una integrante invaluable para cualquier equipo.',
        role: 'Desarrollador backend sénior',
        relationship: 'Fue su gerente en Dinntec',
      },
    },
  },
];
