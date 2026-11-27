import { Component, computed, input } from '@angular/core';
import { Language } from '../language';
import { PROFESSIONAL_HIGHLIGHTS_TRANSLATIONS } from './professional-highlights.translations';

@Component({
  selector: 'app-professional-highlights',
  standalone: true,
  host: { style: 'display: block' },
  templateUrl: './professional-highlights.html',
  styleUrl: './professional-highlights.css',
})
export class ProfessionalHighlights {
  readonly language = input.required<Language>();
  protected readonly content = computed(() => PROFESSIONAL_HIGHLIGHTS_TRANSLATIONS[this.language()]);
}
