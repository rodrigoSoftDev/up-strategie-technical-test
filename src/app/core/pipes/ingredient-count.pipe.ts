import { Pipe, PipeTransform } from '@angular/core';
import { Cocktail } from '../../main/cocktail.service';

@Pipe({
  name: 'ingredientCount',
  standalone: true
})
export class IngredientCountPipe implements PipeTransform {
  transform(cocktail: Cocktail): number {
    return Object.keys(cocktail)
      .filter(key => key.includes('strIngredient') && cocktail[key as keyof Cocktail])
      .length;
  }
}
