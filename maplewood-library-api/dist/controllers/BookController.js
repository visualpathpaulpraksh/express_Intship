"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookController = void 0;
class BookController {
    constructor(bookService) {
        this.bookService = bookService;
    }
    async getAllBooks(req, res) {
        try {
            const books = await this.bookService.getAllBooks();
            res.json(books);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async borrowBook(req, res) {
        try {
            const book = await this.bookService.borrowBook(req.params.id);
            res.json({ message: 'Book borrowed successfully', book });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async returnBook(req, res) {
        try {
            const book = await this.bookService.returnBook(req.params.id);
            res.json({ message: 'Book returned successfully', book });
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.BookController = BookController;
