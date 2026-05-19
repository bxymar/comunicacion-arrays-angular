import { Component } from '@angular/core';
import { ComponenteHijo } from '../componente-hijo/componente-hijo';

@Component({
  selector: 'app-componente-padre',
  imports: [ComponenteHijo],
  templateUrl: './componente-padre.html',
  styleUrl: './componente-padre.css',
})
export class ComponentePadre {
  // Array de numeros
  arrayNumeros:number[] = [5,9,2,10,12];

  // Array de tareas (Cadenas de texto: string)
  arrayTareas:string[] = ['Levantarme', 'Ir a clases', 'Ir a trabajar', 'Ejercicios', 'Hacer tareas', 'Dormir'];
}