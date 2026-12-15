import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { App } from '../app';
import { routes } from '../app.routes';

describe('Hero', () => {
  async function openHero(url = '/') {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    router.setUpLocationChangeListener();
    await router.navigateByUrl(url);
    await fixture.whenStable();
    return fixture;
  }

  it('opens /es in Spanish and restores it after navigating back', async () => {
    const fixture = await openHero('/es');
    const page: HTMLElement = fixture.nativeElement;
    const location = TestBed.inject(Location);
    expect(page.querySelector('.hero__role')?.textContent?.trim()).toBe(
      'Ingeniera frontend sénior.',
    );

    page.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(location.path() || '/').toBe('/');
    expect(page.querySelector('.hero__role')?.textContent?.trim()).toBe('Senior Frontend Engineer');

    const navigation = firstValueFrom(
      TestBed.inject(Router).events.pipe(filter((event) => event instanceof NavigationEnd)),
    );
    location.back();
    await navigation;
    await fixture.whenStable();
    expect(location.path()).toBe('/es');
    expect(page.querySelector('.hero__role')?.textContent?.trim()).toBe(
      'Ingeniera frontend sénior.',
    );
  });

  it('renders the pitch, experience, and primary technologies in both languages', async () => {
    const fixture = await openHero();
    const hero: HTMLElement = fixture.nativeElement;
    const tagline = hero.querySelector('.hero__tagline');
    const experience = hero.querySelector('.hero__experience');
    const englishTagline =
      'I build frontends designed to evolve and help teams build better software.';
    const englishExperience =
      'Experienced in enterprise applications, frontend architecture, and technical leadership, with a broader engineering perspective shaped by backend development and embedded systems.';
    const technologies = hero.querySelector('.hero__technologies');
    const profile = hero.querySelector('.hero__profile');

    expect(hero.querySelector('h1')?.textContent?.trim()).toBe('Maribel Andrea Gutierrez');
    expect(tagline?.textContent?.trim()).toBe(englishTagline);
    expect(experience?.textContent?.trim()).toBe(englishExperience);
    expect(tagline?.nextElementSibling).toBe(experience);
    expect(experience?.nextElementSibling).toBe(technologies);
    expect(technologies?.nextElementSibling).toBe(profile);
    expect(profile?.nextElementSibling?.classList.contains('hero__actions')).toBe(true);
    expect(profile?.querySelectorAll('li > svg[aria-hidden="true"]')).toHaveLength(3);
    expect(technologies?.getAttribute('aria-label')).toBe('Core technologies');
    expect(
      Array.from(technologies?.querySelectorAll('li') ?? [], (item) => item.textContent.trim()),
    ).toEqual(['TypeScript', 'Angular', 'React', 'Next.js', 'RxJS', 'NgRx']);
    expect(
      Array.from(profile?.querySelectorAll('li') ?? [], (item) => item.textContent.trim()),
    ).toEqual([
      'Medellín, Colombia · UTC−5',
      '6+ years of engineering experience · International teams',
      'Open to opportunities · Remote, hybrid & on-site',
    ]);

    hero.querySelector<HTMLButtonElement>('button[lang="es"]')!.click();
    await fixture.whenStable();
    expect(tagline?.textContent?.trim()).toBe(
      'Desarrollo interfaces frontend pensadas para evolucionar y ayudo a los equipos a crear mejor software.',
    );
    expect(experience?.textContent?.trim()).toBe(
      'Tengo experiencia en aplicaciones empresariales, arquitectura frontend y liderazgo técnico, con una perspectiva de ingeniería más amplia gracias a mi trayectoria en backend y sistemas embebidos.',
    );
    expect(
      Array.from(profile?.querySelectorAll('li') ?? [], (item) => item.textContent.trim()),
    ).toEqual([
      'Medellín, Colombia · UTC−5',
      'Más de 6 años de experiencia en ingeniería · Equipos internacionales',
      'Abierta a oportunidades · Remoto, híbrido y presencial',
    ]);
    expect(technologies?.getAttribute('aria-label')).toBe('Tecnologías principales');
    expect(TestBed.inject(Location).path()).toBe('/es');

    hero.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(tagline?.textContent?.trim()).toBe(englishTagline);
    expect(experience?.textContent?.trim()).toBe(englishExperience);
  });

  it('renders the portrait and puts the CV download first in both languages', async () => {
    const fixture = await openHero('/es');
    const hero: HTMLElement = fixture.nativeElement.querySelector('app-hero');
    const portrait = hero.querySelector('img');

    expect(portrait?.getAttribute('src')).toBe('/professional-profile/maribel-gutierrez.webp');
    expect(portrait?.getAttribute('alt')).toBe('Retrato de Maribel Andrea Gutierrez');
    expect(hero.querySelector('.hero__tagline')?.compareDocumentPosition(portrait!) ?? 0).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(Array.from(hero.querySelectorAll('a'), (link) => link.textContent.trim())).toEqual([
      'Descargar CV (en inglés)',
      'LinkedIn',
      'Correo',
    ]);
    const primaryLink = hero.querySelector('.hero__link--primary');
    expect(primaryLink).toBe(hero.querySelector('a'));
    expect(primaryLink?.getAttribute('href')).toBe(
      '/cv/Maribel-Gutierrez-Senior-Frontend-Engineer-CV-EN.pdf',
    );
    expect(primaryLink?.getAttribute('download')).toBe(
      'Maribel-Gutierrez-Senior-Frontend-Engineer-CV-EN.pdf',
    );
    expect(
      hero.querySelector('a[href="https://www.linkedin.com/in/maribel-gutierrez/"]'),
    ).toBeTruthy();
    expect(hero.querySelector('a[href="mailto:maribel.gutierrez.dev@gmail.com"]')).toBeTruthy();
    expect(hero.querySelectorAll('.hero__actions a svg[aria-hidden="true"]')).toHaveLength(3);

    const english: HTMLButtonElement = fixture.nativeElement.querySelector('button[lang="en"]');
    english.click();
    await fixture.whenStable();
    expect(primaryLink?.getAttribute('download')).toBe(
      'Maribel-Gutierrez-Senior-Frontend-Engineer-CV-EN.pdf',
    );
    expect(hero.querySelector('img')?.getAttribute('alt')).toBe(
      'Portrait of Maribel Andrea Gutierrez',
    );
    expect(Array.from(hero.querySelectorAll('a'), (link) => link.textContent.trim())).toEqual([
      'Download CV',
      'LinkedIn',
      'Email',
    ]);
  });

  it('offers the skip action first and moves focus to the hero heading', async () => {
    const fixture = await openHero();
    const hero: HTMLElement = fixture.nativeElement;
    const skip = hero.querySelector<HTMLButtonElement>('button');
    const heading = hero.querySelector('h1');

    expect(skip?.textContent?.trim()).toBe('Skip to content');
    expect(heading?.tabIndex).toBe(-1);

    skip?.click();

    expect(document.activeElement).toBe(heading);
  });

  it('localizes the skip action and exposes the selected language', async () => {
    const fixture = await openHero();
    const hero: HTMLElement = fixture.nativeElement;
    const english = hero.querySelector<HTMLButtonElement>('button[lang="en"]');
    const spanish = hero.querySelector<HTMLButtonElement>('button[lang="es"]');

    expect(english?.textContent?.trim()).toBe('EN');
    expect(english?.getAttribute('aria-label')).toBe('English');
    expect(english?.getAttribute('aria-pressed')).toBe('true');
    expect(spanish?.textContent?.trim()).toBe('ES');
    expect(spanish?.getAttribute('aria-label')).toBe('Español');

    spanish?.focus();
    spanish?.click();
    await fixture.whenStable();

    expect(hero.querySelector('button')?.textContent?.trim()).toBe('Saltar al contenido');
    expect(hero.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe(
      'Idioma de la página',
    );
    expect(english?.getAttribute('aria-pressed')).toBe('false');
    expect(spanish?.getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(spanish);
  });
});
