import { Component, Input } from '@angular/core';

@Component({
  selector: 'custom-button',
  templateUrl: './custom-button.html',
  styleUrls: ['./custom-button.scss']
})
export class CustomButtonComponent {
  @Input() label: string = 'Botón';
  @Input() disabled: boolean = false;
}
