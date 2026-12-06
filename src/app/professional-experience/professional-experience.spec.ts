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
        'technical-expertise',
        'education',
        'professional-recommendations',
        'contact',
      ]);
      const section = page.querySelector('#professional-experience');
      expect(
        section?.matches('[role="region"][aria-labelledby="professional-experience-title"]'),
      ).toBe(true);
      expect(section?.querySelector('h2')?.textContent?.trim()).toBe(title);
      const entries = Array.from(section?.querySelectorAll('ol > li') ?? []);
      expect(section?.querySelector('#experience-approach')?.textContent?.trim()).toBe(
        prefix ? 'Mi forma de hacer ingeniería' : 'How I approach engineering',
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
      expect(closing?.parentElement?.textContent).toContain(
        prefix ? 'Proyecto colaborativo en desarrollo' : 'Collaborative project in development',
      );
      expect(entries[1].textContent).toContain(role);
      expect(entries[1].textContent).toMatch(
        /Angular[\s\S]*Nx[\s\S]*RxJS and NgRx|Angular[\s\S]*Nx[\s\S]*RxJS y NgRx/,
      );
      expect(entries[1].textContent).toContain('TDD');
      expect(entries[1].textContent).toContain(
        prefix ? 'migré cerca de ocho formularios' : 'migrated approximately eight forms',
      );
      expect(Array.from(entries[1].querySelectorAll('time'), (date) => date.dateTime)).toEqual([
        '2021-09',
        '2024-03',
      ]);
      const contact = section?.querySelector('a[href^="https://www.linkedin.com/"]');
      expect(contact?.textContent?.trim()).toBe(
        prefix ? 'Conversemos por LinkedIn' : 'Let’s connect on LinkedIn',
      );
      expect(contact?.getAttribute('href')).toBe('https://www.linkedin.com/in/maribel-gutierrez/');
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
