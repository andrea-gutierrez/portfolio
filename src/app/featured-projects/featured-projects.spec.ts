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
      'Cómo unifiqué los formularios en una aplicación Svelte',
      'EIRA · Monitorización respiratoria en tiempo real',
      'Smart Glass Construction Monitor',
    ]);
    const [svelteForms, eira, smartGlass] = Array.from(
      spanishSection?.querySelectorAll('article') ?? [],
    );
    expect(svelteForms?.textContent).toContain('SoftwareOne Global');
    expect(svelteForms?.querySelector('p.projects__overview')?.textContent).toContain(
      'validaciones comunes',
    );
    const svelteCase = svelteForms?.querySelector<HTMLDetailsElement>('details');
    expect(svelteCase?.open).toBe(false);
    svelteCase?.querySelector('summary')?.click();
    expect(svelteCase?.open).toBe(true);
    expect(svelteCase?.textContent).toContain('Migración gradual');
    expect(
      Array.from(eira?.querySelectorAll('figure img') ?? [], (image) => image.getAttribute('src')),
    ).toEqual(['/featured-projects/eira-mobile-app.jpg', '/featured-projects/eira-prototype.webp']);
    expect(eira?.querySelector('figure figcaption')?.textContent).toContain('presión');
    expect(eira?.querySelector('.projects__overview')?.textContent).toContain(
      'Desarrollé la aplicación móvil en Flutter',
    );
    expect(smartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'Desarrollo paneles con Next.js y TypeScript',
    );
    expect(smartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'Conecto los paneles con los servicios del backend',
    );
    const caseStudy = eira?.querySelector<HTMLDetailsElement>('details');
    const caseStudyToggle = caseStudy?.querySelector('summary');
    expect(caseStudyToggle?.textContent?.trim()).toBe('Ver caso de estudio');
    expect(caseStudy?.open).toBe(false);
    expect(eira?.querySelector('.projects__technologies')?.closest('details')).toBe(caseStudy);
    caseStudyToggle?.click();
    expect(caseStudy?.open).toBe(true);
    expect(caseStudy?.textContent).toContain('Sensores del equipo');
    expect(caseStudy?.textContent).toContain('Ingeniería al servicio de las personas');
    expect(caseStudy?.textContent).toContain('COVID-19');
    expect(caseStudy?.textContent).not.toContain('Club Rotario');
    const smartGlassCase = smartGlass?.querySelector<HTMLDetailsElement>('details');
    expect(smartGlassCase?.open).toBe(false);
    expect(smartGlass?.querySelector('.projects__technologies')?.closest('details')).toBe(
      smartGlassCase,
    );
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
    ).toEqual([
      'How I unified forms in a Svelte application',
      'EIRA · Real-Time Respiratory Monitoring',
      'Smart Glass Construction Monitor',
    ]);
    const [englishSvelteForms, englishEira, englishSmartGlass] = Array.from(
      englishSection?.querySelectorAll('article') ?? [],
    );
    expect(englishEira?.querySelector('.projects__overview')?.textContent).toContain(
      'I built the Flutter mobile app',
    );
    expect(englishSmartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'I build dashboards with Next.js and TypeScript',
    );
    expect(englishSmartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'I connect the dashboards to backend services',
    );
    expect(englishSvelteForms?.querySelector('details')?.textContent).toContain('Gradual rollout');
    expect(englishEira?.querySelector('summary')?.textContent?.trim()).toBe(
      'View case study',
    );
    expect(englishEira?.querySelector('details')?.textContent).toContain(
      'Device sensors',
    );
    expect(englishSection?.querySelector('article figure figcaption')?.textContent).toContain(
      'pressure',
    );
    expect(englishEira?.querySelector('details')?.textContent).toContain(
      'Engineering to help people',
    );
    expect(englishSection?.textContent).toContain('In development');
    expect(englishSection?.textContent).toContain('Frontend contributor');
    expect(englishSection?.textContent).toContain('ColKoLabs');
    expect(
      Array.from(englishSection?.querySelectorAll('article') ?? [], (article) =>
        Array.from(article.querySelectorAll('details ul li'), (item) => item.textContent?.trim()),
      ),
    ).toEqual([
      [],
      ['Flutter', 'Node.js', 'MySQL', 'C++', 'EAGLE PCB Design'],
      ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'YOLOv11', 'OCR'],
    ]);
  });
});
