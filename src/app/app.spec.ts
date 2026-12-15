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

    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Maribel Andrea Gutierrez');
    const hero = page.querySelector('app-hero');
    expect(hero?.querySelector('a[download]')?.textContent?.trim()).toBe('Download CV');
    expect(
      hero
        ?.querySelector('a[href="https://www.linkedin.com/in/maribel-gutierrez/"]')
        ?.textContent?.trim(),
    ).toBe('LinkedIn');
  });

  it('changes the hero and document language in both directions', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const english = page.querySelector<HTMLButtonElement>('button[lang="en"]')!;
    const spanish = page.querySelector<HTMLButtonElement>('button[lang="es"]')!;
    const skillsLink = () => page.querySelector('nav a[href$="/technical-expertise"]');
    const skillsTitle = page.querySelector('#technical-expertise-title');

    expect(english.getAttribute('aria-pressed')).toBe('true');
    expect(skillsTitle?.textContent?.trim()).toBe('Technical skills');
    expect(skillsLink()?.textContent?.trim()).toBe('Technical skills');
    spanish.click();
    await fixture.whenStable();
    expect(page.querySelector('.hero__role')?.textContent).toContain('Ingeniera frontend sénior');
    expect(page.querySelector('app-hero a[download]')?.textContent?.trim()).toBe(
      'Descargar CV (en inglés)',
    );
    expect(spanish.getAttribute('aria-pressed')).toBe('true');
    expect(english.getAttribute('aria-pressed')).toBe('false');
    expect(document.documentElement.lang).toBe('es');
    expect(skillsTitle?.textContent?.trim()).toBe('Habilidades técnicas');
    expect(skillsLink()?.textContent?.trim()).toBe('Habilidades técnicas');
    expect(document.title).toBe('Maribel Andrea Gutierrez | Ingeniera frontend sénior');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Maribel Andrea Gutierrez, ingeniera frontend sénior con más de 6 años en ingeniería de software y experiencia en Angular, React, Next.js y TypeScript.',
    );
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      document.title,
    );
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(
      document.querySelector('meta[name="description"]')?.getAttribute('content'),
    );

    english.click();
    await fixture.whenStable();
    expect(page.querySelector('.hero__role')?.textContent).toContain('Senior Frontend Engineer');
    expect(english.getAttribute('aria-pressed')).toBe('true');
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe('Maribel Andrea Gutierrez | Senior Frontend Engineer');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Maribel Andrea Gutierrez, Senior Frontend Engineer with 6+ years in software engineering. Experienced in Angular, React, Next.js, and TypeScript.',
    );
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      document.title,
    );
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(
      document.querySelector('meta[name="description"]')?.getAttribute('content'),
    );
  });

  it('uses one canonical URL per language for the home and section routes', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);

    for (const [path, canonical] of [
      ['/es', 'https://www.maribel-gutierrez.dev/es'],
      ['/es/featured-projects', 'https://www.maribel-gutierrez.dev/es'],
      ['/professional-experience', 'https://www.maribel-gutierrez.dev/'],
    ]) {
      await router.navigateByUrl(path);
      await fixture.whenStable();

      const links = document.head.querySelectorAll('link[rel="canonical"]');
      expect(links).toHaveLength(1);
      expect(links[0].getAttribute('href')).toBe(canonical);
    }
  });

  describe('color theme', () => {
    const storageKey = 'portfolio-color-theme';

    afterEach(() => {
      localStorage.removeItem(storageKey);
      document.documentElement.removeAttribute('data-theme');
      vi.unstubAllGlobals();
    });

    it('follows the system until the visitor toggles the theme', async () => {
      const media = Object.assign(new EventTarget(), { matches: true });
      vi.stubGlobal('matchMedia', vi.fn().mockReturnValue(media));
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      await TestBed.inject(Router).navigateByUrl('/es');
      await fixture.whenStable();

      const page: HTMLElement = fixture.nativeElement;
      const toggle = page.querySelector<HTMLButtonElement>('button[aria-label="Modo oscuro"]')!;
      expect(toggle.getAttribute('aria-pressed')).toBe('true');
      expect(document.documentElement.hasAttribute('data-theme')).toBe(false);

      media.matches = false;
      media.dispatchEvent(new Event('change'));
      await fixture.whenStable();
      expect(toggle.getAttribute('aria-pressed')).toBe('false');

      toggle.click();
      await fixture.whenStable();
      expect(toggle.getAttribute('aria-pressed')).toBe('true');
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      expect(localStorage.getItem(storageKey)).toBe('dark');

      media.dispatchEvent(new Event('change'));
      await fixture.whenStable();
      expect(toggle.getAttribute('aria-pressed')).toBe('true');

      toggle.click();
      await fixture.whenStable();
      expect(toggle.getAttribute('aria-pressed')).toBe('false');
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      expect(localStorage.getItem(storageKey)).toBe('light');
    });

    it('restores a saved theme on startup, including on a direct visit to the 404', async () => {
      vi.stubGlobal(
        'matchMedia',
        vi.fn().mockReturnValue(Object.assign(new EventTarget(), { matches: false })),
      );
      localStorage.setItem(storageKey, 'dark');
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/missing-page');
      await fixture.whenStable();

      const page: HTMLElement = fixture.nativeElement;
      expect(page.querySelector('app-not-found')).not.toBeNull();
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

      await router.navigateByUrl('/');
      await fixture.whenStable();
      const toggle = page.querySelector('button[aria-label="Dark mode"]');
      expect(toggle?.getAttribute('aria-pressed')).toBe('true');
    });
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
      'Proyectos',
      'Experiencia',
      'Recomendaciones',
      'Habilidades técnicas',
      'Estudios',
      'Contacto',
    ]);
    expect(nav?.querySelector('[aria-current="location"]')).toBe(links[0]);
    expect(links[1].getAttribute('href')).toBe('/es/featured-projects?source=direct');

    for (let activation = 0; activation < 2; activation++) {
      links[1].focus();
      links[1].click();
      await fixture.whenStable();
      expect(router.url).toBe('/es/featured-projects?source=direct');
      expect(nav?.querySelector('[aria-current="location"]')).toBe(links[1]);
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

  it.each(['hero', 'featured-projects', 'professional-recommendations', 'contact'])(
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
        'featured-projects',
        'professional-experience',
        'professional-recommendations',
        'technical-expertise',
        'education',
        'contact',
      ]);
      expect(
        Array.from(page.querySelectorAll('nav a'), (link) => link.getAttribute('href')),
      ).toEqual(
        sections.map((element) =>
          element.id === 'hero' ? '/es?source=direct' : `/es/${element.id}?source=direct`,
        ),
      );
      expect(page.querySelector('.hero__role')?.textContent).toContain('Ingeniera frontend sénior');
      if (section !== 'hero') expect(scrollToAnchor).toHaveBeenCalledWith(section);
      expect(page.querySelector('nav [aria-current="location"]')?.getAttribute('href')).toBe(
        section === 'hero' ? '/es?source=direct' : `/es/${section}?source=direct`,
      );

      page.querySelector<HTMLButtonElement>('button[lang="en"]')?.click();
      await fixture.whenStable();

      expect(router.url).toBe(`/${section}?source=direct#${section}`);
      expect(page.querySelector('.hero__role')?.textContent).toContain('Senior Frontend Engineer');
      expect(Array.from(page.querySelectorAll('app-portfolio-layout main > *'))).toEqual(sections);
      expect(scrollToAnchor).toHaveBeenCalledTimes(section === 'hero' ? 0 : 1);
    },
  );

  it('opens the recommendations section and localizes its quotes and attribution', async () => {
    vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor').mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const link = page.querySelector<HTMLAnchorElement>(
      'nav a[href="/professional-recommendations"]',
    );
    expect(link?.textContent?.trim()).toBe('Recommendations');
    link?.click();
    await fixture.whenStable();

    const section = page.querySelector('#professional-recommendations');
    const heading = section?.querySelector('h2');
    expect(router.url).toBe('/professional-recommendations');
    expect(document.activeElement).toBe(heading);
    expect(heading?.textContent?.trim()).toBe('Professional Recommendations');
    expect(section?.querySelector('blockquote[lang="en"]')?.textContent).toContain(
      'willingness to mentor others',
    );
    expect(section?.querySelector('figcaption')?.textContent).toContain('Martin Calderon Cortes');
    const guillermo = section?.querySelector('li:nth-child(3) figure');
    expect(section?.querySelectorAll('blockquote[lang="en"]')).toHaveLength(3);
    expect(guillermo?.querySelector('h3')?.textContent).toContain(
      'Analytical thinking & problem-solving',
    );
    expect(guillermo?.querySelector('blockquote')?.textContent).toContain(
      'her analytical perspective',
    );
    expect(guillermo?.querySelector('figcaption')?.textContent).toContain('Guillermo Guirales');
    expect(guillermo?.querySelector('figcaption')?.textContent).toContain(
      'Former Manager at Dinntec',
    );
    expect(section?.querySelector('time')).toBeNull();
    expect(section?.textContent).not.toContain('2024');
    expect(section?.querySelector('a')?.getAttribute('href')).toBe(
      'https://www.linkedin.com/in/maribel-gutierrez/',
    );

    page.querySelector<HTMLButtonElement>('button[lang="es"]')?.click();
    await fixture.whenStable();

    expect(router.url).toBe('/es/professional-recommendations');
    expect(heading?.textContent?.trim()).toBe('Recomendaciones profesionales');
    expect(section?.querySelector('blockquote[lang="es"]')?.textContent).toContain(
      'disposición para orientar',
    );
    expect(section?.textContent).toContain(
      'Perspectivas de las personas con quienes he trabajado.',
    );
    expect(section?.textContent).toContain(
      'Traducción de las recomendaciones originales en inglés',
    );
    expect(section?.textContent).toContain('Fue líder técnico en SoftwareOne');
    expect(section?.querySelectorAll('blockquote[lang="es"]')).toHaveLength(3);
    expect(guillermo?.querySelector('blockquote')?.textContent).toContain(
      'su perspectiva analítica',
    );
    expect(guillermo?.querySelector('figcaption')?.textContent).toContain(
      'Fue su gerente en Dinntec',
    );
  });

  it.each([
    ['/professional-experience', 'experience-softwareone'],
    ['/es/professional-experience', 'experience-softwareone'],
    ['/featured-projects', 'featured-project-eira-title'],
    ['/es/featured-projects', 'featured-project-eira-title'],
    ['/featured-projects', 'featured-project-svelte-forms-title'],
    ['/es/featured-projects', 'featured-project-svelte-forms-title'],
  ])('opens the direct link %s#%s', async (section, fragment) => {
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    const url = `${section}?source=direct#${fragment}`;
    await router.navigateByUrl(url);
    await fixture.whenStable();

    expect(router.url).toBe(url);
    const page: HTMLElement = fixture.nativeElement;
    const heading = page.querySelector(`h3[id="${fragment}"]`);
    expect(heading).not.toBeNull();
    expect(scrollToAnchor).toHaveBeenLastCalledWith(fragment);
    if (section.endsWith('/featured-projects')) {
      expect(heading?.closest('li')?.querySelector('a[href*="/project/"]')).not.toBeNull();
    }

    const isSpanish = section.startsWith('/es/');
    const alternateSection = isSpanish ? section.slice(3) : `/es${section}`;
    const alternateLanguage = isSpanish ? 'en' : 'es';
    page.querySelector<HTMLButtonElement>(`button[lang="${alternateLanguage}"]`)?.click();
    await fixture.whenStable();

    expect(router.url).toBe(`${alternateSection}?source=direct#${fragment}`);
    expect(scrollToAnchor).toHaveBeenCalledTimes(1);
  });
});
