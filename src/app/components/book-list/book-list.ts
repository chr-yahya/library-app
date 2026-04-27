import { Component } from '@angular/core';
import {Book} from '../../book';
import { MatTableModule } from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { MatIcon } from "@angular/material/icon";
import { MatCheckbox } from "@angular/material/checkbox";
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {OnInit, inject} from '@angular/core';
import { Book_service } from '../../sevices/book_service';
import {AsyncPipe} from '@angular/common';
import { Observable } from 'rxjs';
import { BookForm } from '../book-form/book-form';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { CdkDragDrop, moveItemInArray,transferArrayItem, DragDropModule} from '@angular/cdk/drag-drop';


@Component({
  selector: 'app-book-list',
  imports: [MatTableModule, MatButtonModule, MatCardModule, MatIcon,FormsModule, MatSnackBarModule,AsyncPipe, RouterLink, DragDropModule,MatCheckbox],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  books$: Observable<Book[]>;
  //private bookService = inject(Book_service);
  constructor(private bookService: Book_service, private dialog: MatDialog) {
    this.books$ = this.bookService.books$;

  }
  private _snackBar = inject(MatSnackBar);
  onlyAvailable: boolean = false;
 // books: Book[] = [];
  ngOnInit(): void {
    //this.books = this.bookService.getBooks();
  }
  ondelete(id : number){
    this.bookService.deleteBook(id);
  }
  onEdit(book : Book){
    const diaglogRef=this.dialog.open(BookForm,{data:{ ...book }
  });
  diaglogRef.afterClosed().subscribe(result =>{
    if(result){
      this.bookService.updateBook(result);
    }
  });
  }
  get filteredBooks$(){
    return this.onlyAvailable ? this.bookService.getAvailableBooks() : this.books$;
  }
  categories = ['Roman', 'Informatique', 'Science', 'BD'];
  getBooksByCategory(category: string, allBooks: Book[] | null){
    return allBooks ? allBooks.filter(b=> b.category === category) : [];
  }
  drop(event: CdkDragDrop<string>){
    if (event.previousContainer !==event.container){
      const book =event.item.data;
      this.bookService.updateBook({...book,category:event.container.id});
    }
  }

  openAddDialog(): void {
  const dialogRef = this.dialog.open(BookForm);
  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.bookService.addBook(result);
    }
  });
}
  //books: Book[] = [
  //  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', year: 1925, available: true },
  //  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', year: 1960, available: false },
  //  { id: 3, title: '1984', author: 'George Orwell', category: 'Dystopian', year: 1949, available: true },
  //  { id: 4, title: 'Le Petit Prince', author: 'Saint-Exupéry', category: 'Roman', year: 1943, available: true },
  //{ id: 5, title: 'L\'Étranger', author: 'Albert Camus', category: 'Roman', year: 1942, available: false }
  //];

  //deleteBook(id: number) :void{
  //  this.bookService.deleteBook(id);
  //  this.books = this.bookService.getBooks();
  //}
//deleteBook(id: number) :void{
//  const bookTitle = this.books.find(b => b.id === id)?.title;
//  this.books = this.books.filter(book => book.id !== id);
//  this._snackBar.open(`le livre : ${bookTitle}a été supprimé`, 'Close', { duration: 3000 ,horizontalPosition: 'center', verticalPosition: 'bottom'});
//}
 // displayedColumns: string[] = ['id', 'title', 'author', 'category', 'year', 'available', 'actions'];
 // dataSource = this.books;
}
