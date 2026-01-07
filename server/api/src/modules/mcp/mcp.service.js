const MCPContext = require('./mcp.model');
const { addAuditEntry } = require('./mcp.utils');

async function createInitialContext({ patientId, symptoms, patientSnapshot, actorId }) {
  const mcp = new MCPContext({
    patientId,
    status: 'triage',
    patientData: patientSnapshot,
    symptoms: {
      reported: symptoms.symptomDescription,
      onsetTime: symptoms.onsetTime,
      severity: symptoms.severity,
      duration: symptoms.duration,
      associatedSymptoms: symptoms.associatedSymptoms || [],
      triageQuestions: [],
    },
  });

  addAuditEntry(mcp, {
    action: 'MCP_CREATED',
    actorId,
    actorRole: 'patient',
    details: { symptoms },
  });

  await mcp.save();
  return mcp;
}

async function appendTriageQuestion(mcpId, { question, answer, actorId }) {
  const mcp = await MCPContext.findById(mcpId);
  if (!mcp) {
    const err = new Error('MCP context not found');
    err.statusCode = 404;
    throw err;
  }

  mcp.symptoms.triageQuestions.push({
    question,
    answer,
    askedAt: new Date(),
  });

  addAuditEntry(mcp, {
    action: 'TRIAGE_ANSWERED',
    actorId,
    actorRole: 'patient',
    details: { question, answer },
  });

  mcp.status = 'triage';
  await mcp.save();
  return mcp;
}

async function updateDiagnostics(mcpId, diagnosticsPayload, actorId, actorRole) {
  const mcp = await MCPContext.findById(mcpId);
  if (!mcp) {
    const err = new Error('MCP context not found');
    err.statusCode = 404;
    throw err;
  }

  if (diagnosticsPayload.labs) {
    mcp.diagnostics.labs = {
      ...mcp.diagnostics.labs,
      ...diagnosticsPayload.labs,
      updatedAt: new Date(),
    };
  }

  if (diagnosticsPayload.xray) {
    mcp.diagnostics.xray = {
      ...mcp.diagnostics.xray,
      ...diagnosticsPayload.xray,
      updatedAt: new Date(),
    };
  }

  if (diagnosticsPayload.ecg) {
    mcp.diagnostics.ecg = {
      ...mcp.diagnostics.ecg,
      ...diagnosticsPayload.ecg,
      updatedAt: new Date(),
    };
  }

  mcp.status = 'diagnostics';

  addAuditEntry(mcp, {
    action: 'DIAGNOSTICS_UPDATED',
    actorId,
    actorRole,
    details: diagnosticsPayload,
  });

  await mcp.save();
  return mcp;
}

async function updateRagAnalysis(mcpId, ragPayload, actorId, actorRole) {
  const mcp = await MCPContext.findById(mcpId);
  if (!mcp) {
    const err = new Error('MCP context not found');
    err.statusCode = 404;
    throw err;
  }

  mcp.ragAnalysis = {
    ...ragPayload,
    updatedAt: new Date(),
  };

  mcp.status = 'review';

  addAuditEntry(mcp, {
    action: 'RAG_UPDATED',
    actorId,
    actorRole,
    details: ragPayload,
  });

  await mcp.save();
  return mcp;
}

async function updateDoctorReview(mcpId, reviewPayload, doctorId) {
  const mcp = await MCPContext.findById(mcpId);
  if (!mcp) {
    const err = new Error('MCP context not found');
    err.statusCode = 404;
    throw err;
  }

  mcp.doctorReview = {
    doctorId,
    approvedDiagnosis: reviewPayload.approvedDiagnosis,
    clinicalNotes: reviewPayload.clinicalNotes,
    reviewedAt: new Date(),
  };

  mcp.status = 'prescription';

  addAuditEntry(mcp, {
    action: 'DOCTOR_REVIEWED',
    actorId: doctorId,
    actorRole: 'doctor',
    details: reviewPayload,
  });

  await mcp.save();
  return mcp;
}

async function updatePrescription(mcpId, prescriptionPayload, doctorId) {
  const mcp = await MCPContext.findById(mcpId);
  if (!mcp) {
    const err = new Error('MCP context not found');
    err.statusCode = 404;
    throw err;
  }

  mcp.prescription = {
    medications: prescriptionPayload.medications,
    prescribedBy: doctorId,
    prescribedAt: new Date(),
  };

  mcp.status = 'admission';

  addAuditEntry(mcp, {
    action: 'PRESCRIPTION_ADDED',
    actorId: doctorId,
    actorRole: 'doctor',
    details: prescriptionPayload,
  });

  await mcp.save();
  return mcp;
}

async function updateAdmission(mcpId, admissionPayload, doctorId) {
  const mcp = await MCPContext.findById(mcpId);
  if (!mcp) {
    const err = new Error('MCP context not found');
    err.statusCode = 404;
    throw err;
  }

  mcp.admission = {
    ...mcp.admission,
    ...admissionPayload,
  };

  if (admissionPayload.status === 'discharged') {
    mcp.status = 'closed';
  }

  addAuditEntry(mcp, {
    action: 'ADMISSION_UPDATED',
    actorId: doctorId,
    actorRole: 'doctor',
    details: admissionPayload,
  });

  await mcp.save();
  return mcp;
}

async function getContextById(mcpId) {
  const mcp = await MCPContext.findById(mcpId);
  if (!mcp) {
    const err = new Error('MCP context not found');
    err.statusCode = 404;
    throw err;
  }
  return mcp;
}

module.exports = {
  createInitialContext,
  appendTriageQuestion,
  updateDiagnostics,
  updateRagAnalysis,
  updateDoctorReview,
  updatePrescription,
  updateAdmission,
  getContextById,
};
