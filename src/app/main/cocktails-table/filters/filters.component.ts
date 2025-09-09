import { ChangeDetectionStrategy, Component, model, viewChild, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { debounceTime, map, fromEvent } from 'rxjs';

export interface FilterState {
  filterType: 'letter' | 'name';
  selectedLetter: string;
  searchName: string;
}

@Component({
  selector: 'app-filters',
  imports: [
    CommonModule,
    FormsModule,
    MatExpansionModule,
    MatRadioModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiltersComponent {
  filterType = model<'letter' | 'name'>('letter');
  cocktailQuery = model<string>();

  loading = input.required<boolean>();

  readonly alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
}
