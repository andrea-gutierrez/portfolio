import { Component, computed, input } from '@angular/core';
import { Language } from '../language';
import {
  LINKEDIN_PROFILE_URL,
  PORTFOLIO_CV_FILENAME,
  PORTFOLIO_CV_URL,
  PORTFOLIO_EMAIL_URL,
} from '../portfolio-profile';
import { CONTACT_TRANSLATIONS } from './contact.translations';

@Component({
  selector: 'app-contact',
  standalone: true,
  host: {
    class: 'contact',
    style: 'display: block; margin-block-start: calc(-0.5 * var(--space-section-gap))',
    role: 'region',
    'aria-labelledby': 'contact-title',
  },
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly language = input.required<Language>();
  protected readonly content = computed(() => CONTACT_TRANSLATIONS[this.language()]);
  protected readonly emailUrl = PORTFOLIO_EMAIL_URL;
  protected readonly emailAddress = PORTFOLIO_EMAIL_URL.slice('mailto:'.length);
  protected readonly linkedinProfileUrl = LINKEDIN_PROFILE_URL;
  protected readonly cvUrl = PORTFOLIO_CV_URL;
  protected readonly cvFilename = PORTFOLIO_CV_FILENAME;
}
