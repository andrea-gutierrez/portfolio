import { ViewportScroller } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../app.routes';
import { Navbar } from './navbar';
import { PORTFOLIO_SECTIONS } from '../../portfolio-layout/portfolio-navigation';

@Component({
  imports: [Navbar],
  template: `
    <app-navbar
      [language]="language"
      [activeSection]="activeSection"
      [links]="links"
      [sectionNavigationInfo]="sectionNavigationInfo"
    />
    <a href="#content">Content</a>
    <h2 id="hero" tabindex="-1">Home</h2>
  `,
})
class NavbarTestHost {
  readonly language = 'es' as const;
  readonly activeSection = 'hero' as const;
  readonly links = PORTFOLIO_SECTIONS.map((section) => ({
    section,
    commands: section === 'hero' ? ['/es'] : ['/es', section],
  }));
  readonly sectionNavigationInfo = Symbol('focus section');
}

describe('Navbar', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NavbarTestHost],
      providers: [provideRouter(routes)],
    });
  });

  it('opens the mobile navigation, closes it with Escape, and closes it on section activation', async () => {
    const fixture = TestBed.createComponent(NavbarTestHost);
    fixture.detectChanges();

    const page: HTMLElement = fixture.nativeElement;
    const toggle = page.querySelector<HTMLButtonElement>('app-navbar button[aria-controls]')!;
    const restoreToggleFocus = vi.spyOn(toggle, 'focus');
    const nav = page.querySelector('app-navbar nav');
    const projectLink = nav?.querySelector<HTMLAnchorElement>('a[href="/es/featured-projects"]');
    expect(toggle.getAttribute('aria-label')).toBe('Menú de navegación');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    projectLink?.focus();
    projectLink?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(restoreToggleFocus).toHaveBeenCalledOnce();
  });

  it('closes the mobile navigation when keyboard focus moves to the page', async () => {
    const fixture = TestBed.createComponent(NavbarTestHost);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const toggle = page.querySelector<HTMLButtonElement>('app-navbar button[aria-controls]')!;
    const menuLink = page.querySelector<HTMLAnchorElement>('app-navbar nav a')!;
    const contentLink = page.querySelector<HTMLAnchorElement>('a[href="#content"]')!;

    toggle.focus();
    toggle.click();
    await fixture.whenStable();
    menuLink.focus();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');

    contentLink.focus();
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(contentLink);
  });
});
