const {
  createCaseFromSymptoms,
  getCaseForPatient,
  listCasesForPatient,
  listOpenCasesForDoctor,
  getCaseByIdForDoctor,
} = require('./case.service');

async function createCase(req, res, next) {
  try {
    const patientId = req.user.id;
    const { symptomDescription, severity, duration, associatedSymptoms, onsetTime } = req.body;

    const { case: createdCase, mcp } = await createCaseFromSymptoms({
      patientId,
      symptoms: {
        symptomDescription,
        severity,
        duration,
        associatedSymptoms,
        onsetTime,
      },
    });

    return res.status(201).json({ case: createdCase, mcpId: mcp._id });
  } catch (err) {
    return next(err);
  }
}

async function getMyCase(req, res, next) {
  try {
    const patientId = req.user.id;
    const { caseId } = req.params;
    const result = await getCaseForPatient(caseId, patientId);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

async function listMyCases(req, res, next) {
  try {
    const patientId = req.user.id;
    const cases = await listCasesForPatient(patientId);
    return res.json(cases);
  } catch (err) {
    return next(err);
  }
}

async function listCasesForReview(req, res, next) {
  try {
    const cases = await listOpenCasesForDoctor();
    return res.json(cases);
  } catch (err) {
    return next(err);
  }
}

async function getCaseDetailForDoctor(req, res, next) {
  try {
    const { caseId } = req.params;
    const result = await getCaseByIdForDoctor(caseId);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createCase,
  getMyCase,
  listMyCases,
  listCasesForReview,
  getCaseDetailForDoctor,
};
