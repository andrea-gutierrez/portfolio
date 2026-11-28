import { Component, computed, input } from '@angular/core';
import { Language } from '../language';
import {
  ANGULAR_TECHNOLOGIES,
  TECHNICAL_EXPERTISE_TRANSLATIONS,
} from './technical-expertise.translations';

@Component({
  selector: 'app-technical-expertise',
  standalone: true,
  host: {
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
}
