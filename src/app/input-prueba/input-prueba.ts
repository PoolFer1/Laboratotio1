import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'input-prueba',
  templateUrl: './input-prueba.html',
  styleUrls: ['./input-prueba.scss']
})
export class InputPruebaComponent {
  value: string = '';
  @Output() valueChange = new EventEmitter<string>();

  onInput(event: any) {
    this.value = event.target.value;
    this.valueChange.emit(this.value);
  }
}
