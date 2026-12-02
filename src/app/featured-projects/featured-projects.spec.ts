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
    expect(visiblePanel()?.textContent).toContain('The key decision: a gradual migration instead of a rewrite');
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
      'The challenge',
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
      'Cómo eliminé la duplicación de formularios y validaciones en una app Svelte sin detener las entregas del equipo',
      'EIRA · Prototipo de apoyo respiratorio de bajo coste, del hardware a la app',
      'Smart Glass Construction Monitor · Plataforma IoT para medir en obra',
    ]);
    const [svelteForms, eira, smartGlass] = Array.from(
      spanishSection?.querySelectorAll('[role="tabpanel"]') ?? [],
    );
    expect(
      [svelteForms, eira, smartGlass].map((panel) =>
        Array.from(panel.querySelectorAll('h4'), (heading) => heading.textContent.trim()).slice(0, 2),
      ),
    ).toEqual([
      ['Mi aportación', 'El problema'],
      ['Mi contribución', 'El reto'],
      ['Mi contribución', 'El proyecto'],
    ]);
    expect(
      [svelteForms, eira, smartGlass].map((article) =>
        article.querySelector('.projects__status')?.textContent?.trim(),
      ),
    ).toEqual(['Aplicación en producción', 'Prototipo', 'Prototipo en desarrollo']);
    expect(
      [svelteForms, eira, smartGlass].map((article) =>
        article.querySelector('.projects__contribution')?.textContent?.trim(),
      ),
    ).toEqual([
      'Propuse, diseñé y lideré la adopción de una librería de componentes de formulario reutilizables en una aplicación en producción. Convencí al líder del equipo, capacité a los desarrolladores y migré cerca de 8 formularios sin frenar las entregas de un equipo frontend de 4 a 5 personas.',
      'Diseñé el hardware, el firmware y la app móvil de un prototipo de apoyo respiratorio de bajo coste, creado con recursos disponibles en Colombia durante la escasez de equipos por la pandemia de COVID-19.',
      'Diseño la arquitectura de comunicación, construyo el frontend y establezco las prácticas de ingeniería de una plataforma IoT que automatiza la captura de mediciones en obra con visión por computador, en un equipo distribuido entre Colombia y Australia.',
    ]);
    expect(svelteForms?.textContent).toContain('SoftwareOne Global');
    expect(svelteForms?.querySelector('p.projects__overview')?.textContent).toContain(
      'Los formularios se habían construido por copy-paste',
    );
    expect(svelteForms?.textContent).toContain(
      'La decisión clave: migración gradual en lugar de reescritura',
    );
    expect(svelteForms?.textContent).toContain('capacité a los desarrolladores');
    expect(svelteForms?.textContent).toContain(
      'Migré cerca de 8 formularios con apariencia, mensajes de error y comportamiento coherentes',
    );
    expect(
      Array.from(svelteForms?.querySelectorAll('.projects__technologies li') ?? [], (item) =>
        item.textContent.trim(),
      ),
    ).toEqual(['Svelte', 'Pruebas unitarias', 'Pruebas de integración']);
    expect(
      Array.from(eira?.querySelectorAll('figure img') ?? [], (image) => image.getAttribute('src')),
    ).toEqual(['/featured-projects/eira-mobile-app.jpg']);
    expect(eira?.querySelector('figure figcaption')?.textContent).toContain('presión');
    expect(eira?.querySelector('.projects__overview')?.textContent).toContain(
      'Con las fronteras cerradas',
    );
    expect(smartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'automatizar la captura de mediciones y centralizar los datos de obra',
    );
    expect(eira?.textContent).toContain('Teensy (C++)');
    expect(eira?.textContent).toContain('Trabajo multidisciplinario');
    expect(eira?.textContent).toContain('COVID-19');
    expect(eira?.textContent).not.toContain('Club Rotario');
    expect(smartGlass?.textContent).toContain('Raspberry Pi');
    expect(spanishSection?.textContent).toContain('Prototipo en desarrollo');
    expect(spanishSection?.textContent).toContain('Frontend, arquitectura e ingeniería de procesos');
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
      'How I eliminated duplicated form code and validation in a Svelte app without interrupting the team’s releases',
      'EIRA · Low-cost respiratory support prototype, from hardware to app',
      'Smart Glass Construction Monitor · IoT platform for construction site measurements',
    ]);
    const [englishSvelteForms, englishEira, englishSmartGlass] = Array.from(
      englishSection?.querySelectorAll<HTMLElement>('[role="tabpanel"]') ?? [],
    );
    expect(
      [englishSvelteForms, englishEira, englishSmartGlass].map((panel) =>
        Array.from(panel.querySelectorAll('h4'), (heading) => heading.textContent.trim()).slice(0, 2),
      ),
    ).toEqual([
      ['My contribution', 'The problem'],
      ['My contribution', 'The challenge'],
      ['My contribution', 'The project'],
    ]);
    expect(englishSmartGlass?.hidden).toBe(false);
    expect(
      [englishSvelteForms, englishEira, englishSmartGlass].map((article) =>
        article.querySelector('.projects__status')?.textContent?.trim(),
      ),
    ).toEqual(['Production application', 'Prototype', 'Prototype in development']);
    expect(
      [englishSvelteForms, englishEira, englishSmartGlass].map((article) =>
        article.querySelector('.projects__contribution')?.textContent?.trim(),
      ),
    ).toEqual([
      'I proposed and designed a library of reusable form components and led its adoption in a production application. I got the team lead on board, trained the developers, and migrated about 8 forms without slowing releases for a frontend team of 4 to 5 people.',
      'I designed the hardware, firmware, and mobile app for a low-cost respiratory support prototype built with resources available in Colombia during the COVID-19 equipment shortage.',
      'I design the communication architecture, build the frontend, and establish engineering practices for an IoT platform that automates construction site measurements using computer vision. Our team works across Colombia and Australia.',
    ]);
    expect(englishEira?.querySelector('.projects__overview')?.textContent).toContain(
      'With the borders closed',
    );
    expect(englishSmartGlass?.querySelector('.projects__overview')?.textContent).toContain(
      'automate measurement capture and centralize construction site data',
    );
    expect(englishSvelteForms?.textContent).toContain(
      'The key decision: a gradual migration instead of a rewrite',
    );
    expect(englishSvelteForms?.textContent).toContain('trained the developers');
    expect(englishSvelteForms?.textContent).toContain(
      'I migrated about 8 forms with consistent appearance, error messages, and behavior',
    );
    expect(englishEira?.textContent).toContain('USB serial');
    expect(englishEira?.querySelector('figure figcaption')?.textContent).toContain('pressure');
    expect(englishEira?.textContent).toContain('Multidisciplinary teamwork');
    expect(englishSection?.textContent).toContain('Prototype in development');
    expect(englishSection?.textContent).toContain('Frontend, architecture, and engineering practices');
    expect(englishSection?.textContent).toContain('ColKoLabs');
    expect(
      Array.from(englishSection?.querySelectorAll('[role="tabpanel"]') ?? [], (panel) =>
        Array.from(panel.querySelectorAll('.projects__technologies li'), (item) =>
          item.textContent?.trim(),
        ),
      ),
    ).toEqual([
      ['Svelte', 'Unit testing', 'Integration testing'],
      ['C++', 'Teensy', 'EAGLE PCB Design', 'Flutter', 'Node.js', 'MySQL'],
      [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'FastAPI',
        'PostgreSQL',
        'Raspberry Pi',
        'GitHub Actions',
      ],
    ]);
  });
});
