const Case = require('./case.model');
const MCPContext = require('../mcp/mcp.model');
const { createInitialContext } = require('../mcp/mcp.service');
const Patient = require('../patient/patient.model');

async function createCaseFromSymptoms({ patientId, symptoms }) {
  const patient = await Patient.findById(patientId);
  if (!patient) {
    const err = new Error('Patient not found');
    err.statusCode = 404;
    throw err;
  }

  const patientSnapshot = {
    name: `${patient.firstName} ${patient.lastName}`,
    age: null,
    gender: patient.gender || 'unknown',
    medicalHistory: (patient.medicalHistory || []).map((m) => m.condition),
    allergies: (patient.allergies || []).map((a) => a.name),
  };

  const mcp = await createInitialContext({
    patientId,
    symptoms,
    patientSnapshot,
    actorId: patientId.toString(),
  });

  const priority = symptoms.severity >= 8 ? 'critical' : symptoms.severity >= 5 ? 'high' : 'medium';

  const newCase = await Case.create({
    patientId,
    mcpId: mcp._id,
    status: 'triage',
    priority,
    createdBy: patientId,
  });

  return { case: newCase, mcp };
}

async function getCaseForPatient(caseId, patientId) {
  const c = await Case.findOne({ _id: caseId, patientId });
  if (!c) {
    const err = new Error('Case not found');
    err.statusCode = 404;
    throw err;
  }
  const mcp = await MCPContext.findById(c.mcpId);
  return { case: c, mcp };
}

async function listCasesForPatient(patientId) {
  const cases = await Case.find({ patientId }).sort({ createdAt: -1 });
  return cases;
}

async function listOpenCasesForDoctor() {
  const cases = await Case.find({ status: { $ne: 'closed' } })
    .populate('patientId', 'firstName lastName')
    .sort({ createdAt: -1 });
  return cases;
}

async function getCaseByIdForDoctor(caseId) {
  const c = await Case.findById(caseId)
    .populate('patientId', 'firstName lastName')
    .populate('assignedDoctor', 'firstName lastName');
  if (!c) {
    const err = new Error('Case not found');
    err.statusCode = 404;
    throw err;
  }
  const mcp = await MCPContext.findById(c.mcpId);
  return { case: c, mcp };
}

async function updateStatusFromMcp(mcp) {
  const c = await Case.findOne({ mcpId: mcp._id });
  if (!c) return null;
  c.status = mcp.status === 'initial' ? 'open' : mcp.status;
  await c.save();
  return c;
}

module.exports = {
  createCaseFromSymptoms,
  getCaseForPatient,
  listCasesForPatient,
  listOpenCasesForDoctor,
  getCaseByIdForDoctor,
  updateStatusFromMcp,
};
