import { TestBed } from '@angular/core/testing';
import { Location, ViewportScroller } from '@angular/common';
import { NavigationEnd, provideRouter, Router } from '@angular/router';
import { filter, firstValueFrom } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    });
  });

  it('renders the English hero and a link to the verified profile at /', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('h1')?.textContent?.trim()).toMatch(
      /Hi, I'm\s+Maribel Andrea Gutierrez\./,
    );
    expect(page.querySelector('main a')?.textContent?.trim()).toBe('View LinkedIn profile');
    expect(page.querySelector('main a')?.getAttribute('href')).toBe(
      'https://www.linkedin.com/in/maribel-gutierrez/',
    );
  });

  it('changes the hero and document language in both directions', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const english = page.querySelector<HTMLButtonElement>('button[lang="en"]')!;
    const spanish = page.querySelector<HTMLButtonElement>('button[lang="es"]')!;

    expect(english.getAttribute('aria-pressed')).toBe('true');
    spanish.click();
    await fixture.whenStable();
    expect(page.querySelector('h1')?.textContent).toContain('Hola, soy');
    expect(page.querySelector('main a')?.textContent?.trim()).toBe('Ver perfil de LinkedIn');
    expect(spanish.getAttribute('aria-pressed')).toBe('true');
    expect(english.getAttribute('aria-pressed')).toBe('false');
    expect(document.documentElement.lang).toBe('es');
    expect(document.title).toBe('Maribel Andrea Gutierrez | Ingeniera frontend sénior');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Maribel Andrea Gutierrez, ingeniera frontend sénior especializada en Angular, TypeScript, arquitectura frontend y aplicaciones empresariales.',
    );

    english.click();
    await fixture.whenStable();
    expect(page.querySelector('h1')?.textContent).toContain("Hi, I'm");
    expect(english.getAttribute('aria-pressed')).toBe('true');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Maribel Andrea Gutierrez | Senior Frontend Engineer');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Maribel Andrea Gutierrez, Senior Frontend Engineer specializing in Angular, TypeScript, frontend architecture and enterprise applications.',
    );
  });

  it('links to every section in Spanish and moves focus on activation, including the current link', async () => {
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    router.setUpLocationChangeListener();
    fixture.detectChanges();
    await router.navigateByUrl('/es?source=direct');
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const nav = page.querySelector('nav');
    const links = Array.from(nav?.querySelectorAll('a') ?? []);
    expect(nav?.getAttribute('aria-label')).toBe('Secciones del portafolio');
    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Inicio',
      'Destacados',
      'Proyectos',
      'Experiencia',
      'Experiencia técnica',
    ]);
    expect(nav?.querySelector('[aria-current="location"]')).toBe(links[0]);
    expect(links[2].getAttribute('href')).toBe('/es/featured-projects?source=direct');

    for (let activation = 0; activation < 2; activation++) {
      links[2].focus();
      links[2].click();
      await fixture.whenStable();
      expect(router.url).toBe('/es/featured-projects?source=direct');
      expect(nav?.querySelector('[aria-current="location"]')).toBe(links[2]);
      expect(document.activeElement).toBe(page.querySelector('#featured-projects-title'));
    }
    expect(scrollToAnchor).toHaveBeenCalledTimes(2);
    expect(scrollToAnchor).toHaveBeenLastCalledWith('featured-projects');

    const navigation = firstValueFrom(
      router.events.pipe(filter((event) => event instanceof NavigationEnd)),
    );
    TestBed.inject(Location).back();
    await navigation;
    await fixture.whenStable();
    expect(router.url).toBe('/es?source=direct');
    expect(nav?.querySelector('[aria-current="location"]')).toBe(links[0]);
  });

  it('opens the mobile navigation, closes it with Escape, and closes it on section activation', async () => {
    vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor').mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/es');
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const toggle = page.querySelector<HTMLButtonElement>('app-navbar button[aria-controls]')!;
    const restoreToggleFocus = vi.spyOn(toggle, 'focus');
    const nav = document.getElementById(toggle.getAttribute('aria-controls')!);
    const projectLink = nav?.querySelector<HTMLAnchorElement>('a[href="/es/featured-projects"]');
    expect(toggle.getAttribute('aria-label')).toBe('Menú de navegación');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    projectLink?.focus();
    projectLink?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(restoreToggleFocus).toHaveBeenCalledOnce();

    for (let activation = 0; activation < 2; activation++) {
      toggle.click();
      await fixture.whenStable();
      projectLink?.click();
      await fixture.whenStable();
      expect(toggle.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(page.querySelector('#featured-projects-title'));
    }
  });

  it.each(['hero', 'professional-highlights', 'featured-projects'])(
    'keeps all sections in the layout when opening /es/%s',
    async (section) => {
      const scrollToAnchor = vi
        .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
        .mockImplementation(() => {});
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);
      await router.navigateByUrl(`/es/${section}?source=direct#${section}`);
      await fixture.whenStable();
      const page: HTMLElement = fixture.nativeElement;
      const sections = Array.from(page.querySelectorAll('app-portfolio-layout main > *'));

      expect(sections.map((element) => element.id)).toEqual([
        'hero',
        'professional-highlights',
        'featured-projects',
        'professional-experience',
        'technical-expertise',
      ]);
      expect(page.querySelector('h1')?.textContent).toContain('Hola, soy');
      if (section !== 'hero') expect(scrollToAnchor).toHaveBeenCalledWith(section);
      expect(page.querySelector('nav [aria-current="location"]')?.getAttribute('href')).toBe(
        section === 'hero' ? '/es?source=direct' : `/es/${section}?source=direct`,
      );

      page.querySelector<HTMLButtonElement>('button[lang="en"]')?.click();
      await fixture.whenStable();

      expect(router.url).toBe(`/${section}?source=direct#${section}`);
      expect(page.querySelector('h1')?.textContent).toContain("Hi, I'm");
      expect(Array.from(page.querySelectorAll('app-portfolio-layout main > *'))).toEqual(sections);
      expect(scrollToAnchor).toHaveBeenCalledTimes(section === 'hero' ? 0 : 1);
    },
  );
});
