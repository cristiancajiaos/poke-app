import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GeneralLayout } from './layouts/general-layout/general-layout';

@Component({
  selector: 'app-root',
  imports: [GeneralLayout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('poke-app');
}
