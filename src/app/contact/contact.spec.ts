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
      identity: "Let's Connect",
      heading: "Let's build better software together.",
      invitation:
        "I'm open to frontend engineering opportunities, technical collaboration, and conversations about challenging software products.",
      availability: 'Open to opportunities · Remote, hybrid & on-site',
      details: 'Medellín, Colombia · UTC−5',
      actions: ['Email me', 'LinkedIn', 'Download CV'],
      nextLanguage: 'es',
      nextPath: '/es/contact',
      nextHeading: 'Construyamos mejor software juntos.',
    },
    {
      home: '/es',
      path: '/es/contact',
      nav: 'Contacto',
      identity: 'Conectemos',
      heading: 'Construyamos mejor software juntos.',
      invitation:
        'Estoy abierta a oportunidades en ingeniería frontend, colaboraciones técnicas y conversaciones sobre productos de software que planteen nuevos desafíos.',
      availability: 'Abierta a oportunidades · Remoto, híbrido y presencial',
      details: 'Medellín, Colombia · UTC−5',
      actions: ['Enviar correo', 'LinkedIn', 'Descargar CV (en inglés)'],
      nextLanguage: 'en',
      nextPath: '/contact',
      nextHeading: "Let's build better software together.",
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
    expect(section?.textContent).toContain(content.identity);
    expect(section?.textContent).toContain(content.invitation);
    expect(section?.textContent).toContain(content.availability);
    expect(section?.textContent).toContain(content.details);

    const actions = Array.from(section?.querySelectorAll('a') ?? []);
    expect(actions.map((link) => link.textContent?.trim())).toEqual(content.actions);
    expect(actions.map((link) => link.getAttribute('href'))).toEqual([
      'mailto:maribel.gutierrez.dev@gmail.com',
      'https://www.linkedin.com/in/maribel-gutierrez/',
      '/cv/Maribel-Gutierrez-Senior-Frontend-Engineer-CV-EN.pdf',
    ]);
    expect(actions[2].getAttribute('download')).toBe(
      'Maribel-Gutierrez-Senior-Frontend-Engineer-CV-EN.pdf',
    );
    expect(section?.querySelector('.contact__email')?.textContent?.trim()).toBe(
      'maribel.gutierrez.dev@gmail.com',
    );
    expect(section?.querySelector('.contact__email')?.closest('a')).toBeNull();
    expect(
      actions[2].compareDocumentPosition(section!.querySelector('.contact__availability')!),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);

    page.querySelector<HTMLButtonElement>(`button[lang="${content.nextLanguage}"]`)?.click();
    await fixture.whenStable();

    expect(router.url).toBe(content.nextPath);
    expect(heading?.textContent?.trim()).toBe(content.nextHeading);
  });
});
