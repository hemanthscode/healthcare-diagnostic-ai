const express = require('express');
const Joi = require('joi');
const { auth } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const {
  createCase,
  getMyCase,
  listMyCases,
  listCasesForReview,
  getCaseDetailForDoctor,
} = require('./case.controller');

const router = express.Router();

const createCaseSchema = Joi.object({
  symptomDescription: Joi.string().min(5).max(2000).required(),
  severity: Joi.number().integer().min(1).max(10).required(),
  duration: Joi.string().max(100).required(),
  onsetTime: Joi.date().optional(),
  associatedSymptoms: Joi.array().items(Joi.string()).default([]),
});

// PATIENT: create new case from symptoms
router.post('/', auth(true), validateBody(createCaseSchema), createCase);

// PATIENT: list own cases
router.get('/me', auth(true), listMyCases);

// PATIENT: get single case + MCP snapshot
router.get('/:caseId', auth(true), getMyCase);

// DOCTOR: list all open cases
router.get('/', auth(true), listCasesForReview);

// DOCTOR: case + MCP detail
router.get('/doctor/:caseId', auth(true), getCaseDetailForDoctor);

module.exports = router;
