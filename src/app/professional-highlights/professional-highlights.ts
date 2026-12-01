import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../language';
import { PROFESSIONAL_HIGHLIGHTS_TRANSLATIONS } from './professional-highlights.translations';

@Component({
  selector: 'app-professional-highlights',
  standalone: true,
  imports: [RouterLink],
  host: {
    style: 'display: block; padding-block: clamp(2.75rem, 5vw, 4.5rem) clamp(4rem, 8vw, 7rem); background: var(--color-background)',
    role: 'region',
    'aria-labelledby': 'highlights-title',
  },
  templateUrl: './professional-highlights.html',
  styleUrl: './professional-highlights.css',
})
export class ProfessionalHighlights {
  readonly language = input.required<Language>();
  readonly experienceLink = input.required<string[]>();
  readonly projectsLink = input.required<string[]>();
  readonly sectionNavigationInfo = input.required<symbol>();
  protected readonly content = computed(() => PROFESSIONAL_HIGHLIGHTS_TRANSLATIONS[this.language()]);
}
