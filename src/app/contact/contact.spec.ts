import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';

describe('Contact', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it.each([
    {
      home: '/',
      path: '/contact',
      nav: 'Contact',
      heading: "Let's connect",
      invitation:
        "Interested in discussing frontend opportunities, engineering challenges, or complex software products? I'd be happy to hear from you.",
      availability: 'Open to frontend roles',
      details: 'Medellín, Colombia · Spanish & English',
      actions: ['Email me', 'LinkedIn', 'Download CV'],
      nextLanguage: 'es',
      nextPath: '/es/contact',
      nextHeading: 'Conectemos',
    },
    {
      home: '/es',
      path: '/es/contact',
      nav: 'Contacto',
      heading: 'Conectemos',
      invitation:
        '¿Te interesa conversar sobre oportunidades en frontend, retos de ingeniería o productos de software complejos? Me encantaría saber de ti.',
      availability: 'Abierta a roles de frontend',
      details: 'Medellín, Colombia · Español e inglés',
      actions: ['Escríbeme', 'LinkedIn', 'Descargar CV (en inglés)'],
      nextLanguage: 'en',
      nextPath: '/contact',
      nextHeading: "Let's connect",
    },
  ])('offers localized contact actions on $path', async (content) => {
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockImplementation(() => {});
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    await router.navigateByUrl(content.home);
    await fixture.whenStable();

    const page: HTMLElement = fixture.nativeElement;
    const navLink = page.querySelector<HTMLAnchorElement>(`nav a[href="${content.path}"]`)!;
    expect(navLink?.textContent?.trim()).toBe(content.nav);
    navLink.click();
    await fixture.whenStable();

    const section = page.querySelector('main > app-contact:last-child');
    const heading = section?.querySelector('h2');
    expect(router.url).toBe(content.path);
    expect(scrollToAnchor).toHaveBeenLastCalledWith('contact');
    expect(navLink.getAttribute('aria-current')).toBe('location');
    expect(document.activeElement).toBe(heading);
    expect(section?.getAttribute('aria-labelledby')).toBe(heading?.id);
    expect(heading?.textContent?.trim()).toBe(content.heading);
    expect(section?.textContent).toContain(content.invitation);
    expect(section?.textContent).toContain(content.availability);
    expect(section?.textContent).toContain(content.details);

    const actions = Array.from(section?.querySelectorAll('a') ?? []);
    expect(actions.map((link) => link.textContent?.trim())).toEqual(content.actions);
    expect(actions.map((link) => link.getAttribute('href'))).toEqual([
      'mailto:maribell426@hotmail.com',
      'https://www.linkedin.com/in/maribel-gutierrez/',
      '/cv/Maribel-Gutierrez-CV-En.pdf',
    ]);
    expect(actions[2].hasAttribute('download')).toBe(true);

    page.querySelector<HTMLButtonElement>(`button[lang="${content.nextLanguage}"]`)?.click();
    await fixture.whenStable();

    expect(router.url).toBe(content.nextPath);
    expect(heading?.textContent?.trim()).toBe(content.nextHeading);
  });
});
