const Doctor = require('./doctor.model');

async function getProfile(doctorId) {
  const doctor = await Doctor.findById(doctorId);
  if (!doctor) {
    const err = new Error('Doctor not found');
    err.statusCode = 404;
    throw err;
  }
  return doctor.toSafeObject();
}

async function updateProfile(doctorId, payload) {
  const doctor = await Doctor.findByIdAndUpdate(
    doctorId,
    { $set: payload },
    { new: true }
  );
  if (!doctor) {
    const err = new Error('Doctor not found');
    err.statusCode = 404;
    throw err;
  }
  return doctor.toSafeObject();
}

module.exports = {
  getProfile,
  updateProfile,
};
