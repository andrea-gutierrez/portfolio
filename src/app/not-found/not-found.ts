import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NOT_FOUND_TRANSLATIONS } from './not-found.translations';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  host: { style: 'display: block' },
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly segments = toSignal(inject(ActivatedRoute).url, { requireSync: true });
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');
  private readonly language = computed(() => (this.segments()[0]?.path === 'es' ? 'es' : 'en'));

  protected readonly content = computed(() => NOT_FOUND_TRANSLATIONS[this.language()]);

  constructor() {
    effect(() => {
      const content = this.content();
      this.document.documentElement.lang = this.language();
      this.title.setTitle(content.heading);
      this.meta.updateTag({ name: 'description', content: content.description });
    });

    afterNextRender(() => this.heading().nativeElement.focus());
  }
}
