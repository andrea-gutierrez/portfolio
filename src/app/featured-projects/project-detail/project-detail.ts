import { DOCUMENT, ViewportScroller } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Meta, MetaDefinition, Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Footer } from '../../core/footer/footer';
import { PORTFOLIO_LANGUAGE_LABELS } from '../../core/navbar/navbar.translations';
import { Language } from '../../language';
import { FOCUS_PROJECTS_SECTION, projectLink } from '../featured-projects.routes';
import {
  FEATURED_PROJECTS,
  FEATURED_PROJECTS_TRANSLATIONS,
} from '../featured-projects.translations';
import { ImageSlider } from '../image-slider/image-slider';

const PORTFOLIO_ORIGIN = 'https://www.maribel-gutierrez.dev';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, ImageSlider, Footer],
  host: { style: 'display: block; padding-inline: var(--layout-gutter)' },
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly scroller = inject(ViewportScroller);
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { requireSync: true });
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');

  protected readonly language = computed(() =>
    this.route.snapshot.data['language'] === 'es' ? 'es' : 'en',
  );
  protected readonly alternateLanguage = computed(() => (this.language() === 'es' ? 'en' : 'es'));
  protected readonly alternateLanguageLabel = computed(
    () => PORTFOLIO_LANGUAGE_LABELS[this.alternateLanguage()].name,
  );
  protected readonly labels = computed(() => FEATURED_PROJECTS_TRANSLATIONS[this.language()]);
  protected readonly returnInfo = FOCUS_PROJECTS_SECTION;
  protected readonly project = computed(() => {
    const project = FEATURED_PROJECTS.find(({ id }) => id === this.params().get('id'));
    if (!project) throw new Error('Unmatched project route');
    return project;
  });
  protected readonly alternateLink = computed(() =>
    projectLink(this.alternateLanguage(), this.project().id),
  );
  protected readonly cover = computed(() => `/featured-projects/${this.project().id}-cover`);
  protected readonly slides = computed(() =>
    this.project().images?.map(({ translations, ...image }) => ({
      ...image,
      ...translations[this.language()],
    })),
  );

  constructor() {
    afterRenderEffect({
      mixedReadWrite: () => {
        this.project();
        this.scroller.scrollToPosition([0, 0]);
        this.heading().nativeElement.focus({ preventScroll: true });
      },
    });

    effect((onCleanup) => {
      const project = this.project();
      const language = this.language();
      const { title, contribution } = project.translations[language];
      const canonical = (locale: Language) =>
        `${PORTFOLIO_ORIGIN}${projectLink(locale, project.id)}`;

      this.document.documentElement.lang = language;
      this.title.setTitle(title);
      const restore = [
        this.updateHeadLink('link[rel="canonical"]', 'canonical', canonical(language)),
        this.updateHeadLink(
          'link[rel="alternate"][hreflang="en"]',
          'alternate',
          canonical('en'),
          'en',
        ),
        this.updateHeadLink(
          'link[rel="alternate"][hreflang="es"]',
          'alternate',
          canonical('es'),
          'es',
        ),
        this.updateMeta({ name: 'description', content: contribution }, 'name="description"'),
        this.updateMeta({ property: 'og:title', content: title }, 'property="og:title"'),
        this.updateMeta(
          { property: 'og:description', content: contribution },
          'property="og:description"',
        ),
        this.updateMeta({ property: 'og:type', content: 'article' }, 'property="og:type"'),
        this.updateMeta({ property: 'og:url', content: canonical(language) }, 'property="og:url"'),
        this.updateMeta(
          { property: 'og:image', content: `${PORTFOLIO_ORIGIN}${this.cover()}.webp` },
          'property="og:image"',
        ),
      ];
      onCleanup(() => restore.forEach((reset) => reset()));
    });
  }

  private updateHeadLink(
    selector: string,
    rel: string,
    href: string,
    language?: string,
  ): () => void {
    const existing = this.document.head.querySelector<HTMLLinkElement>(selector);
    const link = existing ?? this.document.createElement('link');
    const previous = link.href;
    link.rel = rel;
    link.href = href;
    if (language) link.hreflang = language;
    if (!existing) this.document.head.append(link);
    return () => {
      if (existing) existing.href = previous;
      else link.remove();
    };
  }

  private updateMeta(definition: MetaDefinition, selector: string): () => void {
    const previous = this.meta.getTag(selector)?.content;
    this.meta.updateTag(definition, selector);
    return () => {
      if (previous === undefined) this.meta.removeTag(selector);
      else this.meta.updateTag({ content: previous }, selector);
    };
  }
}
