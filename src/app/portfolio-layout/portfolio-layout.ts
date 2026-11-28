import { DOCUMENT, ViewportScroller } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  ErrorHandler,
  inject,
  viewChildren,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { FeaturedProjects } from '../featured-projects/featured-projects';
import { Hero } from '../hero/hero';
import { Language } from '../language';
import { ProfessionalExperience } from '../professional-experience/professional-experience';
import { ProfessionalHighlights } from '../professional-highlights/professional-highlights';
import { TechnicalExpertise } from '../technical-expertise/technical-expertise';

type PortfolioSection =
  | 'hero'
  | 'professional-highlights'
  | 'professional-experience'
  | 'featured-projects'
  | 'technical-expertise';

export interface PortfolioRouteData {
  language: Language;
  section: PortfolioSection | null;
}

const PRESERVE_SCROLL = Symbol('preserve portfolio scroll');

@Component({
  selector: 'app-portfolio-layout',
  host: { style: 'display: block' },
  imports: [
    Hero,
    ProfessionalHighlights,
    ProfessionalExperience,
    FeaturedProjects,
    TechnicalExpertise,
  ],
  templateUrl: './portfolio-layout.html',
})
export class PortfolioLayout {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly errorHandler = inject(ErrorHandler);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly sections = viewChildren<unknown, ElementRef<HTMLElement>>('portfolioSection', {
    read: ElementRef,
  });
  private readonly navigation = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => ({
        data: this.routeData,
        preserveScroll: this.router.lastSuccessfulNavigation()?.extras.info === PRESERVE_SCROLL,
      })),
    ),
  );
  private lastScrollPosition = 0;

  protected readonly language = computed(
    () => this.navigation()?.data.language ?? this.routeData.language,
  );
  protected readonly focusHeroHeading: boolean;

  private get routeData(): PortfolioRouteData {
    return this.route.snapshot.data as PortfolioRouteData;
  }

  constructor() {
    const info = this.router.currentNavigation()?.extras.info;
    this.focusHeroHeading =
      typeof info === 'object' &&
      info !== null &&
      'focusHeading' in info &&
      info.focusHeading === true;

    afterRenderEffect({
      mixedReadWrite: () => {
        const navigation = this.navigation();
        if (!navigation || navigation.preserveScroll) return;

        const viewport = this.document.defaultView;
        if (navigation.data.section) {
          this.viewportScroller.scrollToAnchor(navigation.data.section);
        } else if (viewport?.scrollY) {
          this.viewportScroller.scrollToPosition([0, 0]);
        }
        this.lastScrollPosition = viewport?.scrollY ?? 0;
      },
    });

    afterNextRender({ read: () => this.observeScroll() });
  }

  protected setLanguage(language: Language): Promise<boolean> {
    return this.navigate(language, this.routeData.section);
  }

  private observeScroll(): void {
    const viewport = this.document.defaultView;
    if (!viewport) return;

    let frame: number | undefined;
    const onScroll = () => {
      if (frame !== undefined) return;

      frame = viewport.requestAnimationFrame(() => {
        frame = undefined;
        if (viewport.scrollY === this.lastScrollPosition) return;

        this.lastScrollPosition = viewport.scrollY;
        const section = this.visibleSection(viewport);
        if (section === (this.routeData.section ?? 'hero')) return;

        this.navigate(this.language(), section === 'hero' ? null : section, true).catch(
          (error: unknown) => this.errorHandler.handleError(error),
        );
      });
    };

    viewport.addEventListener('scroll', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => {
      viewport.removeEventListener('scroll', onScroll);
      if (frame !== undefined) viewport.cancelAnimationFrame(frame);
    });
  }

  private visibleSection(viewport: Window): PortfolioSection {
    const maxScroll = this.document.documentElement.scrollHeight - viewport.innerHeight;
    if (maxScroll > 0 && viewport.scrollY >= maxScroll - 1) return 'technical-expertise';

    const activationLine = viewport.innerHeight / 3;
    let active: PortfolioSection = 'hero';
    for (const { nativeElement } of this.sections()) {
      if (nativeElement.getBoundingClientRect().top > activationLine) break;
      active = nativeElement.id as PortfolioSection;
    }
    return active;
  }

  private navigate(
    language: Language,
    section: PortfolioSection | null,
    replaceUrl = false,
  ): Promise<boolean> {
    const prefix = language === 'es' ? '/es' : '/';

    return this.router.navigate(section ? [prefix, section] : [prefix], {
      queryParamsHandling: 'preserve',
      preserveFragment: true,
      replaceUrl,
      info: PRESERVE_SCROLL,
    });
  }
}
