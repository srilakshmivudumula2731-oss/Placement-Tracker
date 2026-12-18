import { APPLICATION_STATUSES, JOB_TYPES } from './constants';

/**
 * Formats an ISO date string into a readable date (e.g., "15 Sep 2026").
 * Uses UTC timezone so date-only fields do not shift across local timezones.
 */
export const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

/**
 * Converts an ISO date string or Date into "YYYY-MM-DD" for HTML date inputs.
 */
export const toDateInputValue = (value) => {
  if (!value) return '';
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value.slice(0, 10);
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
};

/**
 * Returns today's date in "YYYY-MM-DD" format.
 */
export const getTodayInputValue = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Formats compensation in LPA cleanly.
 */
export const formatPackage = (packageLPA) => {
  const num = Number(packageLPA);
  if (!Number.isFinite(num)) return '—';
  return `${Number.isInteger(num) ? num : num.toFixed(1)} LPA`;
};

/**
 * Extracts 1-2 uppercase initials from a company name for clean avatar badges.
 */
export const getCompanyInitials = (companyName = '') => {
  const words = companyName.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
};

/**
 * Client-side form validation matching the Express/Mongoose validation rules.
 */
export const validateApplicationForm = (form) => {
  const errors = {};

  if (!form.companyName || !form.companyName.trim()) {
    errors.companyName = 'Company name is required.';
  } else if (form.companyName.trim().length > 120) {
    errors.companyName = 'Company name cannot exceed 120 characters.';
  }

  if (!form.jobRole || !form.jobRole.trim()) {
    errors.jobRole = 'Job role is required.';
  } else if (form.jobRole.trim().length > 120) {
    errors.jobRole = 'Job role cannot exceed 120 characters.';
  }

  if (!form.applicationDate) {
    errors.applicationDate = 'Application date is required.';
  }

  if (!form.jobType || !JOB_TYPES.includes(form.jobType)) {
    errors.jobType = 'Please select a valid job type.';
  }

  const pkg = Number(form.packageLPA);
  if (form.packageLPA === '' || form.packageLPA === null || !Number.isFinite(pkg)) {
    errors.packageLPA = 'Package (LPA) must be a valid number.';
  } else if (pkg < 0 || pkg > 500) {
    errors.packageLPA = 'Package (LPA) must be between 0 and 500.';
  }

  if (!form.status || !APPLICATION_STATUSES.includes(form.status)) {
    errors.status = 'Please select a valid status.';
  }

  if (form.notes && form.notes.length > 1000) {
    errors.notes = 'Notes cannot exceed 1000 characters.';
  }

  return errors;
};
