import { ChangeDetectionStrategy, Component, inject, signal, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Cocktail, CocktailService } from '../cocktail.service';
import { Observable, map, switchMap, filter, startWith } from 'rxjs';
import { FormatDatePipe } from '../../core/pipes/format-date.pipe';

@Component({
  selector: 'app-cocktail-detail',
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDividerModule,
    MatSelectModule,
    MatFormFieldModule,
    FormatDatePipe
  ],
  templateUrl: './cocktail-detail.component.html',
  styleUrl: './cocktail-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CocktailDetailComponent implements OnInit {
  private cocktailService = inject(CocktailService);
  private route = inject(ActivatedRoute);
  public router = inject(Router);

  cocktail = signal<Cocktail | null>(null);
  loading = signal<boolean>(false);
  selectedLanguage = signal<string>('es');
  ingredients = signal<{ ingredient: string; measure: string }[]>([]);

  cocktailId$: Observable<string | null> = this.route.paramMap.pipe(
    map(params => params.get('id')),
    startWith(this.route.snapshot.paramMap.get('id'))
  );

  readonly availableLanguages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'de', name: 'Deutsch' },
    { code: 'fr', name: 'Français' },
    { code: 'it', name: 'Italiano' },
    { code: 'zh-hans', name: '中文 (简体)' },
    { code: 'zh-hant', name: '中文 (繁體)' }
  ];

  currentInstructions = computed(() => {
    if (!this.cocktail()) return '';

    switch (this.selectedLanguage()) {
      case 'es':
        return this.cocktail()?.strInstructionsES || this.cocktail()?.strInstructions;
      case 'de':
        return this.cocktail()?.strInstructionsDE || this.cocktail()?.strInstructions;
      case 'fr':
        return this.cocktail()?.strInstructionsFR || this.cocktail()?.strInstructions;
      case 'it':
        return this.cocktail()?.strInstructionsIT || this.cocktail()?.strInstructions;
      case 'zh-hans':
        return this.cocktail()?.strInstructionsZH_HANS || this.cocktail()?.strInstructions;
      case 'zh-hant':
        return this.cocktail()?.strInstructionsZH_HANT || this.cocktail()?.strInstructions;
      default:
        return this.cocktail()?.strInstructions;
    }
  });

  ngOnInit() {
    this.cocktailId$.pipe(
      filter(id => id !== null),
      switchMap(id => {
        if (!id) return [];
        this.loading.set(true);
        return this.cocktailService.getCocktailById(id);
      }),
    ).subscribe({
      next: (response: Cocktail[]) => {
        const cocktail = response[0];
        this.loading.set(false);
        this.cocktail.set(cocktail);
        this.ingredients.set(this.cocktailService.getCocktailIngredients(cocktail));
      },
    });
  }
}
