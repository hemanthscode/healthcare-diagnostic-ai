const { getProfile, updateProfile } = require('./doctor.service');

async function getMe(req, res, next) {
  try {
    const doctorId = req.user.id;
    const profile = await getProfile(doctorId);
    return res.json(profile);
  } catch (err) {
    return next(err);
  }
}

async function updateMe(req, res, next) {
  try {
    const doctorId = req.user.id;
    const updated = await updateProfile(doctorId, req.body);
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getMe,
  updateMe,
};
