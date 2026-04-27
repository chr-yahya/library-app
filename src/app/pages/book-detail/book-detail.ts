import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Book_service } from '../../sevices/book_service';
import { Book } from '../../book';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { switchMap } from 'rxjs/operators';
import { map } from 'rxjs/operators';
import { StarRatingComponent } from '../../components/star-rating/star-rating';
@Component({
  selector: 'app-book-detail',
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterLink, MatIconModule, StarRatingComponent],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private bookService = inject(Book_service);
  book: Book | undefined;
ngOnInit() {
    // 1. Récupérer l'ID depuis l'URL (snapshot = photo à l'instant T)
  //  const id = Number(this.route.snapshot.paramMap.get('id'));
  //  const foundBook = this.bookService.getBooks().find(b => b.id === id);
  //  if (!foundBook) {
  //  // Si le livre n'existe pas, on redirige vers la page 404
  //  this.router.navigate(['/404'], { skipLocationChange: true });
  //} else {
  //  this.book = foundBook;
  //}
  this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    switchMap(id => {
      // On cherche le livre à chaque fois que l'ID change dans l'URL
      const found = this.bookService.getBooks().find(b => b.id === id);
      return [found];
    })
  ).subscribe(foundBook => {
    this.book = foundBook;
  });

  }
  updateRating(newNote: number) {
    if (this.book) {
      // On met à jour le livre avec la nouvelle note [cite: 82]
      const updatedBook = { ...this.book, rating: newNote };
      
      // On demande au service d'enregistrer le changement
      this.bookService.updateBook(updatedBook);
      
      // On met à jour la vue locale
      this.book = updatedBook;
    }
  }
}