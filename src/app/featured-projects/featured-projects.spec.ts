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
    ['', 'Featured projects', 'View project'],
    ['/es', 'Proyectos destacados', 'Ver proyecto'],
  ])('links every project card to its detail page in %s', async (prefix, title, action) => {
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
    expect(projects.querySelectorAll('img[src$="-cover.webp"]')).toHaveLength(3);
    expect(projects.querySelector('.projects__cover-caption')).toBeNull();
    const cards = projects.querySelectorAll('.projects__card');
    expect(
      Array.from(cards, (card) =>
        ['h3', '.projects__summary', '.projects__stack'].map((selector) =>
          card.querySelector(selector)?.textContent.trim(),
        ),
      ),
    ).toEqual(
      prefix
        ? [
            [
              'Formularios reutilizables sin interrumpir las entregas',
              'Centralicé la validación y lideré la migración gradual de aproximadamente ocho formularios.',
              'Svelte - Pruebas automatizadas',
            ],
            [
              'EIRA — Monitoreo respiratorio en tiempo real',
              'Hardware, firmware, desarrollo móvil y mecanismos de seguridad que operan de forma independiente en el dispositivo.',
              'Flutter - C++ - Sistemas embebidos',
            ],
            [
              'Sistemas conectados, arquitecturas independientes',
              'Paneles frontend, contratos entre sistemas y prácticas de ingeniería para una plataforma de visión por computador.',
              'React - Nextjs - IoT',
            ],
          ]
        : [
            [
              'Reusable forms without disrupting releases',
              'Centralized form validation and led the gradual migration of approximately eight forms.',
              'Svelte - Automated testing',
            ],
            [
              'EIRA — Real-time respiratory monitoring',
              'Hardware, firmware, mobile development and independent device safety mechanisms.',
              'Flutter - C++ - Embedded systems',
            ],
            [
              'Connected systems, independent architectures',
              'Frontend dashboards, system contracts and engineering practices for a computer vision platform.',
              'React - Nextjs - IoT',
            ],
          ],
    );
    for (const [index, id, team] of [
      [0, 'svelte-forms', 'SoftwareOne'],
      [1, 'eira', 'Dinntec'],
      [2, 'smart-glass', 'ColKoLabs'],
    ] as const) {
      expect(cards[index].textContent).toContain(team);
      const link = cards[index].querySelector('a')!;
      expect(link.textContent).toContain(action);
      expect(link.getAttribute('href')).toBe(`${prefix}/project/${id}?source=portfolio`);
    }
    cards[1].querySelector('a')!.click();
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
