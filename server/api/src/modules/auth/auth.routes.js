const express = require('express');
const { validateBody } = require('../../middlewares/validate.middleware');
const { registerSchema, loginSchema } = require('./auth.validators');
const { register, login } = require('./auth.controller');

const router = express.Router();

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);

module.exports = router;
