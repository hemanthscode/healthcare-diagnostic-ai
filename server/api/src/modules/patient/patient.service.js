const Patient = require('./patient.model');

async function getProfile(patientId) {
  const patient = await Patient.findById(patientId);
  if (!patient) {
    const err = new Error('Patient not found');
    err.statusCode = 404;
    throw err;
  }
  return patient.toSafeObject();
}

async function updateProfile(patientId, payload) {
  const patient = await Patient.findByIdAndUpdate(
    patientId,
    { $set: payload },
    { new: true }
  );
  if (!patient) {
    const err = new Error('Patient not found');
    err.statusCode = 404;
    throw err;
  }
  return patient.toSafeObject();
}

module.exports = {
  getProfile,
  updateProfile,
};
