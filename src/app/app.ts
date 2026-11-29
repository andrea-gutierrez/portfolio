import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ColorTheme } from './core/color-theme';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  template: '<router-outlet />',
})
export class App {
  constructor() {
    inject(ColorTheme);
  }
}
