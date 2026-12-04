import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';

describe('Education', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it.each([
    {
      path: '/education',
      nav: 'Education',
      title: 'Education and languages',
      headings: ['University education', 'Languages'],
      degree: 'Electronic Engineering',
      languages: ['Spanish — Native', 'English — B2+ (Upper intermediate)'],
      nextLanguage: 'es',
      nextPath: '/es/education',
      nextTitle: 'Estudios e idiomas',
    },
    {
      path: '/es/education',
      nav: 'Estudios',
      title: 'Estudios e idiomas',
      headings: ['Formación universitaria', 'Idiomas'],
      degree: 'Ingeniería Electrónica',
      languages: ['Español — Nativo', 'Inglés — B2+ (Intermedio alto)'],
      nextLanguage: 'en',
      nextPath: '/education',
      nextTitle: 'Education and languages',
    },
  ])('renders localized content on $path', async (content) => {
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl(content.path);
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const section = page.querySelector('#technical-expertise + #education');
    expect(section?.matches('[role="region"][aria-labelledby="education-title"]')).toBe(true);
    expect(section?.querySelector('h2')?.textContent?.trim()).toBe(content.title);
    expect(
      Array.from(section?.querySelectorAll('h3') ?? [], (heading) => heading.textContent?.trim()),
    ).toEqual(content.headings);
    expect(section?.textContent).toContain(content.degree);
    expect(section?.textContent).toContain('Institución Universitaria Salazar y Herrera');
    expect(section?.textContent).toContain('Colombia');
    expect(
      Array.from(section?.querySelectorAll('ul li') ?? [], (item) => item.textContent?.trim()),
    ).toEqual(content.languages);
    expect(section?.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(2);
    expect(page.querySelector('nav [aria-current="location"]')?.textContent?.trim()).toBe(
      content.nav,
    );
    expect(scrollToAnchor).toHaveBeenCalledWith('education');

    page.querySelector<HTMLButtonElement>(`button[lang="${content.nextLanguage}"]`)?.click();
    await fixture.whenStable();

    expect(router.url).toBe(content.nextPath);
    expect(page.querySelector('#education-title')?.textContent?.trim()).toBe(content.nextTitle);
    expect(scrollToAnchor).toHaveBeenCalledTimes(1);
  });

  it('keeps Education navigable from the bottom of the portfolio', async () => {
    vi.spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor').mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const heading = page.querySelector('#education-title');
    const link = page.querySelector<HTMLAnchorElement>('nav a[href="/education"]');
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(
      window.innerHeight + 500,
    );
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(500);
    window.dispatchEvent(new Event('scroll'));
    await vi.waitFor(() => expect(router.url).toBe('/professional-recommendations'));
    await fixture.whenStable();

    expect(page.querySelector('nav [aria-current="location"]')?.getAttribute('href')).toBe(
      '/professional-recommendations',
    );
    expect(document.activeElement).not.toBe(heading);

    link?.click();
    await fixture.whenStable();

    expect(router.url).toBe('/education');
    expect(link?.getAttribute('aria-current')).toBe('location');
    expect(document.activeElement).toBe(heading);
  });
});
