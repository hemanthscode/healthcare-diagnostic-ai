const { getProfile, updateProfile } = require('./patient.service');

async function getMe(req, res, next) {
  try {
    const patientId = req.user.id;
    const profile = await getProfile(patientId);
    return res.json(profile);
  } catch (err) {
    return next(err);
  }
}

async function updateMe(req, res, next) {
  try {
    const patientId = req.user.id;
    const updated = await updateProfile(patientId, req.body);
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getMe,
  updateMe,
};
