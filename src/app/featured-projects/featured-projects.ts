import { Component, computed, input } from '@angular/core';
import { Language } from '../language';
import { FEATURED_PROJECT, FEATURED_PROJECTS_TRANSLATIONS } from './featured-projects.translations';

@Component({
  selector: 'app-featured-projects',
  standalone: true,
  host: {
    style: 'display: block',
    role: 'region',
    'aria-labelledby': 'featured-projects-title',
  },
  templateUrl: './featured-projects.html',
  styleUrl: './featured-projects.css',
})
export class FeaturedProjects {
  readonly language = input.required<Language>();
  protected readonly content = computed(() => FEATURED_PROJECTS_TRANSLATIONS[this.language()]);
  protected readonly project = FEATURED_PROJECT;
}
