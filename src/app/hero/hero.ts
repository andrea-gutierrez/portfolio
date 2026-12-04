import { DOCUMENT, NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Language } from '../language';
import {
  LINKEDIN_PROFILE_URL,
  PORTFOLIO_CV_URL,
  PORTFOLIO_EMAIL_URL,
  SVELTE_FORMS_TITLE_ID,
} from '../portfolio-profile';
import { HERO_TRANSLATIONS } from './hero.translations';

const PORTFOLIO_CANONICAL_URLS = {
  en: 'https://www.maribel-gutierrez.dev/',
  es: 'https://www.maribel-gutierrez.dev/es',
} as const;

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RouterLink],
  host: { style: 'display: block' },
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heroTitle');

  protected readonly name = 'Maribel Andrea Gutierrez';
  protected readonly linkedinProfileUrl = LINKEDIN_PROFILE_URL;
  protected readonly emailUrl = PORTFOLIO_EMAIL_URL;
  protected readonly cvUrl = PORTFOLIO_CV_URL;
  readonly language = input.required<Language>();
  readonly projectsLink = input.required<string[]>();
  readonly sectionNavigationInfo = input.required<symbol>();
  readonly focusHeading = input(false);
  protected readonly svelteFormsFragment = SVELTE_FORMS_TITLE_ID;
  protected readonly content = computed(() => HERO_TRANSLATIONS[this.language()]);

  constructor() {
    afterNextRender({
      write: () => {
        if (this.focusHeading()) {
          this.heading().nativeElement.focus();
        }
      },
    });

    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      this.title.setTitle(`${this.name} | ${HERO_TRANSLATIONS[language].role}`);
      this.meta.updateTag({
        name: 'description',
        content: HERO_TRANSLATIONS[language].description,
      });

      const canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonical) {
        canonical.href = PORTFOLIO_CANONICAL_URLS[language];
      } else {
        const link = this.document.createElement('link');
        link.rel = 'canonical';
        link.href = PORTFOLIO_CANONICAL_URLS[language];
        this.document.head.append(link);
      }
    });
  }
}
