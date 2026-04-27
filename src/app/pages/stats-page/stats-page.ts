import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book_service } from '../../sevices/book_service';
import { map } from 'rxjs/operators';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stats-page',
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './stats-page.html',
  styleUrl: './stats-page.css',
})
export class StatsPage {
  private bookService = inject(Book_service);
  totalBooks$ = this.bookService.books$.pipe(map(books => books.length));
  availableBooks$ = this.bookService.books$.pipe(map(books => books.filter(b => b.available).length));
  availabilityRate$ = this.bookService.books$.pipe(
    map(books => {
      if (books.length === 0) return 0;
      const available = books.filter(b => b.available).length;
      return Math.round((available / books.length) * 100);
    })
  );
}
