import { Routes } from '@angular/router';
import { CocktailsTableComponent } from './main/cocktails-table/cocktails-table.component';
import { CocktailDetailComponent } from './main/cocktail-detail/cocktail-detail.component';

export const routes: Routes = [
    {
        path: '',
        component: CocktailsTableComponent
    },
    {
        path: 'cocktail/:id',
        component: CocktailDetailComponent
    }
];
