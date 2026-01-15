import { Component } from '@angular/core';
import { TodayComponent } from './pages/today/today';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodayComponent],
  template: `<app-today />`
})
export class AppComponent {}
