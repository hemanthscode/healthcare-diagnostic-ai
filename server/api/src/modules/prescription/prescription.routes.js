const express = require('express');
const Joi = require('joi');
const { auth } = require('../../middlewares/auth.middleware');
const { validateBody } = require('../../middlewares/validate.middleware');
const { create, getByCase } = require('./prescription.controller');

const router = express.Router();

// Only basic validation for MVP
const prescriptionSchema = Joi.object({
  medications: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().required(),
        dose: Joi.string().required(),
        frequency: Joi.string().required(),
        route: Joi.string().required(),
      })
    )
    .min(1)
    .required(),
  notes: Joi.string().allow('').optional(),
});

// DOCTOR: create prescription for a case
router.post('/:caseId', auth(true), validateBody(prescriptionSchema), create);

// ANY: get prescription by case (patient or doctor)
router.get('/:caseId', auth(true), getByCase);

module.exports = router;
