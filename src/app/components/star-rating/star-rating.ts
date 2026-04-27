import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
     <div class="stars">
      @for (star of [1, 2, 3, 4, 5]; track star) {
        <mat-icon 
          (click)="selectStar(star)" 
          [style.color]="star <= rating ? '#FFD700' : '#ccc'"
          style="cursor: pointer;">
          {{ star <= rating ? 'star' : 'star_border' }}
        </mat-icon>
      }
    </div>
  `
})
export class StarRatingComponent {
  // La note reçue du parent (ex: le livre sélectionné) 
  @Input() rating: number = 0; 

  // L'événement envoyé au parent quand l'utilisateur clique 
  @Output() ratingChange = new EventEmitter<number>();

  selectStar(value: number) {
    this.ratingChange.emit(value);
  }
}