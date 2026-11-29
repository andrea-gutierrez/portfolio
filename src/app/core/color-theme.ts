import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';

type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'portfolio-color-theme';

@Injectable({ providedIn: 'root' })
export class ColorTheme {
  private readonly document = inject(DOCUMENT);
  private readonly browser = this.document.defaultView;
  private readonly systemPreference = this.browser?.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly systemIsDark = signal(this.systemPreference?.matches ?? true);
  private readonly preference = signal(this.readPreference());

  readonly isDark = computed(() => {
    const theme = this.preference();
    return theme === null ? this.systemIsDark() : theme === 'dark';
  });

  constructor() {
    const savedTheme = this.preference();
    if (savedTheme) this.document.documentElement.setAttribute('data-theme', savedTheme);

    const updateSystem = () => this.systemIsDark.set(this.systemPreference?.matches ?? true);
    this.systemPreference?.addEventListener('change', updateSystem);
    inject(DestroyRef).onDestroy(() => {
      this.systemPreference?.removeEventListener('change', updateSystem);
    });
  }

  toggle(): void {
    const theme = this.isDark() ? 'light' : 'dark';
    this.preference.set(theme);
    this.document.documentElement.setAttribute('data-theme', theme);

    try {
      this.browser?.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      // The current document keeps the choice if browser storage is blocked or full.
      if (
        !(error instanceof DOMException) ||
        (error.name !== 'SecurityError' && error.name !== 'QuotaExceededError')
      ) {
        throw error;
      }
    }
  }

  private readPreference(): Theme | null {
    try {
      const theme = this.browser?.localStorage.getItem(THEME_STORAGE_KEY);
      return theme === 'light' || theme === 'dark' ? theme : null;
    } catch (error) {
      if (!(error instanceof DOMException) || error.name !== 'SecurityError') throw error;
      return null;
    }
  }
}
