import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'custom-input',
  templateUrl: './custom-input.html',
  styleUrls: ['./custom-input.scss']
})
export class CustomInputComponent {
  inputValue: string = '';
  @Output() valueChange = new EventEmitter<string>();

  onInputChange(event: any) {
    this.inputValue = event.target.value;
    this.valueChange.emit(this.inputValue);
  }
}
