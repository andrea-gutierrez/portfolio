import { Component, computed, input } from '@angular/core';
import { Language } from '../../language';
import { FOOTER_TRANSLATIONS } from './footer.translations';

@Component({
  selector: 'footer[app-footer]',
  standalone: true,
  host: {
    style: `
      inline-size: min(100% - 2 * var(--footer-gutter, var(--layout-gutter)), var(--layout-width));
      margin-inline: auto;
      padding-block: 1rem;
      border-block-start: 1px solid var(--color-divider);
      color: var(--color-text-muted);
      font-size: 0.875rem;
      line-height: var(--font-body-leading);
    `,
  },
  template: '{{ copyright() }}',
})
export class Footer {
  readonly language = input.required<Language>();
  private readonly year = new Date().getFullYear();
  protected readonly copyright = computed(() => FOOTER_TRANSLATIONS[this.language()](this.year));
}
