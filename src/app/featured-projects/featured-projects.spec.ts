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

    const spanishSection = page.querySelector(
      'main [role="region"][aria-labelledby="featured-projects-title"]',
    );
    expect(spanishSection?.querySelector('h2')?.textContent).toBe('Proyectos destacados');
    expect(
      Array.from(spanishSection?.querySelectorAll('article h3') ?? [], ({ textContent }) =>
        textContent.trim(),
      ),
    ).toEqual([
      'EIRA · Monitorización respiratoria en tiempo real',
      'Smart Glass Construction Monitor',
    ]);
    const [eira, smartGlass] = Array.from(spanishSection?.querySelectorAll('article') ?? []);
    expect(
      Array.from(eira?.querySelectorAll('figure img') ?? [], (image) => image.getAttribute('src')),
    ).toEqual(['/featured-projects/eira-mobile-app.jpg', '/featured-projects/eira-prototype.webp']);
    expect(eira?.querySelector('figure figcaption')?.textContent).toContain('presión');
    const caseStudy = spanishSection?.querySelector<HTMLDetailsElement>('article details');
    const caseStudyToggle = caseStudy?.querySelector('summary');
    expect(caseStudyToggle?.textContent?.trim()).toBe('Ver caso de estudio');
    expect(caseStudy?.open).toBe(false);
    caseStudyToggle?.click();
    expect(caseStudy?.open).toBe(true);
    expect(caseStudy?.textContent).toContain('Sensores del equipo');
    expect(caseStudy?.textContent).toContain('Ingeniería al servicio de las personas');
    expect(caseStudy?.textContent).toContain('COVID-19');
    expect(caseStudy?.textContent).not.toContain('Club Rotario');
    const smartGlassCase = smartGlass?.querySelector<HTMLDetailsElement>('details');
    expect(smartGlassCase?.open).toBe(false);
    smartGlassCase?.querySelector('summary')?.click();
    expect(smartGlassCase?.open).toBe(true);
    expect(smartGlassCase?.textContent).toContain('Raspberry Pi');

    const articleLabels = [eira, smartGlass].map((article) => {
      const heading = article?.querySelector('h3');
      expect(article?.getAttribute('aria-labelledby')).toBe(heading?.id);
      const labels = article?.querySelector('summary')?.getAttribute('aria-labelledby')?.split(' ');
      return labels?.map((id) => page.querySelector(`#${id}`)?.textContent?.trim()).join(' ');
    });
    expect(articleLabels).toEqual([
      'Ver caso de estudio EIRA · Monitorización respiratoria en tiempo real',
      'Ver caso de estudio Smart Glass Construction Monitor',
    ]);
    expect(spanishSection?.textContent).toContain('En desarrollo');
    expect(spanishSection?.textContent).toContain('Colaboradora frontend');
    expect(spanishSection?.textContent).toContain('Raspberry Pi');

    page.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();

    const englishSection = page.querySelector('main [aria-labelledby="featured-projects-title"]');
    expect(englishSection?.querySelector('h2')?.textContent).toBe('Featured projects');
    expect(
      Array.from(englishSection?.querySelectorAll('article h3') ?? [], ({ textContent }) =>
        textContent.trim(),
      ),
    ).toEqual(['EIRA · Real-Time Respiratory Monitoring', 'Smart Glass Construction Monitor']);
    expect(englishSection?.querySelector('article summary')?.textContent?.trim()).toBe(
      'View case study',
    );
    expect(englishSection?.querySelector('article details')?.textContent).toContain(
      'Device sensors',
    );
    expect(englishSection?.querySelector('article figure figcaption')?.textContent).toContain(
      'pressure',
    );
    expect(englishSection?.querySelector('article details')?.textContent).toContain(
      'Engineering to help people',
    );
    expect(englishSection?.textContent).toContain('In development');
    expect(englishSection?.textContent).toContain('Frontend contributor');
    expect(englishSection?.textContent).toContain('ColKoLabs');
    expect(
      Array.from(englishSection?.querySelectorAll('article') ?? [], (article) =>
        Array.from(article.querySelectorAll('ul li'), (item) => item.textContent?.trim()),
      ),
    ).toEqual([
      ['Flutter', 'Node.js', 'MySQL', 'C++', 'EAGLE PCB Design'],
      ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'YOLOv11', 'OCR'],
    ]);
  });
});
