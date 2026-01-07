const mongoose = require('mongoose');

const medicationSchema = new mongoose.Schema(
  {
    name: String,
    dose: String,
    frequency: String,
    route: String,
  },
  { _id: false }
);

const prescriptionSchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Case',
      required: true,
    },
    mcpId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MCPContext',
      required: true,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: true,
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: true,
    },
    medications: [medicationSchema],
    notes: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Prescription', prescriptionSchema);
