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
    expect(page.querySelector('h1')?.textContent).toContain('Hola, soy');

    page.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(location.path() || '/').toBe('/');
    expect(page.querySelector('h1')?.textContent).toContain("Hi, I'm");

    const navigation = firstValueFrom(
      TestBed.inject(Router).events.pipe(filter((event) => event instanceof NavigationEnd)),
    );
    location.back();
    await navigation;
    await fixture.whenStable();
    expect(location.path()).toBe('/es');
    expect(page.querySelector('h1')?.textContent).toContain('Hola, soy');
  });

  it('renders the English tagline and biography and switches both to Spanish and back', async () => {
    const fixture = await openHero();
    const hero: HTMLElement = fixture.nativeElement;
    const readProfile = () => ({
      tagline: hero.querySelector('.hero__tagline')?.textContent?.trim(),
      bio: hero.querySelector('.hero__bio')?.textContent?.trim(),
    });
    const englishProfile = {
      tagline: 'Enterprise dashboards with Angular and TypeScript.',
      bio: 'I have 6+ years of experience building software. I’ve implemented reactive state management with RxJS and NgRx and led frontend development for a React platform from the ground up.',
    };

    expect(readProfile()).toEqual(englishProfile);

    hero.querySelector<HTMLButtonElement>('button[lang="es"]')!.click();
    await fixture.whenStable();
    expect(readProfile()).toEqual({
      tagline: 'Dashboards empresariales con Angular y TypeScript.',
      bio: 'Tengo más de 6 años de experiencia desarrollando software. He implementado gestión reactiva del estado con RxJS y NgRx y lideré el desarrollo frontend de una plataforma en React desde cero.',
    });
    expect(TestBed.inject(Location).path()).toBe('/es');

    hero.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(readProfile()).toEqual(englishProfile);
  });

  it('renders the portrait and contact links in the active language', async () => {
    const fixture = await openHero('/es');
    const hero: HTMLElement = fixture.nativeElement.querySelector('app-hero');
    const portrait = hero.querySelector('img');

    expect(portrait?.getAttribute('src')).toBe('/professional-profile/maribel-gutierrez.webp');
    expect(portrait?.getAttribute('alt')).toBe('Retrato de Maribel Andrea Gutierrez');
    expect(hero.querySelector('.hero__bio')?.compareDocumentPosition(portrait!) ?? 0).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(Array.from(hero.querySelectorAll('a'), (link) => link.textContent.trim())).toEqual([
      'Ver experiencia',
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
      'View experience',
      'LinkedIn',
      'GitHub',
      'Email',
    ]);
  });

  it.each([
    ['/', '/professional-experience'],
    ['/es', '/es/professional-experience'],
  ])('opens and focuses professional experience from %s', async (home, experience) => {
    const fixture = await openHero(home);
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const page: HTMLElement = fixture.nativeElement;
    const primaryLink = page.querySelector<HTMLAnchorElement>('app-hero .hero__link--primary');
    const experienceHeading = page.querySelector('#professional-experience h2');

    expect(primaryLink?.getAttribute('href')).toBe(experience);
    primaryLink?.click();
    await fixture.whenStable();

    expect(TestBed.inject(Location).path()).toBe(experience);
    expect(scrollToAnchor).toHaveBeenCalledExactlyOnceWith('professional-experience');
    expect(document.activeElement).toBe(experienceHeading);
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
