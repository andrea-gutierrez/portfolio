import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';
import { routes } from '../../app.routes';

@Component({
  imports: [Footer],
  template: '<footer app-footer [language]="language"></footer>',
})
class FooterTestHost {
  language: 'en' | 'es' = 'en';
}

describe('Footer', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FooterTestHost],
      providers: [provideRouter(routes)],
    });
  });

  it('renders the current year and portfolio owner in the semantic footer landmark', () => {
    const fixture = TestBed.createComponent(FooterTestHost);
    fixture.detectChanges();
    const footer: HTMLElement = fixture.nativeElement.querySelector('footer')!;

    expect(footer.textContent?.trim()).toBe(
      `© ${new Date().getFullYear()} Maribel Andrea Gutierrez`,
    );
    expect(footer.querySelector('a, button, [tabindex]')).toBeNull();
  });

  it('updates the copyright year rendering when the language changes', () => {
    const fixture = TestBed.createComponent(FooterTestHost);
    fixture.detectChanges();
    fixture.componentInstance.language = 'es';
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('footer')?.textContent?.trim()).toBe(
      `© ${new Date().getFullYear()} Maribel Andrea Gutierrez`,
    );
  });
});
