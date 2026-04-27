import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { BookList } from './components/book-list/book-list';
import { MatDialog } from '@angular/material/dialog';
import { BookForm } from './components/book-form/book-form';
import { Book_service } from './sevices/book_service';
import { AsyncPipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  // On importe tous les modules Material nécessaires ici pour le parent
  imports: [
    MatToolbarModule, 
    MatButtonModule, 
    MatIconModule, 
    MatBadgeModule, 
    BookList,
    BookForm,
    AsyncPipe,
    RouterModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(
    private dialog: MatDialog, 
    public bookService: Book_service
  ) {}
  // Le titre qui sera affiché dans la Toolbar
  title = 'Ma Bibliothèque Digitale';
  openAddDialog() {
  const dialogRef = this.dialog.open(BookForm);

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.bookService.addBook(result);
      console.log('Nouveau livre ajouté :', result);
    }
  });
}
}