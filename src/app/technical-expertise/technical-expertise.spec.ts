import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';

describe('TechnicalExpertise', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it.each([
    {
      path: '/technical-expertise',
      title: 'Technical expertise',
      specialization: 'Angular ecosystem',
      category: 'Frontend development',
      nextLanguage: 'es',
      nextPath: '/es/technical-expertise',
      nextTitle: 'Experiencia técnica',
    },
    {
      path: '/es/technical-expertise',
      title: 'Experiencia técnica',
      specialization: 'Ecosistema Angular',
      category: 'Desarrollo frontend',
      nextLanguage: 'en',
      nextPath: '/technical-expertise',
      nextTitle: 'Technical expertise',
    },
  ])(
    'leads with the Angular specialization on $path',
    async ({ path, title, specialization, category, nextLanguage, nextPath, nextTitle }) => {
      const scrollToAnchor = vi
        .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
        .mockImplementation(() => {});
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);
      await router.navigateByUrl(path);
      await fixture.whenStable();

      const page: HTMLElement = fixture.nativeElement;
      const section = page.querySelector('#professional-experience + #technical-expertise');
      expect(section?.matches('[role="region"][aria-labelledby="technical-expertise-title"]')).toBe(
        true,
      );
      expect(section?.querySelector('h2')?.textContent?.trim()).toBe(title);
      const headings = section?.querySelectorAll('h3');
      expect(headings).toHaveLength(7);
      expect(headings?.[0].textContent?.trim()).toBe(specialization);
      const technologies = headings?.[0].nextElementSibling;
      expect(technologies?.matches('ul[role="list"]')).toBe(true);
      expect(
        Array.from(technologies?.querySelectorAll('li') ?? [], (item) => item.textContent?.trim()),
      ).toEqual(['Angular', 'TypeScript', 'RxJS', 'Signals', 'NgRx', 'Nx']);
      expect(headings?.[1].textContent?.trim()).toBe(category);
      expect(scrollToAnchor).toHaveBeenCalledWith('technical-expertise');

      page.querySelector<HTMLButtonElement>(`button[lang="${nextLanguage}"]`)?.click();
      await fixture.whenStable();

      expect(router.url).toBe(nextPath);
      expect(page.querySelector('#technical-expertise-title')?.textContent?.trim()).toBe(nextTitle);
      expect(scrollToAnchor).toHaveBeenCalledTimes(1);
    },
  );
});
