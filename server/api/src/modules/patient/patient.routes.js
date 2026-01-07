const express = require('express');
const { auth } = require('../../middlewares/auth.middleware');

const { getMe, updateMe } = require('./patient.controller');

const router = express.Router();

// /api/patients/me
router.get('/me', auth(true), getMe);
router.put('/me', auth(true), updateMe);

module.exports = router;
