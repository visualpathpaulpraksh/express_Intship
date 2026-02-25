import { Request, Response } from 'express';
import { BookService } from '../services/BookService';

export class BookController {
  constructor(private bookService: BookService) {}

  async getAllBooks(req: Request, res: Response): Promise<void> {
    try {
      const books = await this.bookService.getAllBooks();
      res.json(books);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async borrowBook(req: Request, res: Response): Promise<void> {
    try {
      const book = await this.bookService.borrowBook(req.params.id);
      res.json({ message: 'Book borrowed successfully', book });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async returnBook(req: Request, res: Response): Promise<void> {
    try {
      const book = await this.bookService.returnBook(req.params.id);
      res.json({ message: 'Book returned successfully', book });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
