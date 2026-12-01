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
        'professional-highlights',
        'featured-projects',
        'professional-experience',
        'technical-expertise',
        'education',
      ]);
      const section = page.querySelector('#professional-experience');
      expect(
        section?.matches('[role="region"][aria-labelledby="professional-experience-title"]'),
      ).toBe(true);
      expect(section?.querySelector('h2')?.textContent?.trim()).toBe(title);
      const entries = Array.from(section?.querySelectorAll('ol > li') ?? []);
      expect(entries.map((entry) => entry.querySelector('h3')?.textContent?.trim())).toEqual([
        'Anelen Amplify',
        'SoftwareOne',
        'Dinntec',
        'EZ Apps',
      ]);
      expect(entries[1].textContent).toContain(role);
      expect(entries[1].textContent).toMatch(
        /Angular[\s\S]*Nx[\s\S]*RxJS and NgRx|Angular[\s\S]*Nx[\s\S]*RxJS y NgRx/,
      );
      expect(entries[1].textContent).toContain('Cypress');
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
    { prefix: '', label: 'Read the Svelte forms case study' },
    { prefix: '/es', label: 'Leer el caso de formularios en Svelte' },
  ])('links from SoftwareOne to the Svelte case for $prefix', async ({ prefix, label }) => {
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl(`${prefix}/professional-experience?source=portfolio`);
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const fragment = 'featured-project-svelte-forms-title';
    const destination = `${prefix}/featured-projects?source=portfolio#${fragment}`;
    const link = page.querySelector<HTMLAnchorElement>(
      `#professional-experience a[href$="#${fragment}"]`,
    );
    expect(link?.textContent.trim()).toBe(label);
    expect(link?.getAttribute('href')).toBe(destination);
    link!.click();
    await fixture.whenStable();

    expect(router.url).toBe(destination);
    const heading = page.querySelector(`#${fragment}`);
    expect(heading).not.toBeNull();
    expect(heading?.ownerDocument.activeElement).toBe(heading);
    expect(scrollToAnchor).toHaveBeenLastCalledWith(fragment);
  });
});
