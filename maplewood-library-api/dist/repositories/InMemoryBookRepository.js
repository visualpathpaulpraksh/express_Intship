"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryBookRepository = void 0;
class InMemoryBookRepository {
    constructor() {
        this.books = [
            { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isBorrowed: false },
            { id: '2', title: '1984', author: 'George Orwell', isBorrowed: false },
            { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', isBorrowed: false }
        ];
    }
    async findAll() {
        return this.books;
    }
    async findById(id) {
        return this.books.find(book => book.id === id) || null;
    }
    async save(book) {
        this.books.push(book);
    }
    async update(book) {
        const index = this.books.findIndex(b => b.id === book.id);
        if (index !== -1) {
            this.books[index] = book;
        }
    }
}
exports.InMemoryBookRepository = InMemoryBookRepository;
