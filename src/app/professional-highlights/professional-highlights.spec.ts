import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from '../app';
import { routes } from '../app.routes';
import { ProfessionalHighlights } from './professional-highlights';

describe('ProfessionalHighlights', () => {
  it('renders the highlights in English and updates them when the language changes', async () => {
    const fixture = TestBed.createComponent(ProfessionalHighlights);
    fixture.componentRef.setInput('language', 'en');
    await fixture.whenStable();
    const section: HTMLElement = fixture.nativeElement;

    expect(section.querySelector('#highlights-title')?.textContent).toBe('Professional highlights');
    expect(section.querySelectorAll('.highlights-list li')).toHaveLength(4);
    expect(section.querySelector('.highlights-list')?.textContent).toContain('6+ years');
    expect(section.querySelector('.highlights-list')?.textContent).toContain('Nx, microfrontends and modular design');
    expect(section.querySelector('.highlights-list')?.textContent).toContain('web, mobile, IoT and electronics');

    fixture.componentRef.setInput('language', 'es');
    await fixture.whenStable();
    expect(section.querySelector('#highlights-title')?.textContent).toBe('Aspectos profesionales destacados');
    expect(section.querySelectorAll('.highlights-list li')).toHaveLength(4);
    expect(section.querySelector('.highlights-list')?.textContent).toContain('Más de 6 años');
    expect(section.querySelector('.highlights-list')?.textContent).toContain('Nx, microfrontends y diseño modular');
    expect(section.querySelector('.highlights-list')?.textContent).toContain('web, móvil, IoT y electrónica');

    fixture.componentRef.setInput('language', 'en');
    await fixture.whenStable();
    expect(section.querySelector('#highlights-title')?.textContent).toBe('Professional highlights');
    expect(section.querySelector('.highlights-list')?.textContent).toContain('6+ years');
  });

  it('follows the page language selector', async () => {
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter(routes)] });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector<HTMLButtonElement>('button[lang="es"]')!.click();
    await fixture.whenStable();
    expect(page.querySelector('#highlights-title')?.textContent).toBe('Aspectos profesionales destacados');

    page.querySelector<HTMLButtonElement>('button[lang="en"]')!.click();
    await fixture.whenStable();
    expect(page.querySelector('#highlights-title')?.textContent).toBe('Professional highlights');
  });
});
