import { TestBed } from '@angular/core/testing';
import { Book_service } from './book_service';

describe('Book_service', () => {
  let service: Book_service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Book_service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
