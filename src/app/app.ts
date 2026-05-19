import { Component, signal } from '@angular/core';
import { ComponentePadre } from '../components/componente-padre/componente-padre';

@Component({
  selector: 'app-root',
  imports: [ComponentePadre],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('comunicacion-arrays-angular');
}
