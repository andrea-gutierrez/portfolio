import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';

describe('Featured projects', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const scroller = TestBed.inject(ViewportScroller);
    vi.spyOn(scroller, 'scrollToPosition').mockImplementation(() => {});
    vi.spyOn(scroller, 'scrollToAnchor').mockImplementation(() => {});
  });

  it.each([
    [
      '',
      'Featured Projects',
      'Selected work in frontend architecture, maintainability, and connected systems.',
      'View case study',
    ],
    [
      '/es',
      'Proyectos destacados',
      'Una selección de proyectos centrados en arquitectura frontend, mantenibilidad y sistemas conectados.',
      'Ver caso de estudio',
    ],
  ])(
    'renders localized projects and links to their case studies in %s',
    async (prefix, title, introduction, action) => {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);
      await router.navigateByUrl(`${prefix || '/'}?source=portfolio`);
      await fixture.whenStable();
      const page: HTMLElement = fixture.nativeElement;
      const projects = page.querySelector('#featured-projects')!;
      expect(projects.previousElementSibling?.id).toBe('hero');
      expect(projects.nextElementSibling?.id).toBe('professional-experience');
      expect(projects.querySelector('h2')?.textContent?.trim()).toBe(title);
      expect(projects.querySelector('h2 + p')?.textContent?.trim()).toBe(introduction);
      expect(projects.querySelectorAll('img[src$="-cover.webp"]')).toHaveLength(3);
      expect(projects.querySelector('.projects__cover-caption')).toBeNull();
      const cards = projects.querySelectorAll('.projects__card');
      expect(
        Array.from(cards, (card) =>
          Array.from(card.querySelectorAll('h3, p'), (element) => element.textContent.trim()),
        ),
      ).toEqual(
        prefix
          ? [
              [
                'Smart Glass — Arquitectura frontend desacoplada',
                'ColKoLabs · En desarrollo',
                'Diseño la arquitectura frontend y defino los contratos de comunicación de un prototipo colaborativo de IoT. Estoy desarrollando un panel para visualizar las mediciones procesadas de obras de construcción.',
                'React · Next.js · TypeScript · IoT',
              ],
              [
                'Formularios reutilizables sin interrumpir las entregas',
                'SoftwareOne · Aplicación en producción',
                'Introduje componentes reutilizables y validaciones compartidas para unificar el comportamiento de los formularios. Lideré su adopción y migré gradualmente todos los formularios existentes sin interrumpir las entregas.',
                'Svelte · Pruebas automatizadas',
              ],
              [
                'EIRA — Monitoreo respiratorio en tiempo real',
                'Dinntec · Prototipo de ingeniería',
                'Desarrollé una app móvil para mostrar en tiempo real las lecturas de un prototipo de soporte respiratorio y firmware con alarmas que funcionaban independientemente de la app.',
                'Flutter · C++ · Sistemas embebidos',
              ],
            ]
          : [
              [
                'Smart Glass — Decoupled frontend architecture',
                'ColKoLabs · In development',
                'I design the frontend architecture and define communication contracts for a collaborative IoT prototype. I’m developing a dashboard intended to display processed construction-site measurements.',
                'React · Next.js · TypeScript · IoT',
              ],
              [
                'Reusable forms without disrupting releases',
                'SoftwareOne · Production application',
                'I introduced reusable components and shared validation to standardize form behavior, then led adoption and gradually migrated all existing forms without interrupting releases.',
                'Svelte · Automated testing',
              ],
              [
                'EIRA — Real-time respiratory monitoring',
                'Dinntec · Engineering prototype',
                'I built a mobile app to display readings in real time for a respiratory support prototype and wrote firmware with alarms that operated independently of the app.',
                'Flutter · C++ · Embedded systems',
              ],
            ],
      );
      for (const [index, id, imageDescription] of [
        [0, 'smart-glass', prefix ? 'extrae la lectura' : 'extracts the reading'],
        [1, 'svelte-forms', prefix ? 'comparten componentes' : 'share components'],
        [2, 'eira', prefix ? 'panel de control' : 'control panel'],
      ] as const) {
        const card = cards[index];
        const link = card.querySelector('a')!;
        const image = card.querySelector('img')!;
        expect(image.alt).toContain(imageDescription);
        expect(image.getAttribute('loading')).toBe('lazy');
        expect(image.getAttribute('fetchpriority')).toBe('auto');
        expect(image.getAttribute('srcset')).toBe(
          `/featured-projects/${id}-cover-small.webp 600w, /featured-projects/${id}-cover.webp 1200w`,
        );
        expect([image.width, image.height]).toEqual([1200, 750]);
        expect(card.querySelectorAll('a')).toHaveLength(1);
        expect(link.textContent.trim()).toBe(action);
        const name = link
          .getAttribute('aria-labelledby')
          ?.split(' ')
          .map((id) => page.querySelector(`#${id}`)?.textContent?.trim());
        expect(name).toEqual([action, card.querySelector('h3')?.textContent?.trim()]);
        expect(link.getAttribute('href')).toBe(`${prefix}/project/${id}?source=portfolio`);
      }
      cards[2].querySelector('a')!.click();
      await fixture.whenStable();
      expect(router.url).toBe(`${prefix}/project/eira?source=portfolio`);
      expect(document.activeElement).toBe(page.querySelector('main h1'));
      page
        .querySelector<HTMLAnchorElement>(`a[href="${prefix}/featured-projects?source=portfolio"]`)!
        .click();
      await fixture.whenStable();
      expect(router.url).toBe(`${prefix}/featured-projects?source=portfolio`);
      expect(TestBed.inject(ViewportScroller).scrollToAnchor).toHaveBeenLastCalledWith(
        'featured-projects',
      );
      expect(document.activeElement).toBe(page.querySelector('#featured-projects-title'));

      const alternateLanguage = prefix ? 'en' : 'es';
      const alternatePrefix = prefix ? '' : '/es';
      page.querySelector<HTMLButtonElement>(`button[lang="${alternateLanguage}"]`)!.click();
      await fixture.whenStable();
      expect(document.documentElement.lang).toBe(alternateLanguage);
      expect(router.url).toBe(`${alternatePrefix}/featured-projects?source=portfolio`);
      expect(page.querySelector('#featured-projects h2 + p')?.textContent.trim()).toBe(
        prefix
          ? 'Selected work in frontend architecture, maintainability, and connected systems.'
          : 'Una selección de proyectos centrados en arquitectura frontend, mantenibilidad y sistemas conectados.',
      );
    },
  );

  it.each(['', '/es'])('prioritizes visible covers on direct entry at %s', async (prefix) => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl(`${prefix}/featured-projects?source=portfolio`);
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const images = page.querySelectorAll<HTMLImageElement>('#featured-projects img');
    expect(
      Array.from(images, (image) => [
        image.getAttribute('loading'),
        image.getAttribute('fetchpriority'),
      ]),
    ).toEqual([
      ['eager', 'high'],
      ['eager', 'high'],
      ['lazy', 'auto'],
    ]);
  });

  it.each(['', '/es'])('describes verified project scope in %s case studies', async (prefix) => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    const page: HTMLElement = fixture.nativeElement;
    const readCase = async (id: string) => {
      await router.navigateByUrl(`${prefix}/project/${id}`);
      await fixture.whenStable();
      return page.querySelector('main')!.textContent;
    };

    const smartGlass = await readCase('smart-glass');
    expect(smartGlass).toContain(prefix ? 'La interfaz está diseñada' : 'The planned interface');
    expect(smartGlass).toContain(prefix ? 'Integración continua' : 'Continuous integration');
    expect(smartGlass).not.toMatch(/CI\/CD|deployment|despliegue/i);
    expect(await readCase('svelte-forms')).toContain(
      prefix ? 'todos los formularios existentes' : 'all existing forms',
    );
    const eira = await readCase('eira');
    expect(eira).toContain(prefix ? 'Las alarmas del dispositivo' : 'Device-level alarms');
    expect(eira).not.toContain('INVIMA');
  });

  it('preserves the case and localizes its content, gallery and metadata', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/project/eira');
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector('h1')?.textContent).toContain('Low-cost');
    expect(page.querySelector('.projects__figure figcaption')?.textContent).toContain(
      'Photo of the EIRA prototype',
    );
    expect(page.querySelector('.projects__cover')?.getAttribute('alt')).toContain('control panel');
    expect(page.textContent).toContain('Multidisciplinary teamwork');
    const image = () => page.querySelector('app-image-slider img')?.getAttribute('src');
    expect(image()).toBe('/featured-projects/eira-mobile-app.jpg');
    page.querySelector<HTMLButtonElement>('app-image-slider button:last-of-type')!.click();
    await fixture.whenStable();
    expect(image()).toBe('/featured-projects/eira-prototype.webp');
    page.querySelector<HTMLAnchorElement>('a[hreflang="es"]')!.click();
    await fixture.whenStable();
    expect(router.url).toBe('/es/project/eira');
    expect(document.documentElement.lang).toBe('es');
    expect(document.title).toContain('Prototipo');
    expect(page.querySelector('.projects__figure figcaption')?.textContent).toContain(
      'Foto del prototipo EIRA',
    );
    expect(page.querySelector('.projects__cover')?.getAttribute('alt')).toContain(
      'panel de control',
    );
    expect(page.textContent).toContain('Trabajo multidisciplinario');
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toContain(
      '/es/project/eira',
    );
    expect(document.head.querySelector('link[hreflang="en"]')?.getAttribute('href')).toContain(
      '/project/eira',
    );
    expect(
      document.head.querySelector('meta[property="og:image"]')?.getAttribute('content'),
    ).toContain('/featured-projects/eira-cover.webp');

    await router.navigateByUrl('/es/project/svelte-forms');
    await fixture.whenStable();
    expect(page.textContent).toContain('La decisión clave');
    expect(page.querySelector('.projects__figure figcaption')?.textContent).toContain(
      'Diagrama de reutilización y validación',
    );
    expect(page.querySelector('app-image-slider')).toBeNull();
    await router.navigateByUrl('/es/project/smart-glass');
    await fixture.whenStable();
    expect(page.textContent).toContain('Raspberry Pi');
    expect(document.title).toContain('Smart Glass');
    expect(page.querySelector('.projects__figure figcaption')?.textContent).toContain(
      'Diagrama del flujo de medición',
    );

    await router.navigateByUrl('/es/project/unknown');
    await fixture.whenStable();
    expect(page.querySelector('app-not-found')).not.toBeNull();
    expect(document.documentElement.lang).toBe('es');
    expect(document.head.querySelector('meta[property="og:image"]')).toBeNull();
  });
});
