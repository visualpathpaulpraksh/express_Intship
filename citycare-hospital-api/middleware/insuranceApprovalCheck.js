const insuranceApprovalCheck = (req, res, next) => {
  if (!req.body.insuranceApproved) {
    return res.status(403).json({ error: 'Insurance approval required before discharge.' });
  }
  req.dischargeLog.push({ step: 'insuranceApproval', time: new Date().toISOString() });
  next();
};

module.exports = insuranceApprovalCheck;
