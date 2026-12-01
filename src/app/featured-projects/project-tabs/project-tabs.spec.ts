import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ProjectTabs } from './project-tabs';

@Component({
  imports: [ProjectTabs],
  template: `
    <h2 id="test-heading">Projects</h2>
    <ng-template #panel let-index>Project {{ index + 1 }}</ng-template>
    <app-project-tabs
      labelledBy="test-heading"
      [tabs]="tabs"
      [panelTemplate]="panel"
      [(selectedIndex)]="selectedIndex"
    />
  `,
})
class TabsHost {
  readonly tabs = [
    { id: 'alpha', label: 'Alpha' },
    { id: 'beta', label: 'Beta' },
    { id: 'gamma', label: 'Gamma' },
  ];
  readonly selectedIndex = signal(0);
}

describe('ProjectTabs', () => {
  it('renders the supplied labels and panels and updates selection on click and keyboard navigation', () => {
    const fixture = TestBed.createComponent(TabsHost);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement;
    const tabs = Array.from(host.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(host.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
    expect(host.querySelector('[role="tablist"]')?.getAttribute('aria-labelledby')).toBe(
      'test-heading',
    );
    expect(tabs.map((tab) => tab.textContent.trim())).toEqual(['Alpha', 'Beta', 'Gamma']);
    const expectSelection = (index: number) => {
      expect(panels.filter((panel) => !panel.hidden)).toEqual([panels[index]]);
      expect(panels[index].textContent?.trim()).toBe(`Project ${index + 1}`);
      tabs.forEach((tab, position) => {
        expect(tab.getAttribute('aria-selected')).toBe(String(position === index));
        expect(tab.tabIndex).toBe(position === index ? 0 : -1);
        expect(tab.getAttribute('aria-controls')).toBe(panels[position].id);
        expect(panels[position].getAttribute('aria-labelledby')).toBe(tab.id);
      });
    };
    expectSelection(0);
    tabs[1].click();
    fixture.detectChanges();
    expectSelection(1);
    expect(fixture.componentInstance.selectedIndex()).toBe(1);

    tabs[1].focus();
    tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expectSelection(2);
    expect(document.activeElement).toBe(tabs[2]);
    tabs[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expectSelection(0);
    expect(document.activeElement).toBe(tabs[0]);

    fixture.componentInstance.selectedIndex.set(2);
    fixture.detectChanges();
    expectSelection(2);
  });
});
