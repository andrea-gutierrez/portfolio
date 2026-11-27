import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { FeaturedProjects } from '../featured-projects/featured-projects';
import { Language } from '../language';
import { ProfessionalHighlights } from '../professional-highlights/professional-highlights';
import { HERO_LANGUAGE_LABELS, HERO_TRANSLATIONS } from './hero.translations';

@Component({
  selector: 'app-hero',
  host: { style: 'display: block' },
  imports: [ProfessionalHighlights, FeaturedProjects],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly segments = toSignal(inject(ActivatedRoute).url, { requireSync: true });
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heroTitle');

  protected readonly name = 'Maribel Andrea Gutierrez';
  protected readonly language = computed<Language>(() =>
    this.segments()[0]?.path === 'es' ? 'es' : 'en',
  );
  protected readonly languageLabels = HERO_LANGUAGE_LABELS;
  protected readonly content = computed(() => HERO_TRANSLATIONS[this.language()]);

  constructor() {
    const info = this.router.currentNavigation()?.extras.info;
    if (
      typeof info === 'object' &&
      info !== null &&
      'focusHeading' in info &&
      info.focusHeading === true
    ) {
      afterNextRender({ write: () => this.heading().nativeElement.focus() });
    }

    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      this.title.setTitle(`${this.name} | ${HERO_TRANSLATIONS[language].role}`);
      this.meta.updateTag({
        name: 'description',
        content: HERO_TRANSLATIONS[language].description,
      });
    });
  }

  protected setLanguage(language: Language): Promise<boolean> {
    return this.router.navigate([language === 'es' ? '/es' : '/'], {
      queryParamsHandling: 'preserve',
      preserveFragment: true,
    });
  }
}
