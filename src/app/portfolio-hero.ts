import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';

const copy = {
  en: {
    introduction: "Hi, I'm",
    role: 'Senior Frontend Engineer',
    tagline: 'Frontend engineering for enterprise applications.',
    bio: 'Electronic Engineer with 6+ years of experience building software solutions, specializing in Angular, TypeScript, frontend architecture and enterprise applications.',
    linkedin: 'View LinkedIn profile',
    language: 'Page language',
  },
  es: {
    introduction: 'Hola, soy',
    role: 'Ingeniera frontend sénior',
    tagline: 'Ingeniería frontend para aplicaciones empresariales.',
    bio: 'Ingeniera electrónica con más de 6 años de experiencia desarrollando soluciones de software, especializada en Angular, TypeScript, arquitectura frontend y aplicaciones empresariales.',
    linkedin: 'Ver perfil de LinkedIn',
    language: 'Idioma de la página',
  },
} as const;

type Language = keyof typeof copy;

@Component({
  selector: 'app-portfolio-hero',
  templateUrl: './portfolio-hero.html',
  styleUrl: './portfolio-hero.css',
})
export class PortfolioHero {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);

  protected readonly name = 'Maribel Andrea Gutierrez';
  protected readonly language = signal<Language>('en');
  protected readonly content = computed(() => copy[this.language()]);

  constructor() {
    this.setLanguage('en');
  }

  protected setLanguage(language: Language): void {
    this.language.set(language);
    this.document.documentElement.lang = language;
    this.title.setTitle(`${this.name} | ${copy[language].role}`);
  }
}
