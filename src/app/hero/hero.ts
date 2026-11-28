import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Language } from '../language';
import { LINKEDIN_PROFILE_URL } from '../portfolio-profile';
import { HERO_LANGUAGE_LABELS, HERO_TRANSLATIONS } from './hero.translations';

@Component({
  selector: 'app-hero',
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
  readonly language = input.required<Language>();
  readonly focusHeading = input(false);
  readonly languageChange = output<Language>();
  protected readonly languageLabels = HERO_LANGUAGE_LABELS;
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
    });
  }
}
