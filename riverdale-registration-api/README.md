# Riverdale University - Registration System

An Express.js API demonstrating the Repository Pattern for course registration with swappable storage backends.

## Features

- ✅ Repository Pattern for data abstraction
- ✅ Multiple storage implementations (In-Memory, File-based)
- ✅ Swappable backends without code changes
- ✅ Business logic decoupled from storage
- ✅ Easy testing with mock repositories
- ✅ TypeScript for type safety

## Repository Pattern Benefits

1. **Abstraction**: Business logic doesn't know about storage details
2. **Flexibility**: Swap storage backends easily
3. **Testability**: Use mock repositories for testing
4. **Maintainability**: Centralized data access code
5. **Scalability**: Easy to add new storage types

## Architecture

```
┌─────────────────────────────────────┐
│         Service Layer               │  ← Business Logic
│      (CourseService)                │
├─────────────────────────────────────┤
│      Repository Interface           │  ← Abstract Contract
│      (ICourseRepository)            │
├─────────────────────────────────────┤
│   Repository Implementations        │  ← Storage Details
│   - InMemoryCourseRepository        │
│   - FileCourseRepository            │
│   - DatabaseCourseRepository        │
└─────────────────────────────────────┘
```

## Project Structure

```
src/
├── app.ts                              # Main app with DI
├── models/
│   └── Course.ts                      # Domain model
├── repositories/
│   ├── interfaces/
│   │   └── ICourseRepository.ts       # Repository contract
│   ├── InMemoryCourseRepository.ts    # In-memory implementation
│   └── FileCourseRepository.ts        # File-based implementation
└── services/
    └── CourseService.ts               # Business logic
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

## Swapping Storage Backends

In `src/app.ts`, simply change the repository implementation:

```typescript
// Use in-memory storage
const courseRepo = new InMemoryCourseRepository();

// OR use file-based storage
const courseRepo = new FileCourseRepository();

// OR use database storage (when implemented)
const courseRepo = new DatabaseCourseRepository(db);
```

**No other code changes needed!** The service and routes work with any implementation.

## API Endpoints

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| GET | `/courses` | Get all courses | 200 |
| POST | `/courses/:id/enroll` | Enroll in course | 200, 400 |
| GET | `/students/:id/courses` | Get student's courses | 200 |
| DELETE | `/courses/:id` | Delete course | 200, 400 |

## Testing Examples

### Get All Courses
```bash
curl http://localhost:3000/courses
```

**Response:**
```json
[
  {
    "id": "1",
    "name": "Physics 101",
    "capacity": 30,
    "students": []
  },
  {
    "id": "2",
    "name": "Chemistry 101",
    "capacity": 25,
    "students": []
  },
  {
    "id": "3",
    "name": "Mathematics 101",
    "capacity": 40,
    "students": []
  }
]
```

### Enroll in Course
```bash
curl -X POST http://localhost:3000/courses/1/enroll \
  -H "Content-Type: application/json" \
  -d '{"studentId": "student123"}'
```

**Response (200):**
```json
{
  "message": "Enrolled successfully"
}
```

### Try to Enroll When Course is Full
```bash
curl -X POST http://localhost:3000/courses/1/enroll \
  -H "Content-Type: application/json" \
  -d '{"studentId": "student456"}'
```

**Response (400):**
```json
{
  "error": "Course full"
}
```

### Try to Enroll Twice
```bash
curl -X POST http://localhost:3000/courses/1/enroll \
  -H "Content-Type: application/json" \
  -d '{"studentId": "student123"}'
```

**Response (400):**
```json
{
  "error": "Already enrolled"
}
```

### Get Student's Courses
```bash
curl http://localhost:3000/students/student123/courses
```

**Response:**
```json
[
  {
    "id": "1",
    "name": "Physics 101",
    "capacity": 30,
    "students": ["student123"]
  }
]
```

### Delete Course (Challenge)
```bash
curl -X DELETE http://localhost:3000/courses/1
```

**Response (200):**
```json
{
  "message": "Course deleted successfully"
}
```

### Try to Delete Non-Existent Course
```bash
curl -X DELETE http://localhost:3000/courses/999
```

**Response (400):**
```json
{
  "error": "Course not found"
}
```

## Repository Implementations

### 1. InMemoryCourseRepository
- Stores data in memory (array)
- Fast, but data is lost on restart
- Perfect for testing and development

### 2. FileCourseRepository
- Stores data in JSON file
- Persistent across restarts
- Good for small-scale applications

### 3. DatabaseCourseRepository (Not implemented, but easy to add!)
- Would store data in a database
- Scalable for production
- Just implement the ICourseRepository interface

## Key Concepts Demonstrated

1. **Repository Interface**: ICourseRepository defines the contract
2. **Multiple Implementations**: In-memory and file-based storage
3. **Dependency Injection**: Service receives repository via constructor
4. **Separation of Concerns**: Business logic separate from storage
5. **Easy Testing**: Can use mock repositories for unit tests
6. **Swappable Backends**: Change storage without touching business logic

## Testing with Mock Repository

```typescript
// Example unit test
class MockCourseRepository implements ICourseRepository {
  async findById(id: string): Promise<Course | null> {
    return { id, name: 'Test Course', capacity: 10, students: [] };
  }
  // ... implement other methods
}

const mockRepo = new MockCourseRepository();
const service = new CourseService(mockRepo);
// Test service without real storage!
```

## Common Pitfalls Avoided

- ❌ Mixing data access in business logic
- ❌ Hardcoding storage details
- ❌ Tight coupling to specific storage
- ❌ Difficult testing
- ❌ Code duplication

## Benefits Achieved

- ✅ Clean separation of concerns
- ✅ Easy to swap storage backends
- ✅ Simple to test
- ✅ Maintainable and scalable
- ✅ Follows SOLID principles

## Next Steps

To add a database repository:

1. Install database driver (e.g., `pg`, `mysql2`, `mongodb`)
2. Create `DatabaseCourseRepository.ts`
3. Implement `ICourseRepository` interface
4. Swap in `app.ts`: `const courseRepo = new DatabaseCourseRepository(db);`

**No changes to service or routes needed!**
