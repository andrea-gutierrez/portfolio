import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';

describe('ProfessionalExperience', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it.each([
    { prefix: '', title: 'Professional Experience', role: 'Software Engineer', next: 'es' },
    { prefix: '/es', title: 'Experiencia profesional', role: 'Ingeniera de Software', next: 'en' },
  ])(
    'renders the timeline and preserves the section when switching from $title',
    async ({ prefix, title, role, next }) => {
      const scrollToAnchor = vi
        .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
        .mockImplementation(() => {});
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);
      const suffix = '/professional-experience?source=direct#professional-experience';
      await router.navigateByUrl(`${prefix}${suffix}`);
      await fixture.whenStable();

      const page: HTMLElement = fixture.nativeElement;
      expect(
        Array.from(page.querySelectorAll('app-portfolio-layout main > *'), (element) => element.id),
      ).toEqual([
        'hero',
        'featured-projects',
        'professional-experience',
        'professional-recommendations',
        'technical-expertise',
        'education',
        'contact',
      ]);
      const section = page.querySelector('#professional-experience');
      expect(
        section?.matches('[role="region"][aria-labelledby="professional-experience-title"]'),
      ).toBe(true);
      expect(section?.querySelector('h2')?.textContent?.trim()).toBe(title);
      const entries = Array.from(section?.querySelectorAll('ol > li') ?? []);
      expect(section?.querySelector('#experience-approach')?.textContent?.trim()).toBe(
        prefix
          ? 'Distintos sistemas. Una misma forma de hacer ingeniería.'
          : 'Different systems. A consistent engineering mindset.',
      );
      expect(entries.map((entry) => entry.querySelector('h3')?.textContent?.trim())).toEqual([
        'Anelen Amplify',
        'SoftwareOne',
        'Dinntec',
        'EZ Apps',
      ]);
      const closing = section?.querySelector('#experience-smart-glass');
      expect(closing?.textContent?.trim()).toBe('Smart Glass Construction Monitor');
      expect(section?.querySelector('ol')?.contains(closing ?? null)).toBe(false);
      const currentWork = closing?.closest('section');
      expect(currentWork?.querySelector('h3')?.textContent?.trim()).toBe(
        prefix ? 'Trabajo actual' : 'Current Work',
      );
      expect(currentWork?.textContent).toContain(
        prefix ? 'ColKoLabs · Colombia y Australia' : 'ColKoLabs · Colombia & Australia',
      );
      expect(currentWork?.textContent).toContain(
        prefix ? 'Prototipo en desarrollo' : 'Prototype in development',
      );
      const diagram = currentWork?.querySelector('img');
      expect(diagram?.getAttribute('src')).toBe('/featured-projects/smart-glass-cover.webp');
      expect(diagram?.alt).toMatch(prefix ? /medición/ : /measurement/);
      expect(diagram?.getAttribute('loading')).toBe('lazy');
      expect(entries[1].textContent).toContain(role);
      expect(entries.map((entry) => entry.querySelector('h4')?.textContent?.trim())).toEqual(
        prefix
          ? [
              'Asumir la responsabilidad del frontend desde el inicio',
              'Construir software mantenible más allá de cada funcionalidad',
              'Pensar más allá de la interfaz',
              'Sentar las bases en la entrega de software',
            ]
          : [
              'Taking ownership of a frontend from the ground up',
              'Building maintainable software beyond individual features',
              'Thinking beyond the user interface',
              'Building my foundations in software delivery',
            ],
      );
      expect(entries[0].querySelector('strong')?.textContent).toContain(
        prefix ? 'desde la arquitectura' : 'from architecture',
      );
      expect(entries[1].textContent).toMatch(/Angular[\s\S]*Nx[\s\S]*RxJS (and|y) NgRx/);
      expect(entries[1].textContent).toContain(
        prefix ? 'pruebas automatizadas' : 'automated tests',
      );
      expect(entries[1].textContent).toContain(
        prefix
          ? 'todos los formularios existentes, cerca de ocho en total'
          : 'all existing forms, approximately eight in total',
      );
      expect(entries[1].textContent).toContain(prefix ? 'lideré la adopción' : 'led the adoption');
      expect(entries[1].textContent).toContain(
        prefix ? 'desarrollo guiado por pruebas' : 'test-driven development',
      );
      expect(entries[2].textContent).toContain(prefix ? 'Angular y Python' : 'Angular and Python');
      expect(entries[2].textContent).toContain(
        prefix
          ? 'alarmas funcionaban de manera independiente'
          : 'device handled alarms independently',
      );
      expect(currentWork?.textContent).toContain(
        prefix ? 'El objetivo del panel' : 'The dashboard is intended',
      );
      expect(currentWork?.textContent).toContain('GitHub Actions');
      expect(
        entries.map((entry) => Array.from(entry.querySelectorAll('time'), (date) => date.dateTime)),
      ).toEqual([
        ['2025-02', '2025-12'],
        ['2021-09', '2024-03'],
        ['2017-02', '2021-05'],
        ['2016-08', '2017-02'],
      ]);
      for (const [index, expectedRole] of (prefix
        ? ['Desarrolladora Frontend Senior', role, 'Desarrolladora Full-Stack', role]
        : ['Senior Frontend Developer', role, 'Full-Stack Developer', role]
      ).entries()) {
        expect(entries[index].textContent).toContain(expectedRole);
      }
      expect(entries.every((entry) => entry.firstElementChild?.querySelector('time'))).toBe(true);
      const technologyLabel = prefix ? 'Tecnologías utilizadas' : 'Technologies used';
      expect(
        entries.map((entry) => {
          const list = entry.querySelector(`ul[aria-label="${technologyLabel}"]`);
          return list ? Array.from(list.children, (item) => item.textContent.trim()) : null;
        }),
      ).toEqual([
        ['Next.js', 'React', 'TypeScript', 'Sanity CMS', prefix ? 'APIs REST' : 'REST APIs'],
        ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'Nx', 'Svelte'],
        ['Angular', 'Python', 'Flutter', prefix ? 'Sistemas embebidos' : 'Embedded systems'],
        null,
      ]);
      expect(entries.map((entry) => entry.querySelectorAll('a').length)).toEqual([0, 1, 1, 0]);
      expect(section?.querySelector('a[href^="https://www.linkedin.com/"]')).toBeNull();
      expect(page.querySelector('#hero a[href^="https://www.linkedin.com/"]')).not.toBeNull();
      expect(page.querySelector('#contact a[href^="https://www.linkedin.com/"]')).not.toBeNull();
      expect(scrollToAnchor).toHaveBeenCalledWith('professional-experience');

      page.querySelector<HTMLButtonElement>(`button[lang="${next}"]`)?.click();
      await fixture.whenStable();
      expect(router.url).toBe(`${next === 'es' ? '/es' : ''}${suffix}`);
      expect(page.querySelector('#professional-experience h2')?.textContent?.trim()).toBe(
        next === 'es' ? 'Experiencia profesional' : 'Professional Experience',
      );
      expect(scrollToAnchor).toHaveBeenCalledTimes(1);
    },
  );

  it.each([
    { prefix: '', project: 'svelte-forms', label: 'Read the Svelte forms case study' },
    { prefix: '/es', project: 'svelte-forms', label: 'Leer el caso de formularios en Svelte' },
    { prefix: '', project: 'eira', label: 'Explore the EIRA prototype' },
    { prefix: '/es', project: 'eira', label: 'Explorar el prototipo EIRA' },
    { prefix: '', project: 'smart-glass', label: 'Explore the Smart Glass project' },
    { prefix: '/es', project: 'smart-glass', label: 'Explorar el proyecto Smart Glass' },
  ])('links to the $project case for $prefix', async ({ prefix, project, label }) => {
    const scroller = TestBed.inject(ViewportScroller);
    vi.spyOn(scroller, 'scrollToAnchor').mockImplementation(() => {});
    const scrollToPosition = vi.spyOn(scroller, 'scrollToPosition').mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl(`${prefix}/professional-experience?source=portfolio`);
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const destination = `${prefix}/project/${project}?source=portfolio`;
    const link = page.querySelector<HTMLAnchorElement>(
      `#professional-experience a[href="${destination}"]`,
    );
    expect(link?.textContent.trim()).toBe(label);
    expect(link?.getAttribute('href')).toBe(destination);
    link!.click();
    await fixture.whenStable();

    expect(router.url).toBe(destination);
    const heading = page.querySelector('app-project-detail h1');
    expect(heading).not.toBeNull();
    expect(heading?.ownerDocument.activeElement).toBe(heading);
    expect(scrollToPosition).toHaveBeenLastCalledWith([0, 0]);
  });
});
