import { ViewportScroller } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';

const EXPECTED_CONTENT = {
  en: {
    title: 'Technical skills',
    groups: [
      {
        title: 'Core Frontend Expertise',
        categories: [
          [
            'Frontend Development',
            'TypeScript|JavaScript (ES6+)|HTML5|CSS3|Complex forms|Tailwind CSS|Headless UI|Frontend performance optimization',
          ],
          ['Angular Ecosystem', 'Angular|RxJS|NgRx|Angular Signals|Angular Material|PrimeNG'],
          [
            'React & Next.js',
            'React|Next.js|App Router|Server-side rendering (SSR)|React Hooks|Custom hooks|Context API|Authentication|React testing',
          ],
          [
            'Frontend Architecture',
            'Microfrontends|Nx|Modular architecture|Component-based architecture|Reusable component libraries',
          ],
          [
            'Testing & Engineering Quality',
            'Jest|Cypress|Unit testing|Integration testing|End-to-end testing|Test-driven development (TDD)|Code reviews|Refactoring',
          ],
        ],
      },
      {
        title: 'Complementary Engineering Skills',
        categories: [
          [
            'Backend & Integration',
            'Node.js|Python|FastAPI|PostgreSQL|REST APIs|Auth0|Sanity CMS|IoT|Hardware and software integration',
          ],
          [
            'Development Practices & Tooling',
            'Git|GitHub Actions|Docker|Microsoft Azure|AWS|AI-assisted development|GitHub Copilot|Claude Code|Codex',
          ],
        ],
      },
    ],
  },
  es: {
    title: 'Habilidades técnicas',
    groups: [
      {
        title: 'Competencias principales en frontend',
        categories: [
          [
            'Desarrollo frontend',
            'TypeScript|JavaScript (ES6+)|HTML5|CSS3|Formularios complejos|Tailwind CSS|Headless UI|Optimización del rendimiento frontend',
          ],
          ['Ecosistema Angular', 'Angular|RxJS|NgRx|Angular Signals|Angular Material|PrimeNG'],
          [
            'React y Next.js',
            'React|Next.js|App Router|Renderizado del lado del servidor (SSR)|React Hooks|Hooks personalizados|Context API|Autenticación|Pruebas en React',
          ],
          [
            'Arquitectura frontend',
            'Microfrontends|Nx|Arquitectura modular|Arquitectura basada en componentes|Bibliotecas de componentes reutilizables',
          ],
          [
            'Pruebas y calidad de ingeniería',
            'Jest|Cypress|Pruebas unitarias|Pruebas de integración|Pruebas de extremo a extremo|Desarrollo guiado por pruebas (TDD)|Revisiones de código|Refactorización',
          ],
        ],
      },
      {
        title: 'Competencias complementarias de ingeniería',
        categories: [
          [
            'Backend e integración',
            'Node.js|Python|FastAPI|PostgreSQL|APIs REST|Auth0|Sanity CMS|IoT|Integración de hardware y software',
          ],
          [
            'Prácticas y herramientas de desarrollo',
            'Git|GitHub Actions|Docker|Microsoft Azure|AWS|Desarrollo asistido por IA|GitHub Copilot|Claude Code|Codex',
          ],
        ],
      },
    ],
  },
} as const;

function expectLocalizedSkills(page: HTMLElement, language: keyof typeof EXPECTED_CONTENT): void {
  const expected = EXPECTED_CONTENT[language];
  const section = page.querySelector('#technical-expertise');
  expect(section?.matches('[role="region"][aria-labelledby="technical-expertise-title"]')).toBe(
    true,
  );
  expect(section?.querySelector('h2')?.textContent?.trim()).toBe(expected.title);
  expect(document.documentElement.lang).toBe(language);

  const groupHeadings = Array.from(section?.querySelectorAll('h3') ?? []);
  expect(groupHeadings.map((heading) => heading.textContent?.trim())).toEqual(
    expected.groups.map((group) => group.title),
  );

  expected.groups.forEach((group, groupIndex) => {
    const categoryList = groupHeadings[groupIndex].nextElementSibling;
    expect(categoryList?.matches('ul[role="list"]')).toBe(true);
    const categories = Array.from(categoryList?.children ?? []);
    expect(categories).toHaveLength(group.categories.length);
    group.categories.forEach(([title, skills], categoryIndex) => {
      const category = categories[categoryIndex];
      expect(category.querySelector('h4')?.textContent?.trim()).toBe(title);
      expect(category.querySelector('h4 svg')?.getAttribute('aria-hidden')).toBe('true');
      const list = category.querySelector('ul[role="list"]');
      expect(Array.from(list?.children ?? [], (item) => item.textContent?.trim())).toEqual(
        skills.split('|'),
      );
    });
  });
  expect(section?.querySelector('a, button, input, [tabindex]:not([tabindex="-1"])')).toBeNull();
}

describe('TechnicalExpertise', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
  });

  it.each([
    {
      path: '/technical-expertise',
      language: 'en',
      nextLanguage: 'es',
      nextPath: '/es/technical-expertise',
    },
    {
      path: '/es/technical-expertise',
      language: 'es',
      nextLanguage: 'en',
      nextPath: '/technical-expertise',
    },
  ] as const)(
    'groups the verified skills on $path and when switching languages',
    async ({ path, language, nextLanguage, nextPath }) => {
      const scrollToAnchor = vi
        .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
        .mockImplementation(() => {});
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);
      await router.navigateByUrl(path);
      await fixture.whenStable();

      const page: HTMLElement = fixture.nativeElement;
      expectLocalizedSkills(page, language);
      expect(scrollToAnchor).toHaveBeenCalledWith('technical-expertise');

      page.querySelector<HTMLButtonElement>(`button[lang="${nextLanguage}"]`)?.click();
      await fixture.whenStable();

      expect(router.url).toBe(nextPath);
      expectLocalizedSkills(page, nextLanguage);
      expect(scrollToAnchor).toHaveBeenCalledTimes(1);
    },
  );
});
