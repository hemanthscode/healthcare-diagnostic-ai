const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: true,
    },
    mcpId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MCPContext',
      required: true,
    },
    status: {
      type: String,
      enum: [
        'open',
        'triage',
        'diagnostics',
        'review',
        'prescription',
        'admission',
        'closed',
      ],
      default: 'open',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    assignedDoctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Case', caseSchema);
