import express from 'express';
import loyaltyRouter from './routes/loyalty';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to FreshMart Loyalty API');
});

app.use('/loyalty', loyaltyRouter);

app.use(errorHandler);

const port = 3000;
app.listen(port, () => {
  console.log(`FreshMart Loyalty API running at http://localhost:${port}`);
});
