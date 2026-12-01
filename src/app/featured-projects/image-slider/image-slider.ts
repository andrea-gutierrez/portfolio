import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Language } from '../../language';
import { IMAGE_SLIDER_TRANSLATIONS } from './image-slider.translations';

export interface ImageSlide {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly title: string;
  readonly caption: string;
}

@Component({
  selector: 'app-image-slider',
  standalone: true,
  imports: [NgOptimizedImage],
  host: {
    class: 'image-slider',
    style: 'display: block; max-inline-size: 38rem; margin-inline: auto',
    role: 'group',
    '[attr.aria-label]': 'labels().label',
  },
  templateUrl: './image-slider.html',
  styleUrl: './image-slider.css',
})
export class ImageSlider {
  readonly language = input.required<Language>();
  readonly slides = input.required<readonly ImageSlide[]>();
  protected readonly labels = computed(() => IMAGE_SLIDER_TRANSLATIONS[this.language()]);
  protected readonly slideCount = computed(() => this.slides().length);
  protected readonly activeIndex = linkedSignal({
    source: this.slideCount,
    computation: (count, previous): number =>
      Math.max(0, Math.min(previous?.value ?? 0, count - 1)),
  });
  protected readonly activeSlide = computed(() => this.slides()[this.activeIndex()]);

  protected changeSlide(offset: -1 | 1): void {
    const count = this.slideCount();
    this.activeIndex.update((index) => (index + offset + count) % count);
  }
}
