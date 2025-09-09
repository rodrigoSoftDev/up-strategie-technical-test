import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

// Interfaces para los tipos de datos
export interface Cocktail {
  idDrink: string;
  strDrink: string;
  strDrinkAlternate?: string;
  strCategory: string;
  strAlcoholic: string;
  strGlass: string;
  strInstructions: string;
  strInstructionsES?: string;
  strInstructionsDE?: string;
  strInstructionsFR?: string;
  strInstructionsIT?: string;
  strInstructionsZH_HANS?: string;
  strInstructionsZH_HANT?: string;
  strDrinkThumb: string;
  dateModified?: string;
}

export interface Ingredient {
  idIngredient: string;
  strIngredient: string;
  strAlcohol?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CocktailService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'https://www.thecocktaildb.com/api/json/v1/1';

  // Search by name
  getCocktailByName(name: string): Observable<Cocktail[]> {
    return this.http.get<{ drinks: Cocktail[] }>(`${this.baseUrl}/search.php?s=${encodeURIComponent(name || 'A')}`).pipe(map(response => response.drinks || []));
  }

  // Search by first letter
  getCocktailsByFirstLetter(letter: string): Observable<Cocktail[]> {
    return this.http.get<{ drinks: Cocktail[] }>(`${this.baseUrl}/search.php?f=${letter}`).pipe(map(response => response.drinks || []));
  }

  // Search by category
  getCocktailsByCategory(category: string): Observable<Cocktail[]> {
    return this.http.get<{ drinks: Cocktail[] }>(`${this.baseUrl}/filter.php?c=${encodeURIComponent(category)}`).pipe(map(response => response.drinks || []));
  }

  // Get random cocktail
  getRandomCocktail(): Observable<Cocktail[]> {
    return this.http.get<{ drinks: Cocktail[] }>(`${this.baseUrl}/random.php`).pipe(map(response => response.drinks || []));
  }

  // Get cocktail by ID
  getCocktailById(id: string): Observable<Cocktail[]> {
    return this.http.get<{ drinks: Cocktail[] }>(`${this.baseUrl}/lookup.php?i=${id}`).pipe(map(response => response.drinks || []));
  }

  getCocktailIngredients(cocktail: Cocktail): { ingredient: string; measure: string }[] {
    const ingredients: { ingredient: string; measure: string }[] = [];

    for (let i = 1; i <= 15; i++) {
      const ingredient = cocktail[`strIngredient${i}` as keyof Cocktail] as string;
      const measure = cocktail[`strMeasure${i}` as keyof Cocktail] as string;

      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }

    return ingredients;
  }
}
