import { Component, computed, input } from '@angular/core';
import { Language } from '../language';
import { EDUCATION_TRANSLATIONS } from './education.translations';

@Component({
  selector: 'app-education',
  standalone: true,
  host: {
    class: 'education',
    style: 'display: block',
    role: 'region',
    'aria-labelledby': 'education-title',
  },
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  readonly language = input.required<Language>();
  protected readonly content = computed(() => EDUCATION_TRANSLATIONS[this.language()]);
}
