import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../language';
import type { PortfolioSection } from '../../portfolio-layout/portfolio-navigation';
import { ColorTheme } from '../color-theme';
import {
  PORTFOLIO_LANGUAGE_LABELS,
  PORTFOLIO_NAVIGATION_TRANSLATIONS,
} from './navbar.translations';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'navbar',
    role: 'banner',
    '(keydown.escape)': 'closeFromKeyboard()',
    '(focusout)': 'closeWhenFocusLeaves($event)',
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

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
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
    this.menuToggle().nativeElement.focus({ preventScroll: true });
  }

  protected closeWhenFocusLeaves(event: FocusEvent): void {
    if (
      !(event.relatedTarget instanceof Node) ||
      !this.host.nativeElement.contains(event.relatedTarget)
    ) {
      this.isMenuOpen.set(false);
    }
  }

  protected activateSection(event: MouseEvent, section: PortfolioSection): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;

    this.isMenuOpen.set(false);
    if (section === this.activeSection()) this.currentSectionActivated.emit(section);
  }
}
