import { Component, signal } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { CommonModule } from '@angular/common';
import { RandomCocktailButtonComponent } from './main/random-cocktail-button/random-cocktail-button.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RandomCocktailButtonComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('up-strategie-technical-test');
}
