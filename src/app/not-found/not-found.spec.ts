import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';

describe('Portfolio 404 page', () => {
  it.each([
    ['/missing', 'en', '404 — Page not found', 'Back to the portfolio', '/'],
    ['/es/missing', 'es', '404 — Página no encontrada', 'Volver al portafolio', '/es'],
  ])('shows a localized recovery link at %s', async (url, language, heading, label, home) => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create(url);
    const page = harness.routeNativeElement;
    const title = page?.querySelector('main h1');
    const link = page?.querySelector<HTMLAnchorElement>('a');
    const router = TestBed.inject(Router);

    expect(router.url).toBe(url);
    expect(title?.textContent?.trim()).toBe(heading);
    expect(document.activeElement).toBe(title);
    expect(document.documentElement.lang).toBe(language);
    expect(document.title).toContain(heading);
    expect(link?.textContent?.trim()).toBe(label);
    expect(link?.getAttribute('href')).toBe(home);

    link?.click();
    await harness.fixture.whenStable();
    expect(router.url).toBe(home);
    expect(harness.routeNativeElement?.querySelector('.hero')).toBeTruthy();
    expect(document.activeElement).toBe(harness.routeNativeElement?.querySelector('h1'));
  });
});
