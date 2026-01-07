const jwt = require('jsonwebtoken');
const Patient = require('../patient/patient.model');
const Doctor = require('../doctor/doctor.model');

function signToken(id, role) {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function register(req, res, next) {
  try {
    const { role, email, password, firstName, lastName } = req.body;

    const Model = role === 'doctor' ? Doctor : Patient;

    const existing = await Model.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const user = await Model.create({
      email,
      password,
      firstName,
      lastName,
    });

    const token = signToken(user._id, role);

    return res.status(201).json({
      token,
      user: {
        id: user._id,
        role,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    let user = await Patient.findOne({ email }).select('+password');
    let role = 'patient';

    if (!user) {
      user = await Doctor.findOne({ email }).select('+password');
      role = 'doctor';
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken(user._id, role);

    return res.json({
      token,
      user: {
        id: user._id,
        role,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  register,
  login,
};
