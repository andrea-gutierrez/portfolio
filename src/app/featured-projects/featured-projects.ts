import { Component, computed, input, linkedSignal } from '@angular/core';
import { Language } from '../language';
import {
  FEATURED_PROJECTS,
  FEATURED_PROJECTS_TRANSLATIONS,
} from './featured-projects.translations';
import { ImageSlider } from './image-slider/image-slider';
import { ProjectTabs } from './project-tabs/project-tabs';

@Component({
  selector: 'app-featured-projects',
  standalone: true,
  imports: [ImageSlider, ProjectTabs],
  host: {
    class: 'projects',
    style: 'display: block',
    role: 'region',
    'aria-labelledby': 'featured-projects-title',
  },
  templateUrl: './featured-projects.html',
  styleUrl: './featured-projects.css',
})
export class FeaturedProjects {
  readonly language = input.required<Language>();
  readonly caseStudyNavigation = input<{ readonly fragment: string | null }>();
  protected readonly content = computed(() => FEATURED_PROJECTS_TRANSLATIONS[this.language()]);
  private readonly projects = FEATURED_PROJECTS.map((project) => ({
    ...project,
    tabId: `featured-project-${project.id}`,
    headingId: `featured-project-${project.id}-title`,
  }));
  protected readonly projectPanels = computed(() => {
    const language = this.language();
    return this.projects.map((project) => ({
      ...project,
      translation: project.translations[language],
      slides: project.images?.map(({ translations, ...image }) => ({
        ...image,
        ...translations[language],
      })),
    }));
  });
  protected readonly tabs = computed(() =>
    this.projectPanels().map((project) => ({
      id: project.tabId,
      label: project.translation.tabLabel,
    })),
  );
  protected readonly selectedProjectIndex = linkedSignal({
    source: this.caseStudyNavigation,
    computation: (navigation, previous): number => {
      const index = this.projects.findIndex(
        (project) => project.headingId === navigation?.fragment,
      );
      return index >= 0 ? index : (previous?.value ?? 0);
    },
  });
}
