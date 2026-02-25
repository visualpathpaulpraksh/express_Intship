import 'reflect-metadata';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { Container } from 'typedi';
import { AppointmentService } from './appointments/AppointmentService';

const app = express();
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Sunrise Clinic API',
      version: '1.0.0',
      description: 'Appointment system with Dependency Injection',
    },
    servers: [{ url: 'http://localhost:3000' }],
  },
  apis: ['./src/app.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.send('Welcome to Sunrise Family Clinic Appointment System');
});

/**
 * @swagger
 * /appointments:
 *   post:
 *     summary: Book appointment
 *     tags: [Appointments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patient
 *               - time
 *               - amount
 *             properties:
 *               patient:
 *                 type: string
 *                 example: alice@example.com
 *               time:
 *                 type: string
 *                 example: Monday 10am
 *               amount:
 *                 type: number
 *                 example: 50
 *     responses:
 *       200:
 *         description: Appointment confirmed
 *       400:
 *         description: Error booking appointment
 */
app.post('/appointments', async (req, res) => {
  try {
    const { patient, time, amount } = req.body;
    const appointmentService = Container.get(AppointmentService);
    const result = await appointmentService.bookAppointment(patient, time, amount);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

const port = 3000;
app.listen(port, () => {
  console.log(`Clinic system running at http://localhost:${port}`);
});
