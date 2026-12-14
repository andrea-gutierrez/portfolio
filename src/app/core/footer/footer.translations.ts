import { Language } from '../../language';

const copyright = (year: number): string => `© ${year} Maribel Andrea Gutierrez`;

export const FOOTER_TRANSLATIONS = {
  en: copyright,
  es: copyright,
} satisfies Record<Language, (year: number) => string>;
