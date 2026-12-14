import { Language } from '../language';

interface RecommendationTranslation {
  readonly topic: string;
  readonly quote: string;
  readonly relationship: string;
}

interface ProfessionalRecommendation {
  readonly name: string;
  readonly translations: Record<Language, RecommendationTranslation>;
}

export const PROFESSIONAL_RECOMMENDATIONS_TRANSLATIONS = {
  en: {
    title: 'Professional Recommendations',
    introduction: "Perspectives from the people I've worked with.",
    translationNote: '',
    source: 'View LinkedIn profile',
  },
  es: {
    title: 'Recomendaciones profesionales',
    introduction: 'Perspectivas de las personas con quienes he trabajado.',
    translationNote: 'Traducción de las recomendaciones originales en inglés',
    source: 'Ver perfil de LinkedIn',
  },
};

export const PROFESSIONAL_RECOMMENDATIONS: readonly ProfessionalRecommendation[] = [
  {
    name: 'Martin Calderon Cortes',
    translations: {
      en: {
        topic: 'Engineering practices & mentorship',
        quote:
          'Her clear communication and willingness to mentor others contribute significantly to the success of any project she is involved in.',
        relationship: 'Former Technical Lead at SoftwareOne',
      },
      es: {
        topic: 'Prácticas de ingeniería y mentoría',
        quote:
          'Su comunicación clara y su disposición para orientar a otras personas contribuyen significativamente al éxito de cualquier proyecto en el que participa.',
        relationship: 'Fue líder técnico en SoftwareOne',
      },
    },
  },
  {
    name: 'Frederik Lefèvre',
    translations: {
      en: {
        topic: 'Frontend expertise & quality',
        quote:
          'She consistently demonstrates her extensive experience as a frontend developer, bringing a wealth of knowledge and expertise to the table.',
        relationship: 'Former Manager at SoftwareOne',
      },
      es: {
        topic: 'Experiencia frontend y calidad',
        quote:
          'Maribel demuestra constantemente su amplia experiencia como desarrolladora frontend y aporta sólidos conocimientos especializados.',
        relationship: 'Fue su gerente en SoftwareOne',
      },
    },
  },
  {
    name: 'Guillermo Guirales',
    translations: {
      en: {
        topic: 'Analytical thinking & problem-solving',
        quote:
          'Maribel not only contributes her technical knowledge to projects but also adds value with her analytical perspective and her ability to solve complex problems effectively.',
        relationship: 'Former Manager at Dinntec',
      },
      es: {
        topic: 'Pensamiento analítico y resolución de problemas',
        quote:
          'Maribel aporta sus conocimientos técnicos a los proyectos y añade valor con su perspectiva analítica y su capacidad para resolver problemas complejos de manera eficaz.',
        relationship: 'Fue su gerente en Dinntec',
      },
    },
  },
];
