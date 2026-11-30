import { Component, computed, input } from '@angular/core';
import { Language } from '../language';
import {
  ANGULAR_TECHNOLOGIES,
  TECHNICAL_EXPERTISE_TRANSLATIONS,
} from './technical-expertise.translations';
import type { TechnicalExpertiseCategoryIcon } from './technical-expertise.translations';

const TECHNICAL_EXPERTISE_CATEGORY_ICONS: Record<TechnicalExpertiseCategoryIcon, string> = {
  frontend: 'M4 5h16v14H4z M4 9h16 M8 9v10 M8 13h12',
  architecture:
    'M9 3.5h6v5H9z M4 15.5h6v5H4z M14 15.5h6v5h-6z M12 8.5v3 M7 11.5h10 M7 11.5v4 M17 11.5v4',
  ui: 'M4 6h16 M4 12h16 M4 18h16 M8 4v4 M15 10v4 M10 16v4',
  quality: 'M20.2 11.2v.8a8.2 8.2 0 1 1-4.9-7.5 M8.5 11.5l2.3 2.3L20.5 4',
  tooling:
    'M7 18h10.5a3.5 3.5 0 0 0 .4-7 5.5 5.5 0 0 0-10.6-1.2A4.2 4.2 0 0 0 7 18z M12 16v-5 M10 13l2-2 2 2',
  backend:
    'M4 6c0-1.1 3.6-2 8-2s8 .9 8 2-3.6 2-8 2-8-.9-8-2z M4 6v12c0 1.1 3.6 2 8 2s8-.9 8-2V6 M4 12c0 1.1 3.6 2 8 2s8-.9 8-2',
  engineering: 'M9 9h6v6H9z M10 3v6 M14 3v6 M10 15v6 M14 15v6 M3 10h6 M3 14h6 M15 10h6 M15 14h6',
  ai: 'M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z M19 14l.9 3.1L23 18l-3.1.9L19 22l-.9-3.1L15 18l3.1-.9L19 14z',
};

@Component({
  selector: 'app-technical-expertise',
  standalone: true,
  host: {
    class: 'technical-expertise',
    style: 'display: block',
    role: 'region',
    'aria-labelledby': 'technical-expertise-title',
  },
  templateUrl: './technical-expertise.html',
  styleUrl: './technical-expertise.css',
})
export class TechnicalExpertise {
  readonly language = input.required<Language>();
  protected readonly content = computed(() => TECHNICAL_EXPERTISE_TRANSLATIONS[this.language()]);
  protected readonly angularTechnologies = ANGULAR_TECHNOLOGIES;
  protected readonly categoryIcons = TECHNICAL_EXPERTISE_CATEGORY_ICONS;
}
