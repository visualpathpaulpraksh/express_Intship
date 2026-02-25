"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const BookController_1 = require("./controllers/BookController");
const BookService_1 = require("./services/BookService");
const InMemoryBookRepository_1 = require("./repositories/InMemoryBookRepository");
const app = (0, express_1.default)();
app.use(express_1.default.json());
// Dependency Injection: Initialize components
const bookRepository = new InMemoryBookRepository_1.InMemoryBookRepository();
const bookService = new BookService_1.BookService(bookRepository);
const bookController = new BookController_1.BookController(bookService);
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
