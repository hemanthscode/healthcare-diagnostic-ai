const mongoose = require('mongoose');

const triageQuestionSchema = new mongoose.Schema(
  {
    question: String,
    answer: String,
    askedAt: Date,
  },
  { _id: false }
);

const differentialDiagnosisSchema = new mongoose.Schema(
  {
    diagnosis: String,
    probability: Number,
    reasoning: String,
    guidelines: String,
  },
  { _id: false }
);

const medicationSchema = new mongoose.Schema(
  {
    name: String,
    dose: String,
    frequency: String,
    route: String,
  },
  { _id: false }
);

const auditEntrySchema = new mongoose.Schema(
  {
    action: String,
    actorId: String,
    actorRole: String,
    timestamp: { type: Date, default: Date.now },
    details: mongoose.Schema.Types.Mixed,
  },
  { _id: false }
);

const mcpSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: true,
    },

    status: {
      type: String,
      enum: [
        'initial',
        'triage',
        'diagnostics',
        'review',
        'prescription',
        'admission',
        'closed',
      ],
      default: 'initial',
    },

    patientData: {
      name: String,
      age: Number,
      gender: String,
      medicalHistory: [String],
      allergies: [String],
    },

    symptoms: {
      reported: String,
      onsetTime: Date,
      severity: Number,
      duration: String,
      associatedSymptoms: [String],
      triageQuestions: [triageQuestionSchema],
    },

    diagnostics: {
      labs: {
        status: String,
        summary: String,
        abnormalities: [String],
        raw: mongoose.Schema.Types.Mixed,
        updatedAt: Date,
      },
      xray: {
        status: String,
        findings: String,
        confidence: Number,
        updatedAt: Date,
      },
      ecg: {
        status: String,
        findings: String,
        updatedAt: Date,
      },
    },

    ragAnalysis: {
      differentialDiagnoses: [differentialDiagnosisSchema],
      recommendations: String,
      updatedAt: Date,
    },

    doctorReview: {
      doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
      approvedDiagnosis: String,
      clinicalNotes: String,
      reviewedAt: Date,
    },

    prescription: {
      medications: [medicationSchema],
      prescribedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
      prescribedAt: Date,
    },

    admission: {
      status: { type: String, enum: ['none', 'admitted', 'discharged'], default: 'none' },
      department: String,
      bedNumber: String,
      admissionTime: Date,
      dischargeTime: Date,
    },

    auditTrail: [auditEntrySchema],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('MCPContext', mcpSchema);
