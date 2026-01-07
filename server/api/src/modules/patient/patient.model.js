const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const patientSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },

    dateOfBirth: Date,
    gender: { type: String, enum: ['male', 'female', 'other', 'unknown'], default: 'unknown' },

    phone: String,
    address: String,

    medicalHistory: [
      {
        condition: String,
        diagnosedAt: Date,
        status: { type: String, enum: ['active', 'resolved', 'unknown'], default: 'active' },
      },
    ],
    allergies: [
      {
        name: String,
        reaction: String,
        severity: { type: String, enum: ['mild', 'moderate', 'severe'] },
      },
    ],
    currentMedications: [
      {
        name: String,
        dose: String,
        frequency: String,
        startedAt: Date,
      },
    ],

    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

patientSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  // eslint-disable-next-line no-param-reassign
  this.password = await bcrypt.hash(this.password, salt);
  return next();
});

patientSchema.methods.comparePassword = function compare(password) {
  return bcrypt.compare(password, this.password);
};

patientSchema.methods.toSafeObject = function toSafeObject() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('Patient', patientSchema);
