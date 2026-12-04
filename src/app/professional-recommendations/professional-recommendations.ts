import { Component, computed, input } from '@angular/core';
import { Language } from '../language';
import { LINKEDIN_PROFILE_URL } from '../portfolio-profile';
import {
  PROFESSIONAL_RECOMMENDATIONS,
  PROFESSIONAL_RECOMMENDATIONS_TRANSLATIONS,
} from './professional-recommendations.translations';

@Component({
  selector: 'app-professional-recommendations',
  standalone: true,
  host: {
    style: 'display: block',
    role: 'region',
    'aria-labelledby': 'professional-recommendations-title',
  },
  templateUrl: './professional-recommendations.html',
  styleUrl: './professional-recommendations.css',
})
export class ProfessionalRecommendations {
  readonly language = input.required<Language>();
  protected readonly content = computed(
    () => PROFESSIONAL_RECOMMENDATIONS_TRANSLATIONS[this.language()],
  );
  protected readonly recommendations = PROFESSIONAL_RECOMMENDATIONS;
  protected readonly sourceUrl = LINKEDIN_PROFILE_URL;
}
