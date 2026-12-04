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
  Injector,
  viewChildren,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { Navbar } from '../core/navbar/navbar';
import { PORTFOLIO_SECTIONS, PortfolioSection } from '../core/navbar/navbar.translations';
import { Education } from '../education/education';
import { FeaturedProjects } from '../featured-projects/featured-projects';
import { Hero } from '../hero/hero';
import { Language } from '../language';
import { ProfessionalExperience } from '../professional-experience/professional-experience';
import { ProfessionalRecommendations } from '../professional-recommendations/professional-recommendations';
import { TechnicalExpertise } from '../technical-expertise/technical-expertise';

const PRESERVE_SCROLL = Symbol('preserve portfolio scroll');
const FOCUS_SECTION = Symbol('focus portfolio section');

@Component({
  selector: 'app-portfolio-layout',
  host: { style: 'display: block' },
  imports: [
    Hero,
    ProfessionalExperience,
    FeaturedProjects,
    Navbar,
    TechnicalExpertise,
    Education,
    ProfessionalRecommendations,
  ],
  templateUrl: './portfolio-layout.html',
})
export class PortfolioLayout {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly errorHandler = inject(ErrorHandler);
  private readonly injector = inject(Injector);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly sections = viewChildren<unknown, ElementRef<HTMLElement>>('portfolioSection', {
    read: ElementRef,
  });
  private readonly navigation = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => ({
        section: this.routeSection(),
        fragment: this.route.snapshot.fragment,
        info: this.router.lastSuccessfulNavigation()?.extras.info,
      })),
    ),
  );
  protected readonly caseStudyNavigation = computed(() => {
    const navigation = this.navigation();
    return navigation?.section === 'featured-projects' && navigation.fragment
      ? navigation
      : undefined;
  });
  private lastScrollPosition = 0;

  private readonly segments = toSignal(this.route.url, { requireSync: true });
  protected readonly language = computed(() => (this.segments()[0]?.path === 'es' ? 'es' : 'en'));
  private readonly routeSection = computed(() => {
    const path = this.segments()[this.language() === 'es' ? 1 : 0]?.path;
    return PORTFOLIO_SECTIONS.find((section) => section === path) ?? null;
  });
  protected readonly activeSection = computed(() => this.routeSection() ?? 'hero');
  protected readonly sectionLinks = computed(() =>
    PORTFOLIO_SECTIONS.map((section) => ({
      section,
      commands: this.sectionLink(section === 'hero' ? null : section),
    })),
  );
  protected readonly focusSectionInfo = FOCUS_SECTION;
  protected readonly projectsLink = computed(() => this.sectionLink('featured-projects'));
  protected readonly focusHeroHeading: boolean;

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
        if (!navigation || navigation.info === PRESERVE_SCROLL) return;

        this.showSection(
          navigation.section ?? 'hero',
          navigation.info === FOCUS_SECTION,
          navigation.fragment,
        );
      },
    });

    afterNextRender({ read: () => this.observeScroll() });
  }

  protected setLanguage(language: Language): Promise<boolean> {
    return this.navigate(language, this.routeSection());
  }

  private sectionLink(section: PortfolioSection | null, language = this.language()): string[] {
    const prefix = language === 'es' ? '/es' : '/';
    return section ? [prefix, section] : [prefix];
  }

  protected revisitSection(section: PortfolioSection): void {
    afterNextRender(
      { mixedReadWrite: () => this.showSection(section, true) },
      { injector: this.injector },
    );
  }

  protected skipToContent(): void {
    this.focusSection(this.activeSection(), false);
  }

  private showSection(
    section: PortfolioSection,
    moveFocus: boolean,
    fragment: string | null = null,
  ): void {
    const viewport = this.document.defaultView;
    const target = fragment ? this.document.getElementById(fragment) : null;
    if (target?.matches('h3') && this.document.getElementById(section)?.contains(target)) {
      target.setAttribute('tabindex', '-1');
      this.viewportScroller.scrollToAnchor(target.id);
      if (moveFocus) target.focus({ preventScroll: true });
    } else {
      if (section !== 'hero') {
        this.viewportScroller.scrollToAnchor(section);
      } else if (viewport?.scrollY) {
        this.viewportScroller.scrollToPosition([0, 0]);
      }
      if (moveFocus) this.focusSection(section, true);
    }
    this.lastScrollPosition = viewport?.scrollY ?? 0;
  }

  private focusSection(section: PortfolioSection, preventScroll: boolean): void {
    const heading = this.document
      .getElementById(section)
      ?.querySelector<HTMLHeadingElement>('h1, h2');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll });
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
        if (section === this.activeSection()) return;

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
    if (maxScroll > 0 && viewport.scrollY >= maxScroll - 1) {
      return PORTFOLIO_SECTIONS.at(-1) ?? 'hero';
    }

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
    return this.router.navigate(this.sectionLink(section, language), {
      queryParamsHandling: 'preserve',
      preserveFragment: true,
      replaceUrl,
      info: PRESERVE_SCROLL,
    });
  }
}
