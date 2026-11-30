import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../language';
import { ColorTheme } from '../color-theme';
import {
  PORTFOLIO_LANGUAGE_LABELS,
  PORTFOLIO_NAVIGATION_TRANSLATIONS,
  PortfolioSection,
} from './navbar.translations';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  host: {
    class: 'navbar',
    role: 'banner',
    style: `
      position: relative;
      display: grid;
      grid-template-columns: minmax(var(--size-touch-target), 1fr) minmax(0, auto);
      align-items: center;
      column-gap: 1.5rem;
      margin-inline: max(var(--layout-gutter), (100% - var(--layout-width)) / 2);
      padding-block: 0.75rem;
      border-block-end: 1px solid var(--color-divider);
    `,
    '(keydown.escape)': 'closeFromKeyboard()',
  },
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly language = input.required<Language>();
  readonly activeSection = input.required<PortfolioSection>();
  readonly links = input.required<readonly { section: PortfolioSection; commands: string[] }[]>();
  readonly sectionNavigationInfo = input.required<symbol>();
  readonly languageChange = output<Language>();
  readonly currentSectionActivated = output<PortfolioSection>();
  readonly skipContent = output<void>();

  private readonly menuToggle = viewChild.required<ElementRef<HTMLButtonElement>>('menuToggle');
  protected readonly colorTheme = inject(ColorTheme);
  protected readonly isMenuOpen = signal(false);
  protected readonly content = computed(() => PORTFOLIO_NAVIGATION_TRANSLATIONS[this.language()]);
  protected readonly languageLabels = PORTFOLIO_LANGUAGE_LABELS;
  protected readonly languages = ['en', 'es'] as const;

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeFromKeyboard(): void {
    if (!this.isMenuOpen()) return;

    this.isMenuOpen.set(false);
    this.menuToggle().nativeElement.focus();
  }

  protected activateSection(event: MouseEvent, section: PortfolioSection): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;

    this.isMenuOpen.set(false);
    if (section === this.activeSection()) this.currentSectionActivated.emit(section);
  }
}
