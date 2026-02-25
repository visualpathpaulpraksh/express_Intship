# Maplewood Public Library - MVC System

An Express.js API demonstrating MVC Pattern with Repository Pattern and Dependency Injection.

## Features

- ✅ MVC Architecture (Model-View-Controller)
- ✅ Repository Pattern for data abstraction
- ✅ Dependency Injection for modularity
- ✅ Separation of concerns
- ✅ Business logic in services
- ✅ TypeScript for type safety
- ✅ Easy to test and maintain

## Architecture

### Layers

```
┌─────────────────────────────────────┐
│         Controller Layer            │  ← Handles HTTP requests/responses
├─────────────────────────────────────┤
│          Service Layer              │  ← Business logic & rules
├─────────────────────────────────────┤
│        Repository Layer             │  ← Data access abstraction
├─────────────────────────────────────┤
│          Model Layer                │  ← Data structures
└─────────────────────────────────────┘
```

### Project Structure

```
src/
├── app.ts                              # Main app with DI setup
├── models/
│   └── Book.ts                        # Book data structure
├── repositories/
│   ├── interfaces/
│   │   └── IBookRepository.ts         # Repository contract
│   └── InMemoryBookRepository.ts      # In-memory implementation
├── services/
│   └── BookService.ts                 # Business logic
└── controllers/
    └── BookController.ts              # HTTP handlers
```

## Installation

```bash
npm install
```

## Running the Server

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## API Endpoints

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| GET | `/books` | Get all books | 200 |
| POST | `/books/:id/borrow` | Borrow a book | 200, 400 |
| POST | `/books/:id/return` | Return a book | 200, 400 |

## Testing Examples

### Get All Books
```bash
curl http://localhost:3000/books
```

**Response:**
```json
[
  {
    "id": "1",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isBorrowed": false
  },
  {
    "id": "2",
    "title": "1984",
    "author": "George Orwell",
    "isBorrowed": false
  },
  {
    "id": "3",
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "isBorrowed": false
  }
]
```

### Borrow a Book
```bash
curl -X POST http://localhost:3000/books/1/borrow
```

**Response (200):**
```json
{
  "message": "Book borrowed successfully",
  "book": {
    "id": "1",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isBorrowed": true
  }
}
```

### Try to Borrow Already Borrowed Book
```bash
curl -X POST http://localhost:3000/books/1/borrow
```

**Response (400):**
```json
{
  "error": "Book already borrowed"
}
```

### Return a Book (Challenge)
```bash
curl -X POST http://localhost:3000/books/1/return
```

**Response (200):**
```json
{
  "message": "Book returned successfully",
  "book": {
    "id": "1",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isBorrowed": false
  }
}
```

### Try to Return Non-Borrowed Book
```bash
curl -X POST http://localhost:3000/books/2/return
```

**Response (400):**
```json
{
  "error": "Book was not borrowed"
}
```

### Book Not Found
```bash
curl -X POST http://localhost:3000/books/999/borrow
```

**Response (400):**
```json
{
  "error": "Book not found"
}
```

## MVC Pattern Explained

### Model (Book.ts)
- Defines data structure
- No business logic
- Pure data representation

### Repository (IBookRepository, InMemoryBookRepository)
- Abstracts data storage
- Can be swapped (in-memory, database, file)
- No business rules

### Service (BookService)
- Contains business logic
- Enforces rules (can't borrow borrowed books)
- Uses repository for data access
- Independent of HTTP layer

### Controller (BookController)
- Handles HTTP requests/responses
- Thin layer - delegates to service
- No business logic
- Converts service results to HTTP responses

## Dependency Injection Benefits

1. **Modularity**: Components are independent
2. **Testability**: Easy to mock dependencies
3. **Flexibility**: Swap implementations easily
4. **Maintainability**: Clear dependencies

### Example: Swapping Storage

```typescript
// Switch from in-memory to database
const bookRepository = new DatabaseBookRepository(); // Instead of InMemoryBookRepository
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);
```

## Key Concepts Demonstrated

1. **Separation of Concerns**: Each layer has one responsibility
2. **Repository Pattern**: Data access abstraction
3. **Dependency Injection**: Manual DI setup
4. **Interface-based Design**: IBookRepository contract
5. **Business Logic Isolation**: Rules in service layer
6. **Thin Controllers**: HTTP handling only

## Benefits of This Architecture

- ✅ Easy to test each layer independently
- ✅ Business rules are centralized
- ✅ Storage can be changed without affecting business logic
- ✅ New features don't break existing code
- ✅ Clear code organization
- ✅ Team members know where to add new logic

## Common Pitfalls Avoided

- ❌ Business logic in controllers
- ❌ Direct database access from controllers
- ❌ Mixing concerns across layers
- ❌ Tight coupling between components
