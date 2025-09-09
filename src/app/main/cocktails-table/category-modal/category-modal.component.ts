import { ChangeDetectionStrategy, Component, inject, signal, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { Router } from '@angular/router';
import { CocktailService, Cocktail } from '../../cocktail.service';

export interface CategoryModalData {
  category: string;
}

@Component({
  selector: 'app-category-modal',
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatChipsModule
  ],
  templateUrl: './category-modal.component.html',
  styleUrl: './category-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryModalComponent implements OnInit {
  private cocktailService = inject(CocktailService);
  public dialogRef = inject(MatDialogRef<CategoryModalComponent>);
  private router = inject(Router);
  public data = inject<CategoryModalData>(MAT_DIALOG_DATA);

  cocktails = signal<Cocktail[]>([]);
  loading = signal<boolean>(false);
  currentSlideIndex = signal<number>(0);

  currentSlide = computed(() => {
    const cocktails = this.cocktails();
    const index = this.currentSlideIndex();
    return cocktails[index] || null;
  });

  canGoPrevious = computed(() => this.currentSlideIndex() > 0);
  canGoNext = computed(() => this.currentSlideIndex() < this.cocktails().length - 1);

  ngOnInit() {
    this.getCocktailsByCategory();
  }

  getCocktailsByCategory() {
    this.loading.set(true);

    this.cocktailService.getCocktailsByCategory(this.data.category)
      .subscribe({
        next: (response: Cocktail[]) => {
        this.loading.set(false);
        this.cocktails.set(response);
      }
    });
  }

  navigateToCocktailDetail(cocktailId: string) {
    this.dialogRef.close();
    this.router.navigate(['/cocktail', cocktailId]);
  }

  getIngredientCount(cocktail: Cocktail): number {
    let count = 0;
    for (let i = 1; i <= 15; i++) {
      const ingredient = cocktail[`strIngredient${i}` as keyof Cocktail] as string;
      if (ingredient && ingredient.trim()) {
        count++;
      }
    }
    return count;
  }

  goToPrevious() {
    if (this.canGoPrevious()) {
      this.currentSlideIndex.set(this.currentSlideIndex() - 1);
    }
  }

  goToNext() {
    if (this.canGoNext()) {
      this.currentSlideIndex.set(this.currentSlideIndex() + 1);
    }
  }

  goToSlide(index: number) {
    if (index >= 0 && index < this.cocktails().length) {
      this.currentSlideIndex.set(index);
    }
  }
}
