import { TestBed } from '@angular/core/testing';
import { Location, ViewportScroller } from '@angular/common';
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
    expect(page.querySelector('.hero__role')?.textContent?.trim()).toBe('Ingeniera frontend sénior.');

    page.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(location.path() || '/').toBe('/');
    expect(page.querySelector('.hero__role')?.textContent?.trim()).toBe('Senior Frontend Engineer.');

    const navigation = firstValueFrom(
      TestBed.inject(Router).events.pipe(filter((event) => event instanceof NavigationEnd)),
    );
    location.back();
    await navigation;
    await fixture.whenStable();
    expect(location.path()).toBe('/es');
    expect(page.querySelector('.hero__role')?.textContent?.trim()).toBe('Ingeniera frontend sénior.');
  });

  it('renders the pitch and experience before the case study in both languages', async () => {
    const fixture = await openHero();
    const hero: HTMLElement = fixture.nativeElement;
    const tagline = hero.querySelector('.hero__tagline');
    const experience = hero.querySelector('.hero__experience');
    const englishTagline =
      'I’ve built everything from inventory applications to interfaces that display vital signs in real time. I specialize in Angular and TypeScript and have also worked with React and Svelte.';
    const englishExperience = '6+ years of software development experience.';

    expect(hero.querySelector('h1')?.textContent?.trim()).toBe('Maribel Andrea Gutierrez');
    expect(tagline?.textContent?.trim()).toBe(englishTagline);
    expect(experience?.textContent?.trim()).toBe(englishExperience);
    expect(tagline?.nextElementSibling).toBe(experience);
    expect(experience?.nextElementSibling?.querySelector('.hero__link--primary')).toBeTruthy();

    hero.querySelector<HTMLButtonElement>('button[lang="es"]')!.click();
    await fixture.whenStable();
    expect(tagline?.textContent?.trim()).toBe(
      'He desarrollado desde aplicaciones de inventario hasta interfaces que muestran signos vitales en tiempo real. Me especializo en Angular y TypeScript y también he trabajado con React y Svelte.',
    );
    expect(experience?.textContent?.trim()).toBe('Más de 6 años desarrollando software.');
    expect(TestBed.inject(Location).path()).toBe('/es');

    hero.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(tagline?.textContent?.trim()).toBe(englishTagline);
    expect(experience?.textContent?.trim()).toBe(englishExperience);
  });

  it('renders the portrait and contact links in the active language', async () => {
    const fixture = await openHero('/es');
    const hero: HTMLElement = fixture.nativeElement.querySelector('app-hero');
    const portrait = hero.querySelector('img');

    expect(portrait?.getAttribute('src')).toBe('/professional-profile/maribel-gutierrez.webp');
    expect(portrait?.getAttribute('alt')).toBe('Retrato de Maribel Andrea Gutierrez');
    expect(hero.querySelector('.hero__tagline')?.compareDocumentPosition(portrait!) ?? 0).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(Array.from(hero.querySelectorAll('a'), (link) => link.textContent.trim())).toEqual([
      'Cómo unifiqué la validación en formularios existentes',
      'LinkedIn',
      'GitHub',
      'Correo',
    ]);
    expect(
      hero.querySelector('a[href="https://www.linkedin.com/in/maribel-gutierrez/"]'),
    ).toBeTruthy();
    expect(hero.querySelector('a[href="https://github.com/andrea-gutierrez"]')).toBeTruthy();
    expect(hero.querySelector('a[href="mailto:maribell426@hotmail.com"]')).toBeTruthy();
    expect(hero.querySelectorAll('.hero__links a svg[aria-hidden="true"]')).toHaveLength(3);

    const english: HTMLButtonElement = fixture.nativeElement.querySelector('button[lang="en"]');
    english.click();
    await fixture.whenStable();
    expect(hero.querySelector('img')?.getAttribute('alt')).toBe(
      'Portrait of Maribel Andrea Gutierrez',
    );
    expect(Array.from(hero.querySelectorAll('a'), (link) => link.textContent.trim())).toEqual([
      'How I standardized validations across existing forms',
      'LinkedIn',
      'GitHub',
      'Email',
    ]);
  });

  it.each([
    ['/?source=portfolio', '/featured-projects'],
    ['/es?source=portfolio', '/es/featured-projects'],
  ])('opens and focuses the Svelte case from %s', async (home, projects) => {
    const fixture = await openHero(home);
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const page: HTMLElement = fixture.nativeElement;
    const primaryLink = page.querySelector<HTMLAnchorElement>('app-hero .hero__link--primary');
    const fragment = 'featured-project-svelte-forms-title';
    const caseHeading = page.querySelector('#' + fragment);
    const panel = caseHeading?.closest<HTMLElement>('[role="tabpanel"]');
    const destination = projects + '?source=portfolio#' + fragment;

    page.querySelector<HTMLButtonElement>('#featured-project-eira-tab')!.click();
    await fixture.whenStable();
    expect(panel?.hidden).toBe(true);
    expect(primaryLink?.getAttribute('href')).toBe(destination);
    primaryLink?.click();
    await fixture.whenStable();

    expect(TestBed.inject(Location).path(true)).toBe(destination);
    expect(panel?.hidden).toBe(false);
    expect(scrollToAnchor).toHaveBeenCalledExactlyOnceWith(fragment);
    expect(document.activeElement).toBe(caseHeading);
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
