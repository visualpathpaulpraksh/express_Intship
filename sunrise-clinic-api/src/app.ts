import 'reflect-metadata';
import express from 'express';
import { Container } from 'typedi';
import { AppointmentService } from './appointments/AppointmentService';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to Sunrise Family Clinic Appointment System');
});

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
