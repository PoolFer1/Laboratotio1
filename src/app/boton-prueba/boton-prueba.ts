import { Component, Input } from '@angular/core';

@Component({
  selector: 'boton-prueba',
  templateUrl: './boton-prueba.html',
  styleUrls: ['./boton-prueba.scss']
})
export class BotonPruebaComponent {
  @Input() label: string = 'Botón de prueba';
}
