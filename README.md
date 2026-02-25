# Express.js Internship Projects

Complete collection of 9 Express.js projects demonstrating key concepts from basic server setup to advanced patterns.

## Projects Overview

### 1. Basic Express Server (`app.js`)
- Simple Express server
- Basic routing
- Welcome endpoint

**Run:**
```bash
cd "project 01"
npm install
npm start
```

**Access:** http://localhost:3000

---

### 2. Organized Project Structure (`greenfield-organized/`)
- Modular folder structure
- Separated routes
- Static file serving

**Run:**
```bash
cd greenfield-organized
npm install
npm start
```

**Endpoints:**
- GET `/` - Welcome
- GET `/events` - List events
- GET `/classes` - List classes
- GET `/contact` - Contact info

---

### 3. HTTP Methods & Status Codes (`food-store-api/`) ⭐ **WITH SWAGGER**
- RESTful API design
- All HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Proper status codes
- Product inventory management

**Run:**
```bash
cd food-store-api
npm install
npm start
```

**Swagger UI:** http://localhost:3000/api-docs 🎯

**Endpoints:**
- GET `/products` - List all products
- GET `/products/:id` - Get product by ID
- POST `/products` - Add new product
- PUT `/products/:id` - Replace product
- PATCH `/products/:id/price` - Update price
- PATCH `/products/:id/inStock` - Update stock status
- DELETE `/products/:id` - Delete product

---

### 4. Request/Response with TypeScript & Zod (`freshmart-loyalty-api/`)
- TypeScript for type safety
- Zod for runtime validation
- Custom error handling
- Loyalty points system

**Run:**
```bash
cd freshmart-loyalty-api
npm install
npm run dev
```

**Endpoints:**
- POST `/loyalty/redeem` - Redeem points
- POST `/loyalty/transfer` - Transfer points
- GET `/loyalty/balance/:customerId` - Check balance

---

### 5. Middleware Pattern (`citycare-hospital-api/`) ⭐ **WITH SWAGGER**
- Middleware chaining
- Request logging
- Multi-step validation
- Hospital discharge workflow

**Run:**
```bash
cd citycare-hospital-api
npm install
npm start
```

**Swagger UI:** http://localhost:3000/api-docs 🎯

**Endpoints:**
- POST `/discharge` - Process patient discharge

---

### 6. Request Validation (`brightfuture-admissions-api/`) ⭐ **WITH SWAGGER**
- express-validator
- Field validation
- Error messages
- University admissions

**Run:**
```bash
cd brightfuture-admissions-api
npm install
npm start
```

**Swagger UI:** http://localhost:3000/api-docs 🎯

**Endpoints:**
- POST `/apply` - Submit application

---

### 7. MVC Pattern (`maplewood-library-api/`)
- Model-View-Controller architecture
- Separation of concerns
- Business logic in services
- Library book management

**Run:**
```bash
cd maplewood-library-api
npm install
npm run dev
```

**Endpoints:**
- GET `/books` - List all books
- GET `/books/:id/borrow` - Borrow a book
- GET `/books/:id/return` - Return a book

---

### 8. Repository Pattern (`riverdale-registration-api/`) ⭐ **WITH SWAGGER**
- Repository pattern
- Swappable storage backends
- In-memory storage
- Course registration

**Run:**
```bash
cd riverdale-registration-api
npm install
npm run dev
```

**Swagger UI:** http://localhost:3000/api-docs 🎯

**Endpoints:**
- GET `/courses` - List all courses
- POST `/courses/:id/enroll` - Enroll in course
- GET `/students/:id/courses` - Get student's courses
- DELETE `/courses/:id` - Delete course

---

### 9. Dependency Injection (`sunrise-clinic-api/`) ⭐ **WITH SWAGGER**
- TypeDI container
- Inversion of Control
- Constructor injection
- Swappable services
- Appointment booking

**Run:**
```bash
cd sunrise-clinic-api
npm install
npm run dev
```

**Swagger UI:** http://localhost:3000/api-docs 🎯

**Endpoints:**
- POST `/appointments` - Book appointment

---

## Projects with Swagger Documentation 📚

The following projects have interactive Swagger UI for easy API testing:

1. **Food Store API** - http://localhost:3000/api-docs
   - Full CRUD operations
   - All HTTP methods demonstrated

2. **Hospital Discharge API** - http://localhost:3000/api-docs
   - Middleware validation workflow
   - Multi-step approval process

3. **Admissions API** - http://localhost:3000/api-docs
   - Complex validation rules
   - Form submission

4. **Registration API** - http://localhost:3000/api-docs
   - Repository pattern
   - Course enrollment and deletion

5. **Clinic API** - http://localhost:3000/api-docs
   - Dependency injection
   - Appointment booking

## Quick Start

To run any project:

```bash
# Navigate to project folder
cd <project-folder>

# Install dependencies
npm install

# Run the project
npm start
# OR for TypeScript projects
npm run dev
```

## Testing with Swagger

For projects with Swagger:

1. Start the server
2. Open browser to `http://localhost:3000/api-docs`
3. Click "Try it out" on any endpoint
4. Fill in the request body
5. Click "Execute"
6. See the response

## Key Concepts Covered

- ✅ Express basics & routing
- ✅ Project organization
- ✅ HTTP methods & status codes
- ✅ TypeScript & validation
- ✅ Middleware patterns
- ✅ Request validation
- ✅ MVC architecture
- ✅ Repository pattern
- ✅ Dependency injection
- ✅ API documentation with Swagger

## Technologies Used

- Express.js
- TypeScript
- Zod
- express-validator
- TypeDI
- Swagger (OpenAPI)
- Node.js

## Author

Internship Project Collection
