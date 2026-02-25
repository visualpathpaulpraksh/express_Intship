const errorHandler = (err, req, res, next) => {
  console.error('Discharge log:', req.dischargeLog);
  res.status(500).json({ error: err.message || 'Internal server error' });
};

module.exports = errorHandler;
