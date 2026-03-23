import { Component, signal } from '@angular/core';  // ← signal aquí
import { RouterOutlet } from '@angular/router';
import { MenuLateralComponent } from './menu-lateral/menu-lateral';
import { Estadisticas } from "./estadisticas/estadisticas";
import { Transacion } from "./transacion/transacion";
import { Resumen } from "./resumen/resumen";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuLateralComponent, Estadisticas, Transacion, Resumen],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('clase_lunes');
}