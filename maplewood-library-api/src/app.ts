import express from 'express';
import { BookController } from './controllers/BookController';
import { BookService } from './services/BookService';
import { InMemoryBookRepository } from './repositories/InMemoryBookRepository';

const app = express();
app.use(express.json());

// Dependency Injection: Initialize components
const bookRepository = new InMemoryBookRepository();
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);

app.get('/', (req, res) => {
  res.send('Welcome to Maplewood Public Library System');
});

// Routes
app.get('/books', (req, res) => bookController.getAllBooks(req, res));
app.get('/books/:id/borrow', (req, res) => bookController.borrowBook(req, res));
app.get('/books/:id/return', (req, res) => bookController.returnBook(req, res));

const port = 3000;
app.listen(port, () => {
  console.log(`Library system running at http://localhost:${port}`);
});
