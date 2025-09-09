import { Pipe, PipeTransform } from '@angular/core';
import { Cocktail } from '../../main/cocktail.service';

export interface CocktailStats {
  alcoholic: number;
  nonAlcoholic: number;
  total: number;
}

@Pipe({
  name: 'cocktailStats',
  standalone: true
})
export class CocktailStatsPipe implements PipeTransform {
  transform(cocktails: Cocktail[]): CocktailStats {
    const alcoholic = cocktails.filter(cocktail => cocktail.strAlcoholic === 'Alcoholic').length;
    const nonAlcoholic = cocktails.filter(cocktail => cocktail.strAlcoholic === 'Non alcoholic').length;
    const total = cocktails.length;

    return { alcoholic, nonAlcoholic, total };
  }
}
