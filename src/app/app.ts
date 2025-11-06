import { Component, signal } from '@angular/core';
import { ProgressBar } from "./progress-bar/progress-bar";
import { Countdown } from "./countdown/countdown";
import { CustomButtonComponent } from './custom-button/custom-button';
import { FormsModule } from '@angular/forms';
import { CustomInputComponent } from "./custom-input/custom-input";
import { BotonPruebaComponent } from './boton-prueba/boton-prueba';
import { InputPruebaComponent } from './input-prueba/input-prueba';

@Component({
  selector: 'app-root',
  imports: [ProgressBar, Countdown, FormsModule, CustomButtonComponent, CustomInputComponent, BotonPruebaComponent, InputPruebaComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  counterProgress: number = 0; 
  totalCountdown: number = 10;

  // Para la interacción entre input-prueba y boton-prueba
  pruebaTexto: string = '';

  updateProgress($event: number){
    this.counterProgress = (this.totalCountdown - $event)/ this.totalCountdown*100;
  }
  countdownFinished(){
    console.log("El conteo ha finalizado.");
  }
}