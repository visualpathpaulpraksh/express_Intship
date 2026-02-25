# Sunrise Family Clinic - Appointment System

An Express.js API demonstrating Dependency Injection with TypeDI for modular, testable healthcare appointments.

## Features

- ✅ Dependency Injection with TypeDI
- ✅ Inversion of Control (IoC)
- ✅ Swappable service implementations
- ✅ Easy testing with mock services
- ✅ Loosely coupled components
- ✅ TypeScript decorators
- ✅ Notification services (SMS, Email)
- ✅ Billing services (Stripe)

## Why Dependency Injection?

### Without DI (Tightly Coupled)
```typescript
class AppointmentService {
  private notifier = new SMSService(); // Hardcoded!
  private billing = new StripeBillingService(); // Hardcoded!
  
  // Can't swap implementations or test easily
}
```

### With DI (Loosely Coupled)
```typescript
@Service()
class AppointmentService {
  constructor(
    @Inject() private notifier: NotificationService,
    @Inject() private billing: BillingService
  ) {}
  
  // Can swap implementations easily!
}
```

## Architecture

```
┌─────────────────────────────────────┐
│       TypeDI Container              │  ← Manages dependencies
├─────────────────────────────────────┤
│     AppointmentService              │  ← Business logic
│     (receives dependencies)         │
├─────────────────────────────────────┤
│   NotificationService Interface     │  ← Abstractions
│   BillingService Interface          │
├─────────────────────────────────────┤
│   Implementations:                  │  ← Concrete services
│   - SMSService                      │
│   - EmailService                    │
│   - StripeBillingService            │
└─────────────────────────────────────┘
```

## Project Structure

```
src/
├── app.ts                              # Main app with DI container
├── appointments/
│   └── AppointmentService.ts          # Business logic with DI
├── notifications/
│   ├── NotificationService.ts         # Interface
│   ├── SMSService.ts                  # SMS implementation
│   └── EmailService.ts                # Email implementation
└── billing/
    ├── BillingService.ts              # Interface
    └── StripeBillingService.ts        # Stripe implementation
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
| POST | `/appointments` | Book appointment | 200, 400 |

## Testing Examples

### Book Appointment
```bash
curl -X POST http://localhost:3000/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "patient": "alice@example.com",
    "time": "Monday 10am",
    "amount": 50
  }'
```

**Response (200):**
```json
{
  "status": "confirmed",
  "patient": "alice@example.com",
  "time": "Monday 10am",
  "amount": 50
}
```

**Console Output:**
```
Charged $50 to alice@example.com via Stripe
SMS sent to alice@example.com: Your appointment is booked for Monday 10am
```

## Swapping Implementations

### Switch from SMS to Email

In `src/appointments/AppointmentService.ts`:

```typescript
// Before (SMS)
@Inject(() => SMSService) private notifier: NotificationService

// After (Email)
@Inject(() => EmailService) private notifier: NotificationService
```

**No other code changes needed!**

### Using Container.set() for Runtime Swapping

```typescript
import { Container } from 'typedi';
import { EmailService } from './notifications/EmailService';

// Override at runtime
Container.set(NotificationService, new EmailService());

const service = Container.get(AppointmentService);
// Now uses EmailService instead of SMSService!
```

## Testing with Mocks

### Mock Services

```typescript
// test/mocks.ts
import { NotificationService } from '../src/notifications/NotificationService';
import { BillingService } from '../src/billing/BillingService';

export class MockNotifier implements NotificationService {
  messages: string[] = [];
  
  async send(to: string, message: string): Promise<void> {
    this.messages.push(`${to}: ${message}`);
  }
}

export class MockBilling implements BillingService {
  charges: Array<{ patient: string; amount: number }> = [];
  
  async charge(patient: string, amount: number): Promise<void> {
    this.charges.push({ patient, amount });
  }
}
```

### Test Example

```typescript
// test/AppointmentService.test.ts
import 'reflect-metadata';
import { Container } from 'typedi';
import { AppointmentService } from '../src/appointments/AppointmentService';
import { MockNotifier, MockBilling } from './mocks';

describe('AppointmentService', () => {
  let mockNotifier: MockNotifier;
  let mockBilling: MockBilling;

  beforeEach(() => {
    Container.reset(); // Clean slate for each test
    
    mockNotifier = new MockNotifier();
    mockBilling = new MockBilling();
    
    // Inject mocks
    Container.set('NotificationService', mockNotifier);
    Container.set('BillingService', mockBilling);
  });

  test('should charge and notify on booking', async () => {
    const service = Container.get(AppointmentService);
    
    await service.bookAppointment('bob@example.com', 'Tuesday 2pm', 75);
    
    // Verify billing
    expect(mockBilling.charges).toHaveLength(1);
    expect(mockBilling.charges[0]).toEqual({
      patient: 'bob@example.com',
      amount: 75
    });
    
    // Verify notification
    expect(mockNotifier.messages).toHaveLength(1);
    expect(mockNotifier.messages[0]).toContain('Tuesday 2pm');
  });
});
```

## Key Concepts Demonstrated

1. **Constructor Injection**: Dependencies passed via constructor
2. **@Service() Decorator**: Marks class as injectable
3. **@Inject() Decorator**: Specifies what to inject
4. **Interface-based Design**: Depend on abstractions
5. **IoC Container**: TypeDI manages object creation
6. **Swappable Implementations**: Change services without code changes
7. **Mock Testing**: Inject test doubles easily

## Benefits of This Architecture

- ✅ **Modularity**: Each service is independent
- ✅ **Testability**: Easy to inject mocks
- ✅ **Flexibility**: Swap implementations at runtime
- ✅ **Maintainability**: Clear dependencies
- ✅ **Scalability**: Add new services easily
- ✅ **Type Safety**: TypeScript ensures correctness

## Adding New Services

### 1. Define Interface
```typescript
export interface PaymentService {
  process(amount: number): Promise<void>;
}
```

### 2. Create Implementation
```typescript
@Service()
export class PayPalService implements PaymentService {
  async process(amount: number): Promise<void> {
    console.log(`Processing $${amount} via PayPal`);
  }
}
```

### 3. Inject into Service
```typescript
@Service()
export class AppointmentService {
  constructor(
    @Inject(() => PayPalService) private payment: PaymentService
  ) {}
}
```

**Done!** TypeDI handles the rest.

## Common Pitfalls Avoided

- ❌ Hardcoding dependencies
- ❌ Tight coupling between components
- ❌ Difficult testing
- ❌ Manual dependency wiring
- ❌ Inflexible architecture

## TypeDI Decorators

- **@Service()**: Marks class as injectable singleton
- **@Inject()**: Injects dependency
- **@InjectMany()**: Injects array of services
- **Container.get()**: Retrieves service from container
- **Container.set()**: Overrides service registration
- **Container.reset()**: Clears all registrations

## Challenge Completed

✅ **BillingService Interface**: Defined abstraction
✅ **StripeBillingService**: Concrete implementation
✅ **Injected into AppointmentService**: Via constructor
✅ **Charges on booking**: Business logic integrated
✅ **Testable with mocks**: Easy to verify behavior

## Next Steps

1. Add more notification types (Push, WhatsApp)
2. Add more billing providers (PayPal, Insurance)
3. Implement request-scoped containers
4. Add service lifecycle management
5. Create integration tests
