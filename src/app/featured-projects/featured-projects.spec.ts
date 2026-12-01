import { TestBed } from '@angular/core/testing';
import { FeaturedProjects } from './featured-projects';

describe('FeaturedProjects', () => {
  it('defaults to Svelte and supplies the EIRA slider and status to the linked project panel', () => {
    const fixture = TestBed.createComponent(FeaturedProjects);
    fixture.componentRef.setInput('language', 'en');
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const visiblePanel = () => page.querySelector('[role="tabpanel"]:not([hidden])');
    expect(visiblePanel()?.querySelector('h3')?.id).toBe('featured-project-svelte-forms-title');
    expect(visiblePanel()?.textContent).toContain('Gradual rollout');
    expect(visiblePanel()?.querySelector('app-image-slider')).toBeNull();

    fixture.componentRef.setInput('caseStudyNavigation', {
      fragment: 'featured-project-eira-title',
    });
    fixture.detectChanges();
    const panel = visiblePanel();
    expect(panel?.querySelector('h3')?.id).toBe('featured-project-eira-title');
    expect(panel?.querySelector('.projects__meta > .projects__status')?.textContent?.trim()).toBe(
      'Prototype',
    );
    expect(panel?.querySelector('app-image-slider img')?.getAttribute('src')).toBe(
      '/featured-projects/eira-mobile-app.jpg',
    );
    expect(panel?.querySelector('app-image-slider')?.previousElementSibling?.textContent).toContain(
      'Project context',
    );
    const next = panel?.querySelector<HTMLButtonElement>('app-image-slider button:last-of-type');
    next?.click();
    fixture.detectChanges();
    expect(panel?.querySelector('app-image-slider img')?.getAttribute('src')).toBe(
      '/featured-projects/eira-prototype.webp',
    );
  });

  it('renders localized project content and preserves the selected project on language change', () => {
    const fixture = TestBed.createComponent(FeaturedProjects);
    fixture.componentRef.setInput('language', 'es');
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;

    const spanishSection = page;
    expect(spanishSection?.querySelector('h2')?.textContent?.trim()).toBe('Proyectos destacados');
    expect(
      Array.from(
        spanishSection?.querySelectorAll('[role="tabpanel"] h3') ?? [],
        ({ textContent }) => textContent.trim(),
      ),
    ).toEqual([
      'Cómo unifiqué los formularios en una aplicación Svelte',
      'EIRA · Monitorización respiratoria en tiempo real',
      'Smart Glass Construction Monitor',
    ]);
    const [svelteForms, eira, smartGlass] = Array.from(
      spanishSection?.querySelectorAll('[role="tabpanel"]') ?? [],
    );
    for (const panel of [svelteForms, eira, smartGlass]) {
      expect(
        Array.from(panel.querySelectorAll('h4'), (heading) => heading.textContent.trim()).slice(
          0,
          2,
        ),
      ).toEqual(['Mi aportación', 'Contexto del proyecto']);
    }
    expect(
      [svelteForms, eira, smartGlass].map((article) =>
        article.querySelector('.projects__status')?.textContent?.trim(),
      ),
    ).toEqual(['Aplicación en producción', 'Prototipo', 'En desarrollo']);
    expect(
      [svelteForms, eira, smartGlass].map((article) =>
        article.querySelector('.projects__contribution')?.textContent?.trim(),
      ),
    ).toEqual([
      'Unifiqué la presentación y la validación de formularios con componentes reutilizables.',
      'Desarrollé en Flutter la app que mostraba las lecturas de los sensores en tiempo real.',
      'Desarrollo paneles con Next.js y TypeScript para gestionar dispositivos conectados y consultar mediciones, y los integro con servicios del backend.',
    ]);
    expect(svelteForms?.textContent).toContain('SoftwareOne Global');
    expect(svelteForms?.querySelector('p.projects__overview')?.textContent).toContain(
      'aplicaban las mismas reglas de forma diferente',
    );
    expect(svelteForms?.textContent).toContain('Migración gradual');
    expect(
      Array.from(eira?.querySelectorAll('figure img') ?? [], (image) => image.getAttribute('src')),
    ).toEqual(['/featured-projects/eira-mobile-app.jpg']);
    expect(eira?.querySelector('figure figcaption')?.textContent).toContain('presión');
    expect(eira?.querySelector('.projects__overview')?.textContent).toContain(
      'EIRA era un prototipo de apoyo respiratorio',
    );
    expect(smartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'automatizar la captura de mediciones y centralizar los datos de obra',
    );
    expect(eira?.textContent).toContain('Sensores del equipo');
    expect(eira?.textContent).toContain('Ingeniería al servicio de las personas');
    expect(eira?.textContent).toContain('COVID-19');
    expect(eira?.textContent).not.toContain('Club Rotario');
    expect(smartGlass?.textContent).toContain('Raspberry Pi');
    expect(spanishSection?.textContent).toContain('En desarrollo');
    expect(spanishSection?.textContent).toContain('Colaboradora frontend');
    expect(spanishSection?.textContent).toContain('Raspberry Pi');

    page.querySelector<HTMLButtonElement>('#featured-project-smart-glass-tab')!.click();
    fixture.detectChanges();
    fixture.componentRef.setInput('language', 'en');
    fixture.detectChanges();

    const englishSection = page;
    expect(englishSection?.querySelector('h2')?.textContent?.trim()).toBe('Featured projects');
    expect(
      Array.from(
        englishSection?.querySelectorAll('[role="tabpanel"] h3') ?? [],
        ({ textContent }) => textContent.trim(),
      ),
    ).toEqual([
      'How I unified forms in a Svelte application',
      'EIRA · Real-Time Respiratory Monitoring',
      'Smart Glass Construction Monitor',
    ]);
    const [englishSvelteForms, englishEira, englishSmartGlass] = Array.from(
      englishSection?.querySelectorAll<HTMLElement>('[role="tabpanel"]') ?? [],
    );
    for (const panel of [englishSvelteForms, englishEira, englishSmartGlass]) {
      expect(
        Array.from(panel.querySelectorAll('h4'), (heading) => heading.textContent.trim()).slice(
          0,
          2,
        ),
      ).toEqual(['My contribution', 'Project context']);
    }
    expect(englishSmartGlass?.hidden).toBe(false);
    expect(
      [englishSvelteForms, englishEira, englishSmartGlass].map((article) =>
        article.querySelector('.projects__status')?.textContent?.trim(),
      ),
    ).toEqual(['Production application', 'Prototype', 'In development']);
    expect(
      [englishSvelteForms, englishEira, englishSmartGlass].map((article) =>
        article.querySelector('.projects__contribution')?.textContent?.trim(),
      ),
    ).toEqual([
      'I unified form presentation and validation with reusable components.',
      'I built the Flutter app that displayed sensor readings in real time.',
      'I build dashboards with Next.js and TypeScript to manage connected devices and monitor readings, and integrate them with backend services.',
    ]);
    expect(englishEira?.querySelector('.projects__overview')?.textContent).toContain(
      'EIRA was a respiratory support prototype',
    );
    expect(englishSmartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'automate measurement capture and centralize construction site data',
    );
    expect(englishSvelteForms?.textContent).toContain('Gradual rollout');
    expect(englishEira?.textContent).toContain('Device sensors');
    expect(englishEira?.querySelector('figure figcaption')?.textContent).toContain('pressure');
    expect(englishEira?.textContent).toContain('Engineering to help people');
    expect(englishSection?.textContent).toContain('In development');
    expect(englishSection?.textContent).toContain('Frontend contributor');
    expect(englishSection?.textContent).toContain('ColKoLabs');
    expect(
      Array.from(englishSection?.querySelectorAll('[role="tabpanel"]') ?? [], (panel) =>
        Array.from(panel.querySelectorAll('.projects__technologies li'), (item) =>
          item.textContent?.trim(),
        ),
      ),
    ).toEqual([
      [],
      ['Flutter', 'Node.js', 'MySQL', 'C++', 'EAGLE PCB Design'],
      ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'YOLOv11', 'OCR'],
    ]);
  });
});
