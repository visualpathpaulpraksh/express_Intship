# Neighborhood Food Store Network API

A RESTful API demonstrating HTTP methods and status codes for managing food store inventory.

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

## API Endpoints

### Products

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| GET | `/products` | List all products | 200 |
| GET | `/products/:id` | Get product by ID | 200, 404 |
| POST | `/products` | Add new product | 201, 400 |
| PUT | `/products/:id` | Replace product | 200, 400, 404 |
| PATCH | `/products/:id/price` | Update price only | 200, 400, 404 |
| PATCH | `/products/:id/inStock` | Update stock status | 200, 400, 404 |
| DELETE | `/products/:id` | Remove product | 204, 404 |

## Testing Examples

### GET all products
```bash
curl http://localhost:3000/products
```

### GET product by ID
```bash
curl http://localhost:3000/products/1
```

### POST new product
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Oranges","price":3.0,"inStock":true}'
```

### PUT update product
```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Bananas","price":1.8,"inStock":true}'
```

### PATCH update price
```bash
curl -X PATCH http://localhost:3000/products/1/price \
  -H "Content-Type: application/json" \
  -d '{"price":2.5}'
```

### PATCH update stock status (Challenge)
```bash
curl -X PATCH http://localhost:3000/products/1/inStock \
  -H "Content-Type: application/json" \
  -d '{"inStock":false}'
```

### DELETE product
```bash
curl -X DELETE http://localhost:3000/products/1
```

## HTTP Status Codes Used

- **200 OK**: Successful GET, PUT, PATCH
- **201 Created**: Successful POST
- **204 No Content**: Successful DELETE
- **400 Bad Request**: Invalid input
- **404 Not Found**: Resource doesn't exist

## Sample Data

```json
[
  { "id": "1", "name": "Bananas", "price": 1.5, "inStock": true },
  { "id": "2", "name": "Apples", "price": 2.0, "inStock": false }
]
```
