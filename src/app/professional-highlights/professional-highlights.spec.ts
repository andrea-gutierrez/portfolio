import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';
import { ProfessionalHighlights } from './professional-highlights';

describe('ProfessionalHighlights', () => {
  it('renders the highlights in English and updates them when the language changes', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(ProfessionalHighlights);
    fixture.componentRef.setInput('language', 'en');
    fixture.componentRef.setInput('experienceLink', ['/professional-experience']);
    fixture.componentRef.setInput('projectsLink', ['/featured-projects']);
    fixture.componentRef.setInput('sectionNavigationInfo', Symbol());
    await fixture.whenStable();
    const section: HTMLElement = fixture.nativeElement;
    const highlights = () =>
      Array.from(section.querySelectorAll('[role="list"] li'), (item) => item.textContent);

    expect(section.querySelector('#highlights-title')?.textContent).toBe('Professional highlights');
    expect(highlights()).toEqual([
      expect.stringContaining('implementing and maintaining microfrontends with Nx'),
      expect.stringContaining('built a Flutter mobile app'),
    ]);

    fixture.componentRef.setInput('language', 'es');
    await fixture.whenStable();
    expect(section.querySelector('#highlights-title')?.textContent).toBe('Aspectos profesionales destacados');
    expect(highlights()).toEqual([
      expect.stringContaining('implementación y el mantenimiento de microfrontends con Nx'),
      expect.stringContaining('Desarrollé una app móvil en Flutter'),
    ]);

    fixture.componentRef.setInput('language', 'en');
    await fixture.whenStable();
    expect(section.querySelector('#highlights-title')?.textContent).toBe('Professional highlights');
    expect(highlights()[0]).toContain('dashboards with Angular and TypeScript');
  });

  it('follows the page language selector', async () => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector<HTMLButtonElement>('button[lang="es"]')!.click();
    await fixture.whenStable();
    expect(page.querySelector('#highlights-title')?.textContent).toBe('Aspectos profesionales destacados');

    page.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(page.querySelector('#highlights-title')?.textContent).toBe('Professional highlights');
  });

  it.each([
    ['/', 'View my experience at Software One', 'professional-experience', 'experience-softwareone'],
    ['/es', 'Ver mi experiencia en Software One', 'professional-experience', 'experience-softwareone'],
    ['/', 'Explore the EIRA case study', 'featured-projects', 'featured-project-eira-title'],
    ['/es', 'Explorar el caso EIRA', 'featured-projects', 'featured-project-eira-title'],
  ])('navigates from %s with the link %s', async (path, label, section, target) => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl(`${path}${path === '/' ? '' : '/'}professional-highlights?source=portfolio`);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;
    const link = Array.from(page.querySelectorAll<HTMLAnchorElement>('app-professional-highlights a'))
      .find((anchor) => anchor.textContent.trim() === label);
    const url = `${path}${path === '/' ? '' : '/'}${section}?source=portfolio#${target}`;

    expect(link?.getAttribute('href')).toBe(url);
    link!.click();
    await fixture.whenStable();

    expect(router.url).toBe(url);
    const heading = page.querySelector(`h3[id="${target}"]`);
    expect(heading).not.toBeNull();
    expect(heading?.ownerDocument.activeElement).toBe(heading);
    expect(scrollToAnchor).toHaveBeenLastCalledWith(target);
  });
});
