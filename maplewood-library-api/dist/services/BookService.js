"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
class BookService {
    constructor(bookRepository) {
        this.bookRepository = bookRepository;
    }
    async getAllBooks() {
        return this.bookRepository.findAll();
    }
    async borrowBook(bookId) {
        const book = await this.bookRepository.findById(bookId);
        if (!book)
            throw new Error('Book not found');
        if (book.isBorrowed)
            throw new Error('Book already borrowed');
        const updatedBook = { ...book, isBorrowed: true };
        await this.bookRepository.update(updatedBook);
        return updatedBook;
    }
    async returnBook(bookId) {
        const book = await this.bookRepository.findById(bookId);
        if (!book)
            throw new Error('Book not found');
        if (!book.isBorrowed)
            throw new Error('Book was not borrowed');
        const updatedBook = { ...book, isBorrowed: false };
        await this.bookRepository.update(updatedBook);
        return updatedBook;
    }
}
exports.BookService = BookService;
