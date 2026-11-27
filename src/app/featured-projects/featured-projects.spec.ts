import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';

describe('FeaturedProjects', () => {
  it('renders the featured project and follows the portfolio language selector', async () => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/es');
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    const spanishSection = page.querySelector('main [aria-labelledby="featured-projects-title"]');
    expect(spanishSection?.querySelector('h2')?.textContent).toBe('Proyectos destacados');
    expect(spanishSection?.querySelector('h3')?.textContent).toBe(
      'Smart Glass Construction Monitor',
    );
    expect(spanishSection?.textContent).toContain('En desarrollo');
    expect(spanishSection?.textContent).toContain('Colaboradora frontend');
    expect(spanishSection?.textContent).toContain('Raspberry Pi');

    page.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();

    const englishSection = page.querySelector('main [aria-labelledby="featured-projects-title"]');
    expect(englishSection?.querySelector('h2')?.textContent).toBe('Featured projects');
    expect(englishSection?.querySelector('h3')?.textContent).toBe(
      'Smart Glass Construction Monitor',
    );
    expect(englishSection?.textContent).toContain('In development');
    expect(englishSection?.textContent).toContain('Frontend contributor');
    expect(englishSection?.textContent).toContain('ColKoLabs');
    expect(
      Array.from(englishSection?.querySelectorAll('li') ?? [], (item) => item.textContent),
    ).toEqual([
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'PostgreSQL',
      'YOLOv11',
      'OCR',
    ]);
  });
});
