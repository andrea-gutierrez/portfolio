import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../language';
import { LINKEDIN_PROFILE_URL, SVELTE_FORMS_TITLE_ID } from '../portfolio-profile';
import { PROFESSIONAL_EXPERIENCE_TRANSLATIONS } from './professional-experience.translations';

const EMPLOYMENT_HISTORY = [
  { id: 'anelen-amplify', company: 'Anelen Amplify', start: '2025-02', end: '2025-12' },
  {
    id: 'softwareone',
    company: 'SoftwareOne',
    start: '2021-09',
    end: '2024-03',
    caseFragment: SVELTE_FORMS_TITLE_ID,
  },
  {
    id: 'dinntec',
    company: 'Dinntec',
    start: '2017-02',
    end: '2021-05',
    caseFragment: 'featured-project-eira-title',
  },
  { id: 'ez-apps', company: 'EZ Apps', start: '2016-08', end: '2017-02' },
] as const;

@Component({
  selector: 'app-professional-experience',
  standalone: true,
  imports: [RouterLink],
  host: {
    class: 'experience',
    style: 'display: block',
    role: 'region',
    'aria-labelledby': 'professional-experience-title',
  },
  templateUrl: './professional-experience.html',
  styleUrl: './professional-experience.css',
})
export class ProfessionalExperience {
  readonly language = input.required<Language>();
  readonly projectsLink = input.required<string[]>();
  readonly sectionNavigationInfo = input.required<symbol>();
  protected readonly content = computed(
    () => PROFESSIONAL_EXPERIENCE_TRANSLATIONS[this.language()],
  );
  protected readonly linkedinProfileUrl = LINKEDIN_PROFILE_URL;
  protected readonly smartGlassFragment = 'featured-project-smart-glass-title';
  protected readonly entries = computed(() => {
    const formatter = new Intl.DateTimeFormat(this.language(), {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });

    return EMPLOYMENT_HISTORY.map((entry) => ({
      ...entry,
      ...this.content().roles[entry.id],
      caseFragment: 'caseFragment' in entry ? entry.caseFragment : null,
      startLabel: formatter.format(new Date(entry.start)),
      endLabel: formatter.format(new Date(entry.end)),
    }));
  });
}
