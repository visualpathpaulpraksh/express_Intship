# FreshMart Loyalty API

A TypeScript Express API with Zod validation for managing customer loyalty points.

## Features

- ✅ TypeScript for type safety
- ✅ Zod for runtime validation
- ✅ Custom error handling
- ✅ Structured API responses
- ✅ UUID validation for customer IDs

## Installation

```bash
npm install
```

## Running the Server

### Development (with ts-node)
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## API Endpoints

### Loyalty Program

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| POST | `/loyalty/redeem` | Redeem points | 200, 400, 404 |
| POST | `/loyalty/transfer` | Transfer points | 200, 400, 404 |
| GET | `/loyalty/balance/:customerId` | Check balance | 200, 404 |

## Testing Examples

### Check Balance
```bash
curl http://localhost:3000/loyalty/balance/550e8400-e29b-41d4-a716-446655440000
```

### Redeem Points
```bash
curl -X POST http://localhost:3000/loyalty/redeem \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "550e8400-e29b-41d4-a716-446655440000",
    "points": 100
  }'
```

### Transfer Points (Challenge)
```bash
curl -X POST http://localhost:3000/loyalty/transfer \
  -H "Content-Type: application/json" \
  -d '{
    "fromCustomerId": "550e8400-e29b-41d4-a716-446655440000",
    "toCustomerId": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
    "points": 50
  }'
```

## Validation Rules

### Redeem Points
- `customerId`: Must be valid UUID
- `points`: Must be positive integer

### Transfer Points
- `fromCustomerId`: Must be valid UUID
- `toCustomerId`: Must be valid UUID
- `points`: Must be positive integer
- Sender must have sufficient points

## Error Responses

All errors follow this structure:

```json
{
  "status": "error",
  "error": "Error message",
  "details": {}
}
```

### Common Errors

- **400 Bad Request**: Invalid input (e.g., negative points, invalid UUID)
- **404 Not Found**: Customer not found
- **500 Internal Server Error**: Unexpected server error

## Sample Data

```json
[
  {
    "customerId": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Sarah",
    "points": 500
  },
  {
    "customerId": "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
    "name": "John",
    "points": 300
  }
]
```

## Project Structure

```
src/
├── app.ts                      # Main application
├── routes/
│   └── loyalty.ts             # Loyalty endpoints
└── middleware/
    ├── validate.ts            # Zod validation middleware
    ├── errors.ts              # Custom error classes
    └── errorHandler.ts        # Global error handler
```

## Key Concepts Demonstrated

1. **TypeScript Types**: Strict typing for requests and responses
2. **Zod Validation**: Runtime validation of incoming data
3. **Custom Errors**: Specific error classes for different scenarios
4. **Global Error Handler**: Centralized error handling
5. **Structured Responses**: Consistent API response format
