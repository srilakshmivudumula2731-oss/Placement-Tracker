const mongoose = require('mongoose');
const { APPLICATION_STATUSES, JOB_TYPES } = require('../models/Application');

/**
 * Checks whether a value parses into a valid Date instance.
 */
const isValidDate = (value) => {
  if (value === null || value === undefined || value === '') return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
};

/**
 * Normalizes optional date fields so empty strings become null.
 */
const parseOptionalDate = (value) => {
  if (value === null || value === undefined || value === '') {
    return { valid: true, value: null };
  }
  if (!isValidDate(value)) {
    return { valid: false, value: null };
  }
  return { valid: true, value: new Date(value) };
};

/**
 * Validates MongoDB ObjectId route parameters before hitting the database.
 */
const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid application ID format.',
    });
  }
  return next();
};

/**
 * Validates and sanitizes incoming application payloads for POST and PUT requests.
 */
const validateApplicationInput = (req, res, next) => {
  const body = req.body || {};
  const errors = {};

  const companyName =
    typeof body.companyName === 'string' ? body.companyName.trim() : '';
  const jobRole =
    typeof body.jobRole === 'string' ? body.jobRole.trim() : '';
  const jobType =
    typeof body.jobType === 'string' ? body.jobType.trim() : '';
  const status =
    typeof body.status === 'string' ? body.status.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';

  if (!companyName) {
    errors.companyName = 'Company name is required.';
  } else if (companyName.length > 120) {
    errors.companyName = 'Company name cannot exceed 120 characters.';
  }

  if (!jobRole) {
    errors.jobRole = 'Job role is required.';
  } else if (jobRole.length > 120) {
    errors.jobRole = 'Job role cannot exceed 120 characters.';
  }

  if (!isValidDate(body.applicationDate)) {
    errors.applicationDate = 'A valid application date is required.';
  }

  if (!jobType) {
    errors.jobType = 'Job type is required.';
  } else if (!JOB_TYPES.includes(jobType)) {
    errors.jobType = `Job type must be one of: ${JOB_TYPES.join(', ')}.`;
  }

  const parsedPackage = Number(body.packageLPA);
  if (
    body.packageLPA === '' ||
    body.packageLPA === null ||
    body.packageLPA === undefined ||
    !Number.isFinite(parsedPackage)
  ) {
    errors.packageLPA = 'Package (LPA) must be a valid number.';
  } else if (parsedPackage < 0 || parsedPackage > 500) {
    errors.packageLPA = 'Package (LPA) must be between 0 and 500.';
  }

  const assessmentResult = parseOptionalDate(body.assessmentDate);
  if (!assessmentResult.valid) {
    errors.assessmentDate = 'Assessment date must be a valid date.';
  }

  const interviewResult = parseOptionalDate(body.interviewDate);
  if (!interviewResult.valid) {
    errors.interviewDate = 'Interview date must be a valid date.';
  }

  if (!status) {
    errors.status = 'Application status is required.';
  } else if (!APPLICATION_STATUSES.includes(status)) {
    errors.status = `Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`;
  }

  if (notes.length > 1000) {
    errors.notes = 'Notes cannot exceed 1000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please fix the highlighted validation errors.',
      errors,
    });
  }

  req.sanitizedApplication = {
    companyName,
    jobRole,
    applicationDate: new Date(body.applicationDate),
    jobType,
    packageLPA: Number(parsedPackage.toFixed(2)),
    assessmentDate: assessmentResult.value,
    interviewDate: interviewResult.value,
    status,
    notes,
  };

  return next();
};

module.exports = {
  validateObjectId,
  validateApplicationInput,
};
