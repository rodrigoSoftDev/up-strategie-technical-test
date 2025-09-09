import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { CocktailService, Cocktail } from '../../cocktail.service';

export interface IngredientsModalData {
  cocktail: Cocktail;
}

@Component({
  selector: 'app-ingredients-modal',
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './ingredients-modal.component.html',
  styleUrl: './ingredients-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IngredientsModalComponent {
  private cocktailService = inject(CocktailService);
  private dialogRef = inject(MatDialogRef<IngredientsModalComponent>);
  public data = inject<IngredientsModalData>(MAT_DIALOG_DATA);

  closeModal() {
    this.dialogRef.close();
  }

  getIngredientsList(cocktail: Cocktail): { ingredient: string; measure: string }[] {
    return this.cocktailService.getCocktailIngredients(cocktail);
  }

  formatDate(dateString?: string): string {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('es-ES');
    } catch {
      return 'N/A';
    }
  }
}
