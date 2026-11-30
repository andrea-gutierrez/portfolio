import { Language } from '../language';

interface EducationTranslation {
  readonly title: string;
  readonly university: string;
  readonly degree: string;
  readonly location: string;
  readonly languages: string;
  readonly proficiency: readonly { readonly name: string; readonly level: string }[];
}

export const EDUCATION_TRANSLATIONS = {
  en: {
    title: 'Education and languages',
    university: 'University education',
    degree: 'Electronic Engineering',
    location: 'Institución Universitaria Salazar y Herrera, Colombia',
    languages: 'Languages',
    proficiency: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2+ (Upper intermediate)' },
    ],
  },
  es: {
    title: 'Estudios e idiomas',
    university: 'Formación universitaria',
    degree: 'Ingeniería Electrónica',
    location: 'Institución Universitaria Salazar y Herrera, Colombia',
    languages: 'Idiomas',
    proficiency: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'B2+ (Intermedio alto)' },
    ],
  },
} satisfies Record<Language, EducationTranslation>;
