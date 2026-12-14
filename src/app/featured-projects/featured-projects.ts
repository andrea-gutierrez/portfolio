import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Language } from '../language';
import { projectLink } from './featured-projects.routes';
import {
  FEATURED_PROJECTS,
  FEATURED_PROJECTS_TRANSLATIONS,
} from './featured-projects.translations';

@Component({
  selector: 'app-featured-projects',
  imports: [NgOptimizedImage, RouterLink],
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
  // The portfolio layout stays mounted when visitors scroll or switch languages.
  protected readonly isProjectsEntry =
    inject(ActivatedRoute).snapshot.url.at(-1)?.path === 'featured-projects';
  protected readonly content = computed(() => FEATURED_PROJECTS_TRANSLATIONS[this.language()]);
  protected readonly cards = computed(() => {
    const language = this.language();
    const { statuses } = this.content();
    return FEATURED_PROJECTS.map(({ id, team, status, translations }) => {
      const { cardTitle, cardSummary, cardStack, cardStatus, coverAlt } = translations[language];
      return {
        id,
        team,
        status: cardStatus ?? statuses[status],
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
