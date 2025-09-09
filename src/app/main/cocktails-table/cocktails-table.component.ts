import { ChangeDetectionStrategy, Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CategoryModalComponent } from './category-modal/category-modal.component';
import { IngredientsModalComponent } from './ingredients-modal/ingredients-modal.component';
import { FiltersComponent } from './filters/filters.component';
import { CocktailService, Cocktail } from '../cocktail.service';
import { CocktailStatsPipe } from '../../core/pipes/cocktail-stats.pipe';
import { IngredientCountPipe } from '../../core/pipes/ingredient-count.pipe';
import { FormatDatePipe } from '../../core/pipes/format-date.pipe';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-cocktails-table',
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    FiltersComponent,
    CocktailStatsPipe,
    IngredientCountPipe,
    FormatDatePipe,

  ],
  templateUrl: './cocktails-table.component.html',
  styleUrl: './cocktails-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CocktailsTableComponent {
  private cocktailService = inject(CocktailService);
  private dialog = inject(MatDialog);
  public router = inject(Router);

  cocktails = signal<Cocktail[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  filterType = signal<'letter' | 'name'>('letter');
  cocktailQuery = signal<string>('A');
  cockstailQuery$ = toObservable(this.cocktailQuery);

  readonly displayedColumns: string[] = ['id', 'image', 'name', 'category', 'alcoholic', 'ingredients', 'dateModified'];

  ngOnInit() {
    this.cockstailQuery$.pipe(
      switchMap(() => {
        this.loading.set(true);
        const query = this.cocktailQuery();
        const cocktailRequest$ = this.filterType() === 'letter' 
          ? this.cocktailService.getCocktailsByFirstLetter(query) 
          : this.cocktailService.getCocktailByName(query);
        
        return cocktailRequest$;
      })
    ).subscribe({
      next: (cocktails) => {
        this.cocktails.set(cocktails);
        this.loading.set(false);
      }
    });
  }

  openCategoryModal(category: string) {
    this.dialog.open(CategoryModalComponent, {
      data: { category },
      width: '90vw',
      maxWidth: '1200px',
      maxHeight: '90vh',
      panelClass: 'category-modal-panel'
    });
  }

  openIngredientsModal(cocktail: Cocktail) {
    this.dialog.open(IngredientsModalComponent, {
      data: { cocktail },
      width: '90vw',
      maxWidth: '800px',
      maxHeight: '90vh',
      panelClass: 'ingredients-modal-panel'
    });
  }
}
