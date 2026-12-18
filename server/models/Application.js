const mongoose = require('mongoose');

const APPLICATION_STATUSES = [
  'Applied',
  'Aptitude Cleared',
  'Technical Round',
  'HR Round',
  'Selected',
  'Rejected',
];

const JOB_TYPES = [
  'Full-Time',
  'Internship',
  'PPO',
  'Internship + Full-Time',
  'Contract',
];

/**
 * Mongoose schema representing a student's campus placement application.
 */
const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      minlength: [1, 'Company name cannot be empty'],
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
      minlength: [1, 'Job role cannot be empty'],
      maxlength: [120, 'Job role cannot exceed 120 characters'],
    },
    applicationDate: {
      type: Date,
      required: [true, 'Application date is required'],
    },
    jobType: {
      type: String,
      required: [true, 'Job type is required'],
      enum: {
        values: JOB_TYPES,
        message: `Job type must be one of: ${JOB_TYPES.join(', ')}`,
      },
      default: 'Full-Time',
    },
    packageLPA: {
      type: Number,
      required: [true, 'Package (LPA) is required'],
      min: [0, 'Package (LPA) cannot be negative'],
      max: [500, 'Package (LPA) cannot exceed 500 LPA'],
    },
    assessmentDate: {
      type: Date,
      default: null,
    },
    interviewDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      required: [true, 'Application status is required'],
      enum: {
        values: APPLICATION_STATUSES,
        message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}`,
      },
      default: 'Applied',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

applicationSchema.index({ companyName: 1 });
applicationSchema.index({ status: 1 });
applicationSchema.index({ applicationDate: -1 });

const Application = mongoose.model('Application', applicationSchema);

module.exports = {
  Application,
  APPLICATION_STATUSES,
  JOB_TYPES,
};
