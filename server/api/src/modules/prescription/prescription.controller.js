const { createPrescription, getPrescriptionByCase } = require('./prescription.service');

async function create(req, res, next) {
  try {
    const doctorId = req.user.id;
    const { caseId } = req.params;
    const { medications, notes } = req.body;

    const presc = await createPrescription({
      caseId,
      doctorId,
      medications,
      notes,
    });

    return res.status(201).json(presc);
  } catch (err) {
    return next(err);
  }
}

async function getByCase(req, res, next) {
  try {
    const { caseId } = req.params;
    const presc = await getPrescriptionByCase(caseId);
    if (!presc) {
      return res.status(404).json({ message: 'Prescription not found' });
    }
    return res.json(presc);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  create,
  getByCase,
};
