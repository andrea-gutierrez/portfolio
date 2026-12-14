import { TestBed } from '@angular/core/testing';
import { ProfessionalRecommendations } from './professional-recommendations';

describe('ProfessionalRecommendations', () => {
  function render(language: 'en' | 'es' = 'en') {
    TestBed.configureTestingModule({ imports: [ProfessionalRecommendations] });
    const fixture = TestBed.createComponent(ProfessionalRecommendations);
    fixture.componentRef.setInput('language', language);
    fixture.detectChanges();
    return fixture;
  }

  it('renders all three recommendations with semantic quotes and verified relationships', () => {
    const page: HTMLElement = render().nativeElement;
    const entries = page.querySelectorAll('figure');

    expect(page.querySelector('h2')?.textContent?.trim()).toBe('Professional Recommendations');
    expect(page.querySelectorAll('h3')).toHaveLength(3);
    expect(page.querySelectorAll('blockquote p')).toHaveLength(3);
    expect(page.querySelectorAll('figcaption strong').length).toBe(3);
    expect(page.textContent).toContain('Martin Calderon Cortes');
    expect(page.textContent).toContain('Former Technical Lead at SoftwareOne');
    expect(page.textContent).toContain('Frederik Lefèvre');
    expect(page.textContent).toContain('Former Manager at SoftwareOne');
    expect(page.textContent).toContain('Guillermo Guirales');
    expect(page.textContent).toContain('Former Manager at Dinntec');
    expect(entries[0].querySelector('blockquote')?.getAttribute('cite')).toBeNull();
    expect(page.querySelector('a')?.getAttribute('href')).toBe(
      'https://www.linkedin.com/in/maribel-gutierrez/',
    );
    expect(page.querySelector('a')?.textContent?.trim()).toBe('View LinkedIn profile');
  });

  it('renders equivalent Spanish topics, quotations, relationships, and link text', () => {
    const page: HTMLElement = render('es').nativeElement;

    expect(page.querySelector('h2')?.textContent?.trim()).toBe('Recomendaciones profesionales');
    expect(page.querySelectorAll('blockquote[lang="es"]')).toHaveLength(3);
    expect(page.textContent).toContain('Pensamiento analítico y resolución de problemas');
    expect(page.textContent).toContain('Fue líder técnico en SoftwareOne');
    expect(page.textContent).toContain('Traducción de las recomendaciones originales en inglés');
    expect(page.textContent).not.toContain('Senior Frontend Developer');
    expect(page.querySelector('a')?.textContent?.trim()).toBe('Ver perfil de LinkedIn');
  });
});
