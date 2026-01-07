const Prescription = require('./prescription.model');
const { updatePrescription } = require('../mcp/mcp.service');
const Case = require('../case/case.model');

async function createPrescription({ caseId, doctorId, medications, notes }) {
  const c = await Case.findById(caseId);
  if (!c) {
    const err = new Error('Case not found');
    err.statusCode = 404;
    throw err;
  }

  const prescription = await Prescription.create({
    caseId,
    mcpId: c.mcpId,
    doctorId,
    patientId: c.patientId,
    medications,
    notes,
  });

  await updatePrescription(
    c.mcpId,
    { medications },
    doctorId
  );

  return prescription;
}

async function getPrescriptionByCase(caseId) {
  const presc = await Prescription.findOne({ caseId });
  return presc;
}

module.exports = {
  createPrescription,
  getPrescriptionByCase,
};
