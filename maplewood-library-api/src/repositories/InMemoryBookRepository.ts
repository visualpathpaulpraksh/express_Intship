import { IBookRepository } from './interfaces/IBookRepository';
import { Book } from '../models/Book';

export class InMemoryBookRepository implements IBookRepository {
  private books: Book[] = [
    { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isBorrowed: false },
    { id: '2', title: '1984', author: 'George Orwell', isBorrowed: false },
    { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', isBorrowed: false }
  ];

  async findAll(): Promise<Book[]> {
    return this.books;
  }

  async findById(id: string): Promise<Book | null> {
    return this.books.find(book => book.id === id) || null;
  }

  async save(book: Book): Promise<void> {
    this.books.push(book);
  }

  async update(book: Book): Promise<void> {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index !== -1) {
      this.books[index] = book;
    }
  }
}
