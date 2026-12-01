import { TestBed } from '@angular/core/testing';
import { ImageSlider } from './image-slider';

const SLIDES = [
  {
    src: '/images/app.webp',
    width: 540,
    height: 1170,
    alt: 'An app with a chart',
    title: 'Application',
    caption: 'The chart shows the latest readings.',
  },
  {
    src: '/images/prototype.webp',
    width: 1080,
    height: 952,
    alt: 'An assembled prototype',
    title: 'Prototype',
    caption: 'The assembled device contains the sensors.',
  },
];

describe('ImageSlider', () => {
  function render(slides = SLIDES) {
    const fixture = TestBed.createComponent(ImageSlider);
    fixture.componentRef.setInput('slides', slides);
    fixture.componentRef.setInput('language', 'en');
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    return { fixture, host };
  }

  it('shows one image with its description and cycles in both directions', () => {
    const { fixture, host } = render();
    const [previous, next] = host.querySelectorAll('button');
    expect(previous.getAttribute('aria-label')).toBe('Previous image');
    expect(next.getAttribute('aria-label')).toBe('Next image');
    for (const button of [previous, next]) {
      expect(button.textContent.trim()).toBe('');
      expect(button.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    }
    expect(host.querySelector('.image-slider__controls')?.nextElementSibling?.tagName).toBe(
      'FIGURE',
    );
    const expectSlide = (index: number) => {
      const slide = SLIDES[index];
      const images = host.querySelectorAll('img');
      expect(images).toHaveLength(1);
      expect(images[0].getAttribute('src')).toBe(slide.src);
      expect(images[0].alt).toBe(slide.alt);
      const caption = host.querySelector('figcaption');
      expect(caption?.textContent).toContain(slide.title);
      expect(caption?.textContent).toContain(slide.caption);
      expect(host.querySelector('.image-slider__position')?.textContent?.trim()).toBe(
        `${index + 1} / ${SLIDES.length}`,
      );
    };
    expectSlide(0);
    next.click();
    fixture.detectChanges();
    expectSlide(1);
    previous.click();
    fixture.detectChanges();
    expectSlide(0);
    previous.click();
    fixture.detectChanges();
    expectSlide(1);

    fixture.componentRef.setInput('language', 'es');
    fixture.detectChanges();
    expect(previous.getAttribute('aria-label')).toBe('Imagen anterior');
    expect(next.getAttribute('aria-label')).toBe('Imagen siguiente');
    expectSlide(1);
  });

  it('renders a single image without navigation and renders nothing with no images', () => {
    const { fixture, host } = render([SLIDES[0]]);
    expect(host.querySelector('img')?.alt).toBe(SLIDES[0].alt);
    expect(host.querySelector('button')).toBeNull();
    fixture.componentRef.setInput('slides', []);
    fixture.detectChanges();
    expect(host.querySelector('figure')).toBeNull();
  });
});
