const express = require('express');
const Joi = require('joi');
const { auth } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { getQuestions, submitAnswer, getInitial } = require('./triage.controller');

const router = express.Router();

const answerSchema = Joi.object({
  question: Joi.string().required(),
  answer: Joi.string().required(),
});

// Get generic triage question set
router.get('/questions', auth(true), getInitial);

// Get triage state for a specific MCP
router.get('/:mcpId', auth(true), getQuestions);

// Submit answer to a question for specific MCP
router.post('/:mcpId/answer', auth(true), validateBody(answerSchema), submitAnswer);

module.exports = router;
