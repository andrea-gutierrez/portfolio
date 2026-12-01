import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, input, model, TemplateRef, viewChildren } from '@angular/core';

interface ProjectTab {
  readonly id: string;
  readonly label: string;
}

@Component({
  selector: 'app-project-tabs',
  standalone: true,
  imports: [NgTemplateOutlet],
  host: { style: 'display: block' },
  templateUrl: './project-tabs.html',
  styleUrl: './project-tabs.css',
})
export class ProjectTabs {
  readonly tabs = input.required<readonly ProjectTab[]>();
  readonly labelledBy = input.required<string>();
  readonly panelTemplate = input.required<TemplateRef<{ $implicit: number }>>();
  readonly selectedIndex = model.required<number>();
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  protected moveTabFocus(event: KeyboardEvent, index: number): void {
    const count = this.tabs().length;
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowLeft':
        nextIndex = (index + count - 1) % count;
        break;
      case 'ArrowRight':
        nextIndex = (index + 1) % count;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.selectedIndex.set(nextIndex);
    this.tabButtons()[nextIndex]?.nativeElement.focus();
  }
}
