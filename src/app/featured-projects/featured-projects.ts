import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../language';
import { projectLink } from './featured-projects.routes';
import {
  FEATURED_PROJECTS,
  FEATURED_PROJECTS_TRANSLATIONS,
} from './featured-projects.translations';

@Component({
  selector: 'app-featured-projects',
  imports: [RouterLink],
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
  protected readonly cards = computed(() => {
    const language = this.language();
    return FEATURED_PROJECTS.map(({ id, team, translations }) => {
      const { cardTitle, cardSummary, cardStack, coverAlt } = translations[language];
      return {
        id,
        team,
        title: cardTitle,
        summary: cardSummary,
        stack: cardStack,
        link: projectLink(language, id),
        cover: `/featured-projects/${id}-cover`,
        coverAlt,
      };
    });
  });
}
