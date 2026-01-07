const Joi = require('joi');

const registerSchema = Joi.object({
  role: Joi.string().valid('patient', 'doctor').default('patient'),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(64).required(),
  firstName: Joi.string().min(1).max(50).required(),
  lastName: Joi.string().min(1).max(50).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(64).required(),
});

module.exports = {
  registerSchema,
  loginSchema,
};
