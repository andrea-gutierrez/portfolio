import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../language';
import { projectLink } from '../featured-projects/featured-projects.routes';
import { SVELTE_FORMS_PROJECT_ID } from '../portfolio-profile';
import { PROFESSIONAL_EXPERIENCE_TRANSLATIONS } from './professional-experience.translations';

const EMPLOYMENT_HISTORY = [
  {
    id: 'anelen-amplify',
    company: 'Anelen Amplify',
    start: '2025-02',
    end: '2025-12',
    technologies: ['Next.js', 'React', 'TypeScript', 'Sanity CMS'],
  },
  {
    id: 'softwareone',
    company: 'SoftwareOne',
    start: '2021-09',
    end: '2024-03',
    projectId: SVELTE_FORMS_PROJECT_ID,
    technologies: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Nx', 'Svelte'],
  },
  {
    id: 'dinntec',
    company: 'Dinntec',
    start: '2017-02',
    end: '2021-05',
    projectId: 'eira',
    technologies: ['Angular', 'Python', 'Flutter'],
  },
  { id: 'ez-apps', company: 'EZ Apps', start: '2016-08', end: '2017-02', technologies: [] },
] as const;

@Component({
  selector: 'app-professional-experience',
  standalone: true,
  imports: [NgOptimizedImage, RouterLink],
  host: {
    class: 'experience',
    style: 'display: block; color: var(--color-text-muted); line-height: var(--font-body-leading)',
    role: 'region',
    'aria-labelledby': 'professional-experience-title',
  },
  templateUrl: './professional-experience.html',
  styleUrl: './professional-experience.css',
})
export class ProfessionalExperience {
  readonly language = input.required<Language>();
  protected readonly content = computed(
    () => PROFESSIONAL_EXPERIENCE_TRANSLATIONS[this.language()],
  );
  protected readonly smartGlassLink = computed(() => projectLink(this.language(), 'smart-glass'));
  protected readonly entries = computed(() => {
    const formatter = new Intl.DateTimeFormat(this.language(), {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });

    return EMPLOYMENT_HISTORY.map((entry) => ({
      ...entry,
      ...this.content().roles[entry.id],
      technologies: [
        ...entry.technologies,
        ...this.content().roles[entry.id].localizedTechnologies,
      ],
      projectLink: 'projectId' in entry ? projectLink(this.language(), entry.projectId) : null,
      startLabel: formatter.format(new Date(entry.start)),
      endLabel: formatter.format(new Date(entry.end)),
    }));
  });
}
