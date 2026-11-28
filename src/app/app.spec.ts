import { TestBed } from '@angular/core/testing';
import { ViewportScroller } from '@angular/common';
import { provideRouter, Router } from '@angular/router';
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

    expect(page.querySelector('h1')?.textContent?.trim()).toMatch(/Hi, I'm\s+Maribel Andrea Gutierrez\./);
    expect(page.querySelector('a')?.textContent?.trim()).toBe('View LinkedIn profile');
    expect(page.querySelector('a')?.getAttribute('href')).toBe(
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
    expect(page.querySelector('a')?.textContent?.trim()).toBe('Ver perfil de LinkedIn');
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
      expect(scrollToAnchor).toHaveBeenCalledWith(section);

      page.querySelector<HTMLButtonElement>('button[lang="en"]')?.click();
      await fixture.whenStable();

      expect(router.url).toBe(`/${section}?source=direct#${section}`);
      expect(page.querySelector('h1')?.textContent).toContain("Hi, I'm");
      expect(Array.from(page.querySelectorAll('app-portfolio-layout main > *'))).toEqual(sections);
      expect(scrollToAnchor).toHaveBeenCalledTimes(1);
    },
  );
});
