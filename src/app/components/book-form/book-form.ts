import { Component, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Book } from '../../book';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-book-form',
  imports: [
    CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    MatCheckboxModule,
    MatDialogModule,
    MatSelectModule
  ],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm {
  private dialogRef = inject(MatDialogRef<BookForm>);
  private data: Book | null = inject(MAT_DIALOG_DATA, { optional: true });
  categories = ['Roman', 'Informatique', 'Science', 'BD'];
newBook: Book = this.data 
    ? { ...this.data }
    : {
    id: 0,
    title: '',
    author: '',
    category: 'Roman',
    year: new Date().getFullYear(),
    available: true
  };
  submitForm() {
    if (this.newBook.title && this.newBook.author) {
      this.dialogRef.close(this.newBook);
    }
  }
  cancel() {
    this.dialogRef.close();
  }
}
