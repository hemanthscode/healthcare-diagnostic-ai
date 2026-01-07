const express = require('express');
const { auth } = require('../../middlewares/auth.middleware');

const { getMe, updateMe } = require('./doctor.controller');

const router = express.Router();

// /api/doctors/me
router.get('/me', auth(true), getMe);
router.put('/me', auth(true), updateMe);

module.exports = router;
