import { Component, input } from '@angular/core';

@Component({
  selector: 'app-componente-hijo',
  imports: [],
  templateUrl: './componente-hijo.html',
  styleUrl: './componente-hijo.css',
})
export class ComponenteHijo {

  arraysNumerosRecibido = input<number[]>();
  // Recibir el array de tareas
  
}