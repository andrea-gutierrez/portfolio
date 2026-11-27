import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { Language } from '../language';
import { PAGE_DESCRIPTIONS } from '../page-metadata.translations';
import { ProfessionalHighlights } from '../professional-highlights/professional-highlights';

const HERO_TRANSLATIONS = {
  en: {
    introduction: "Hi, I'm",
    role: 'Senior Frontend Engineer',
    tagline: 'Enterprise dashboards with Angular and TypeScript.',
    bio: 'I have 6+ years of experience building software. I’ve implemented reactive state management with RxJS and NgRx and led frontend development for a React platform from the ground up.',
    linkedin: 'View LinkedIn profile',
    language: 'Page language',
    skipToContent: 'Skip to content',
  },
  es: {
    introduction: 'Hola, soy',
    role: 'Ingeniera frontend sénior',
    tagline: 'Dashboards empresariales con Angular y TypeScript.',
    bio: 'Tengo más de 6 años de experiencia desarrollando software. He implementado gestión reactiva del estado con RxJS y NgRx y lideré el desarrollo frontend de una plataforma en React desde cero.',
    linkedin: 'Ver perfil de LinkedIn',
    language: 'Idioma de la página',
    skipToContent: 'Saltar al contenido',
  },
} as const;

const HERO_LANGUAGE_LABELS = {
  en: { short: 'EN', name: 'English' },
  es: { short: 'ES', name: 'Español' },
} as const;

@Component({
  selector: 'app-portfolio-hero',
  host: {
    style:
      'display: block; --ink: #101c2a; --ivory: #f4f0e7; --muted: #c1cdd7; --accent: #b3e0c8; --rule: #425768;',
  },
  imports: [ProfessionalHighlights],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly segments = toSignal(inject(ActivatedRoute).url, { requireSync: true });

  protected readonly name = 'Maribel Andrea Gutierrez';
  protected readonly language = computed<Language>(() =>
    this.segments()[0]?.path === 'es' ? 'es' : 'en',
  );
  protected readonly languageLabels = HERO_LANGUAGE_LABELS;
  protected readonly content = computed(() => HERO_TRANSLATIONS[this.language()]);

  constructor() {
    effect(() => {
      const language = this.language();
      this.document.documentElement.lang = language;
      this.title.setTitle(`${this.name} | ${HERO_TRANSLATIONS[language].role}`);
      this.meta.updateTag({ name: 'description', content: PAGE_DESCRIPTIONS[language] });
    });
  }

  protected setLanguage(language: Language): Promise<boolean> {
    return this.router.navigate([language === 'es' ? '/es' : '/'], {
      queryParamsHandling: 'preserve',
      preserveFragment: true,
    });
  }
}
