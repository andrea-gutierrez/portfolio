import { Language } from '../../language';

export const IMAGE_SLIDER_TRANSLATIONS = {
  en: {
    label: 'Project images',
    previous: 'Previous image',
    next: 'Next image',
  },
  es: {
    label: 'Imágenes del proyecto',
    previous: 'Imagen anterior',
    next: 'Imagen siguiente',
  },
} satisfies Record<Language, Record<'label' | 'previous' | 'next', string>>;
