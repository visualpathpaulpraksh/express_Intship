const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const logDischargeRequest = require('./middleware/logDischargeRequest');
const doctorSignoffCheck = require('./middleware/doctorSignoffCheck');
const pharmacyReview = require('./middleware/pharmacyReview');
const followupCheck = require('./middleware/followupCheck');
const insuranceApprovalCheck = require('./middleware/insuranceApprovalCheck');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(logDischargeRequest);

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CityCare Hospital Discharge API',
      version: '1.0.0',
      description: 'Hospital patient discharge system with middleware',
    },
    servers: [{ url: 'http://localhost:3000' }],
  },
  apis: ['./app.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.send('Welcome to CityCare General Hospital Discharge System');
});

/**
 * @swagger
 * /discharge:
 *   post:
 *     summary: Process patient discharge
 *     tags: [Discharge]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patientName
 *               - doctorSigned
 *               - pharmacyChecked
 *               - insuranceApproved
 *               - followupScheduled
 *             properties:
 *               patientName:
 *                 type: string
 *                 example: John Doe
 *               doctorSigned:
 *                 type: boolean
 *                 example: true
 *               pharmacyChecked:
 *                 type: boolean
 *                 example: true
 *               insuranceApproved:
 *                 type: boolean
 *                 example: true
 *               followupScheduled:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Discharge complete
 *       400:
 *         description: Missing required approval
 *       403:
 *         description: Insurance approval missing
 */
app.post(
  '/discharge',
  doctorSignoffCheck,
  pharmacyReview,
  insuranceApprovalCheck,
  followupCheck,
  (req, res) => {
    req.dischargeLog.push({ step: 'dischargeComplete', time: new Date().toISOString() });
    res.json({
      status: 'Discharge complete',
      patient: req.body.patientName,
      log: req.dischargeLog
    });
  }
);

app.use(errorHandler);

const port = 3000;
app.listen(port, () => {
  console.log(`Hospital system running at http://localhost:${port}`);
});
