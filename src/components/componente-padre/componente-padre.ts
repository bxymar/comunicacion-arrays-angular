import { Component } from '@angular/core';
import { ComponenteHijo } from '../componente-hijo/componente-hijo';

@Component({
  selector: 'app-componente-padre',
  imports: [ComponenteHijo],
  templateUrl: './componente-padre.html',
  styleUrl: './componente-padre.css',
})
export class ComponentePadre {
  arrayNumeros:number[] = [5,9,2,10,12];
}