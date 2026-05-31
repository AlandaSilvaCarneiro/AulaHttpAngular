import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FoodList } from "./component/food-list/food-list";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FoodList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('AulaHttpsService');
}
