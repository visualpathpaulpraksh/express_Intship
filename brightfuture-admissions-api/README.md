# BrightFuture University - Admissions API

An Express.js API demonstrating request validation using express-validator for university admissions.

## Features

- ✅ Complete field validation
- ✅ Email format validation
- ✅ Date format validation
- ✅ Array validation for grades
- ✅ String length validation for essays
- ✅ URL validation for documents
- ✅ Clear, actionable error messages
- ✅ Portfolio link validation (Challenge)

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

## API Endpoints

### Applications

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| POST | `/apply` | Submit application | 200, 400 |

## Validation Rules

All fields are required and must meet these criteria:

- **name**: Non-empty string
- **email**: Valid email format
- **birthdate**: Valid ISO 8601 date (YYYY-MM-DD)
- **grades**: Array with at least one numeric value
- **essay**: Minimum 100 characters
- **recommendationLetter**: Valid URL
- **portfolioLink**: Valid URL (Challenge requirement)

## Testing Examples

### Valid Application
```bash
curl -X POST http://localhost:3000/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sarah Johnson",
    "email": "sarah@example.com",
    "birthdate": "2005-03-15",
    "grades": [85, 90, 88, 92],
    "essay": "I am passionate about computer science and have been coding since I was 12. My journey began with simple HTML websites and has evolved into developing full-stack applications. I believe BrightFuture University will provide the perfect environment for me to grow.",
    "recommendationLetter": "https://example.com/recommendation.pdf",
    "portfolioLink": "https://github.com/sarahjohnson"
  }'
```

**Response (200):**
```json
{
  "status": "Application received!",
  "applicant": "Sarah Johnson"
}
```

### Invalid Email
```bash
curl -X POST http://localhost:3000/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "invalid-email",
    "birthdate": "2005-06-20",
    "grades": [75, 80],
    "essay": "This is my essay about why I want to attend BrightFuture University. I have always been interested in learning and growing.",
    "recommendationLetter": "https://example.com/rec.pdf",
    "portfolioLink": "https://portfolio.com/john"
  }'
```

**Response (400):**
```json
{
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### Missing Essay
```bash
curl -X POST http://localhost:3000/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Smith",
    "email": "alice@example.com",
    "birthdate": "2006-01-10",
    "grades": [90, 95],
    "essay": "Too short",
    "recommendationLetter": "https://example.com/letter.pdf",
    "portfolioLink": "https://alice.art"
  }'
```

**Response (400):**
```json
{
  "errors": [
    {
      "msg": "Essay must be at least 100 characters",
      "param": "essay",
      "location": "body"
    }
  ]
}
```

### Invalid Birthdate
```bash
curl -X POST http://localhost:3000/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bob Wilson",
    "email": "bob@example.com",
    "birthdate": "202",
    "grades": [88],
    "essay": "I am excited to apply to BrightFuture University because of its excellent reputation and innovative programs in technology and engineering.",
    "recommendationLetter": "https://example.com/rec.pdf",
    "portfolioLink": "https://bobwilson.com"
  }'
```

**Response (400):**
```json
{
  "errors": [
    {
      "msg": "Birthdate must be a valid date (YYYY-MM-DD)",
      "param": "birthdate",
      "location": "body"
    }
  ]
}
```

### Missing Portfolio Link (Challenge Test)
```bash
curl -X POST http://localhost:3000/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Emma Davis",
    "email": "emma@example.com",
    "birthdate": "2005-09-25",
    "grades": [92, 88, 95],
    "essay": "As an aspiring artist, I have dedicated countless hours to perfecting my craft. My portfolio showcases my journey through various mediums and styles.",
    "recommendationLetter": "https://example.com/recommendation.pdf"
  }'
```

**Response (400):**
```json
{
  "errors": [
    {
      "msg": "A valid portfolio link is required for art applicants",
      "param": "portfolioLink",
      "location": "body"
    }
  ]
}
```

### Invalid Grades (Non-numeric)
```bash
curl -X POST http://localhost:3000/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tom Brown",
    "email": "tom@example.com",
    "birthdate": "2005-12-05",
    "grades": [85, "A+", 90],
    "essay": "I have always been passionate about learning and believe that BrightFuture University offers the best programs for my career goals in engineering.",
    "recommendationLetter": "https://example.com/letter.pdf",
    "portfolioLink": "https://tombrown.dev"
  }'
```

**Response (400):**
```json
{
  "errors": [
    {
      "msg": "All grades must be numbers",
      "param": "grades[1]",
      "location": "body"
    }
  ]
}
```

### Multiple Validation Errors
```bash
curl -X POST http://localhost:3000/apply \
  -H "Content-Type: application/json" \
  -d '{
    "name": "",
    "email": "bad-email",
    "birthdate": "invalid-date",
    "grades": [],
    "essay": "Short",
    "recommendationLetter": "not-a-url",
    "portfolioLink": "invalid"
  }'
```

**Response (400):**
```json
{
  "errors": [
    { "msg": "Name is required", "param": "name" },
    { "msg": "Valid email is required", "param": "email" },
    { "msg": "Birthdate must be a valid date (YYYY-MM-DD)", "param": "birthdate" },
    { "msg": "At least one grade is required", "param": "grades" },
    { "msg": "Essay must be at least 100 characters", "param": "essay" },
    { "msg": "A valid recommendation letter link is required", "param": "recommendationLetter" },
    { "msg": "A valid portfolio link is required for art applicants", "param": "portfolioLink" }
  ]
}
```

## Benefits of Validation

1. **Data Quality**: Only complete, correct applications are accepted
2. **User Experience**: Clear feedback helps applicants fix mistakes
3. **Efficiency**: Catches errors before processing
4. **Fairness**: No deserving student is lost due to incomplete data
5. **Security**: Prevents malicious or malformed data

## Key Concepts Demonstrated

1. **Field Validation**: Checking each field meets requirements
2. **Type Validation**: Ensuring correct data types
3. **Format Validation**: Email, URL, date formats
4. **Length Validation**: Minimum essay length
5. **Array Validation**: Grades array with numeric values
6. **Error Aggregation**: Returning all errors at once
7. **Clear Feedback**: Specific, actionable error messages
