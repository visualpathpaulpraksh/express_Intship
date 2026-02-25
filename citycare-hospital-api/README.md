# CityCare General Hospital - Discharge System API

An Express.js API demonstrating middleware for managing hospital patient discharge workflow.

## Features

- ✅ Middleware chaining for multi-step validation
- ✅ Request logging and tracking
- ✅ Doctor sign-off verification
- ✅ Pharmacy review checkpoint
- ✅ Insurance approval check
- ✅ Follow-up scheduling verification
- ✅ Centralized error handling
- ✅ Complete discharge log for accountability

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

## API Endpoints

### Discharge

| Method | Endpoint | Description | Status Codes |
|--------|----------|-------------|--------------|
| POST | `/discharge` | Process patient discharge | 200, 400, 403, 500 |

## Middleware Chain

The discharge process goes through these checkpoints in order:

1. **logDischargeRequest** - Logs the initial request
2. **doctorSignoffCheck** - Verifies doctor approval
3. **pharmacyReview** - Verifies medication review
4. **insuranceApprovalCheck** - Verifies insurance approval (Challenge)
5. **followupCheck** - Verifies follow-up appointment
6. **errorHandler** - Catches and logs any errors

## Testing Examples

### Successful Discharge (All Checks Pass)
```bash
curl -X POST http://localhost:3000/discharge \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "John Doe",
    "doctorSigned": true,
    "pharmacyChecked": true,
    "insuranceApproved": true,
    "followupScheduled": true
  }'
```

**Response:**
```json
{
  "status": "Discharge complete",
  "patient": "John Doe",
  "log": [
    { "step": "requestReceived", "time": "2024-01-15T10:00:00.000Z" },
    { "step": "doctorSignoff", "time": "2024-01-15T10:00:00.100Z" },
    { "step": "pharmacyReview", "time": "2024-01-15T10:00:00.200Z" },
    { "step": "insuranceApproval", "time": "2024-01-15T10:00:00.300Z" },
    { "step": "followupCheck", "time": "2024-01-15T10:00:00.400Z" },
    { "step": "dischargeComplete", "time": "2024-01-15T10:00:00.500Z" }
  ]
}
```

### Missing Doctor Sign-off
```bash
curl -X POST http://localhost:3000/discharge \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "Jane Smith",
    "doctorSigned": false,
    "pharmacyChecked": true,
    "insuranceApproved": true,
    "followupScheduled": true
  }'
```

**Response (400):**
```json
{
  "error": "Doctor sign-off required before discharge."
}
```

### Missing Insurance Approval (Challenge Test)
```bash
curl -X POST http://localhost:3000/discharge \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "Sarah Johnson",
    "doctorSigned": true,
    "pharmacyChecked": true,
    "insuranceApproved": false,
    "followupScheduled": true
  }'
```

**Response (403):**
```json
{
  "error": "Insurance approval required before discharge."
}
```

### Missing Pharmacy Review
```bash
curl -X POST http://localhost:3000/discharge \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "Bob Wilson",
    "doctorSigned": true,
    "pharmacyChecked": false,
    "insuranceApproved": true,
    "followupScheduled": true
  }'
```

**Response (400):**
```json
{
  "error": "Pharmacy review required before discharge."
}
```

### Missing Follow-up Appointment
```bash
curl -X POST http://localhost:3000/discharge \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "Alice Brown",
    "doctorSigned": true,
    "pharmacyChecked": true,
    "insuranceApproved": true,
    "followupScheduled": false
  }'
```

**Response (400):**
```json
{
  "error": "Follow-up appointment must be scheduled."
}
```

## Project Structure

```
citycare-hospital-api/
├── app.js                              # Main application
├── package.json                        # Dependencies
├── middleware/
│   ├── logDischargeRequest.js         # Logging middleware
│   ├── doctorSignoffCheck.js          # Doctor approval check
│   ├── pharmacyReview.js              # Pharmacy verification
│   ├── insuranceApprovalCheck.js      # Insurance check (Challenge)
│   ├── followupCheck.js               # Follow-up scheduling check
│   └── errorHandler.js                # Error handling middleware
└── README.md                           # Documentation
```

## Middleware Benefits

1. **Accountability**: Every step is logged with timestamps
2. **Visibility**: Staff can see exactly where delays occur
3. **Consistency**: Same checks for every patient
4. **Error Prevention**: Catches missing requirements before discharge
5. **Feedback Loops**: Clear error messages guide staff to resolve issues

## Key Concepts Demonstrated

1. **Middleware Chaining**: Multiple checks in sequence
2. **Request Augmentation**: Adding `dischargeLog` to track progress
3. **Early Returns**: Stopping the chain when checks fail
4. **Error Handling**: Centralized error middleware
5. **Logging**: Tracking every step for accountability

## Status Codes

- **200 OK**: Discharge completed successfully
- **400 Bad Request**: Missing required approval (doctor, pharmacy, follow-up)
- **403 Forbidden**: Insurance approval missing
- **500 Internal Server Error**: Unexpected error
