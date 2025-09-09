import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Cocktail, CocktailService } from '../cocktail.service';

@Component({
  selector: 'app-random-cocktail-button',
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './random-cocktail-button.component.html',
  styleUrl: './random-cocktail-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RandomCocktailButtonComponent {
  private cocktailService = inject(CocktailService);
  private router = inject(Router);

  loading = signal<boolean>(false);

  getRandomCocktail() {
    if (this.loading()) return;

    this.loading.set(true);
    
    this.cocktailService.getRandomCocktail().subscribe({
      next: (response: Cocktail[]) => {
        this.router.navigate(['/cocktail', response[0].idDrink]);
        this.loading.set(false);
      },
    });
  }
}
