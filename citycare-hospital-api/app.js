const express = require('express');
const logDischargeRequest = require('./middleware/logDischargeRequest');
const doctorSignoffCheck = require('./middleware/doctorSignoffCheck');
const pharmacyReview = require('./middleware/pharmacyReview');
const followupCheck = require('./middleware/followupCheck');
const insuranceApprovalCheck = require('./middleware/insuranceApprovalCheck');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use(logDischargeRequest);

app.get('/', (req, res) => {
  res.send('Welcome to CityCare General Hospital Discharge System');
});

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
