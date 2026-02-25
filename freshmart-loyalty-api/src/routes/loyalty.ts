import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate';
import { ApiError, InsufficientPointsError, CustomerNotFoundError } from '../middleware/errors';

const router = Router();

interface LoyaltyMember {
  customerId: string;
  name: string;
  points: number;
}

let members: LoyaltyMember[] = [
  { customerId: '550e8400-e29b-41d4-a716-446655440000', name: 'Sarah', points: 500 },
  { customerId: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', name: 'John', points: 300 }
];

const RedeemSchema = z.object({
  customerId: z.string().uuid(),
  points: z.number().int().positive()
});

const TransferSchema = z.object({
  fromCustomerId: z.string().uuid(),
  toCustomerId: z.string().uuid(),
  points: z.number().int().positive()
});

router.post('/redeem', validate(RedeemSchema), (req: Request, res: Response) => {
  const { customerId, points } = req.body;
  
  const member = members.find(m => m.customerId === customerId);
  if (!member) {
    throw new CustomerNotFoundError();
  }
  
  if (member.points < points) {
    throw new InsufficientPointsError();
  }
  
  member.points -= points;
  
  res.json({
    status: 'success',
    data: {
      customerId,
      remainingPoints: member.points
    }
  });
});

router.post('/transfer', validate(TransferSchema), (req: Request, res: Response) => {
  const { fromCustomerId, toCustomerId, points } = req.body;
  
  const sender = members.find(m => m.customerId === fromCustomerId);
  const receiver = members.find(m => m.customerId === toCustomerId);
  
  if (!sender) {
    throw new ApiError(404, 'Sender not found');
  }
  
  if (!receiver) {
    throw new ApiError(404, 'Receiver not found');
  }
  
  if (sender.points < points) {
    throw new InsufficientPointsError();
  }
  
  sender.points -= points;
  receiver.points += points;
  
  res.json({
    status: 'success',
    data: {
      from: { customerId: fromCustomerId, remainingPoints: sender.points },
      to: { customerId: toCustomerId, newBalance: receiver.points }
    }
  });
});

router.get('/balance/:customerId', (req: Request, res: Response) => {
  const member = members.find(m => m.customerId === req.params.customerId);
  if (!member) {
    throw new CustomerNotFoundError();
  }
  
  res.json({
    status: 'success',
    data: {
      customerId: member.customerId,
      name: member.name,
      points: member.points
    }
  });
});

export default router;
