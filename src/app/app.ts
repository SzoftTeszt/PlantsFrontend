import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlantList } from './plant-list/plant-list';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PlantList, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Plants');
}
