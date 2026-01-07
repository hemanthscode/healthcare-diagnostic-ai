const express = require('express');

const authRoutes = require('../modules/auth/auth.routes');
const patientRoutes = require('../modules/patient/patient.routes');
const doctorRoutes = require('../modules/doctor/doctor.routes');
const caseRoutes = require('../modules/case/case.routes');
const prescriptionRoutes = require('../modules/prescription/prescription.routes');
const triageRoutes = require('../modules/triage/triage.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/patients', patientRoutes);
router.use('/doctors', doctorRoutes);
router.use('/cases', caseRoutes);
router.use('/prescriptions', prescriptionRoutes);
router.use('/triage', triageRoutes);

module.exports = router;
