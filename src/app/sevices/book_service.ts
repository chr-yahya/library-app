import { Injectable } from '@angular/core';
import { Book } from '../book';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Book_service {
  private readonly STORAGE_KEY = 'books';
  public books: Book[] = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'BD', year: 1925, available: true ,cover: 'data:image/jpeg;base64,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',rating: 4},
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Roman', year: 1960, available: false },
    { id: 3, title: '1984', author: 'George Orwell', category: 'Science', year: 1949, available: true }
  ];
  private bookSubject = new BehaviorSubject<Book[]>(this.loadFromStorage());
  private searchSubject = new BehaviorSubject<string>('');
  private sortSubject = new BehaviorSubject<string>('');
  private onlyAvailableSubject = new BehaviorSubject<boolean>(false);

  books$ = this.bookSubject.asObservable();
  filteredBooks$ = combineLatest([this.books$, this.searchSubject, this.sortSubject, this.onlyAvailableSubject]).pipe(
    map(([books, search, sort, onlyAvailable]) => {
      let result =[...books];
      if (onlyAvailable){
        result=result.filter(b=>b.available);
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        result = result.filter(b => b.title.toLowerCase().includes(q));
      }

      // Tri
      if (sort === 'title') result.sort((a, b) => a.title.localeCompare(b.title));
      else if (sort === 'author') result.sort((a, b) => a.author.localeCompare(b.author));
      else if (sort === 'year') result.sort((a, b) => a.year - b.year);
      else if (sort === 'rating') result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

      return result;
    })
  );

  constructor() { 
   // this.loadFromStorage();
  }
  private loadFromStorage(): Book[] {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.books));
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : this.books;
  }
  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.bookSubject.getValue()));
  }
 public getBooks(){
  return this.bookSubject.value;
 }
   public addBook(book: Book) {
    const currentBooks = this.bookSubject.getValue();
    const newId = currentBooks.length > 0 ? Math.max(...currentBooks.map(b => b.id)) + 1 : 1;
    this.bookSubject.next([...currentBooks, { ...book, id: newId }]);
    this.saveToStorage();
  }
public deleteBook(id: number) {
    this.bookSubject.next(this.bookSubject.getValue().filter(b => b.id !== id));
    this.saveToStorage();
  }
getAvailableBooks() {
    return this.books$.pipe(map(books => books.filter(b => b.available)));
  }
 public updateBook(updatedBook: Book) {
    const books = this.bookSubject.getValue().map(b => b.id === updatedBook.id ? updatedBook : b);
    this.bookSubject.next(books);
    this.saveToStorage();
  }

  setSearch(query: string) { this.searchSubject.next(query); }
  setSort(field: string) { this.sortSubject.next(field); }
  setOnlyAvailable(value: boolean) { this.onlyAvailableSubject.next(value); }
  resetFilters() {
    this.searchSubject.next('');
    this.sortSubject.next('');
    this.onlyAvailableSubject.next(false);
  }

  get searchQuery$() { return this.searchSubject.asObservable(); }
  get sortField$() { return this.sortSubject.asObservable(); }
  get onlyAvailable$() { return this.onlyAvailableSubject.asObservable(); }
}
