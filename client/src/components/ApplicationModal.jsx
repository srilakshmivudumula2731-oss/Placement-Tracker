import React, { useEffect, useState } from 'react';
import { X, Save, Loader2 } from 'lucide-react';
import { APPLICATION_STATUSES, JOB_TYPES } from '../utils/constants';
import {
  getTodayInputValue,
  toDateInputValue,
  validateApplicationForm,
} from '../utils/formatters';

const buildInitialForm = (initialData) => {
  if (initialData) {
    return {
      companyName: initialData.companyName || '',
      jobRole: initialData.jobRole || '',
      applicationDate: toDateInputValue(initialData.applicationDate),
      jobType: initialData.jobType || 'Full-Time',
      packageLPA:
        initialData.packageLPA !== undefined && initialData.packageLPA !== null
          ? String(initialData.packageLPA)
          : '',
      assessmentDate: toDateInputValue(initialData.assessmentDate),
      interviewDate: toDateInputValue(initialData.interviewDate),
      status: initialData.status || 'Applied',
      notes: initialData.notes || '',
    };
  }

  return {
    companyName: '',
    jobRole: '',
    applicationDate: getTodayInputValue(),
    jobType: 'Full-Time',
    packageLPA: '',
    assessmentDate: '',
    interviewDate: '',
    status: 'Applied',
    notes: '',
  };
};

const ApplicationModal = ({
  isOpen,
  initialData,
  onClose,
  onSubmit,
  isSubmitting,
  serverErrors = {},
}) => {
  const [formData, setFormData] = useState(() => buildInitialForm(initialData));
  const [errors, setErrors] = useState({});

  const isEditMode = Boolean(initialData?._id);

  useEffect(() => {
    if (isOpen) {
      setFormData(buildInitialForm(initialData));
      setErrors({});
    }
  }, [isOpen, initialData]);

  useEffect(() => {
    if (serverErrors && Object.keys(serverErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...serverErrors }));
    }
  }, [serverErrors]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateApplicationForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      companyName: formData.companyName.trim(),
      jobRole: formData.jobRole.trim(),
      applicationDate: formData.applicationDate,
      jobType: formData.jobType,
      packageLPA: Number(formData.packageLPA),
      assessmentDate: formData.assessmentDate || null,
      interviewDate: formData.interviewDate || null,
      status: formData.status,
      notes: formData.notes.trim(),
    });
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div className="modal-panel modal-lg">
        <div className="modal-header">
          <div>
            <h2 id="application-modal-title" className="modal-title">
              {isEditMode ? 'Edit Application' : 'Add Placement Application'}
            </h2>
            <p className="modal-subtitle">
              {isEditMode
                ? `Update details and round progress for ${initialData.companyName}`
                : 'Log a new company drive, role, package, and interview milestones.'}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="companyName" className="form-label">
                  Company Name <span className="req">*</span>
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  className={`form-input ${errors.companyName ? 'input-error' : ''}`}
                  placeholder="e.g., Atlassian, TCS Digital, Razorpay"
                  value={formData.companyName}
                  onChange={handleChange}
                  maxLength={120}
                  autoFocus
                />
                {errors.companyName && (
                  <span className="error-text">{errors.companyName}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="jobRole" className="form-label">
                  Job Role <span className="req">*</span>
                </label>
                <input
                  id="jobRole"
                  name="jobRole"
                  type="text"
                  className={`form-input ${errors.jobRole ? 'input-error' : ''}`}
                  placeholder="e.g., Software Development Engineer"
                  value={formData.jobRole}
                  onChange={handleChange}
                  maxLength={120}
                />
                {errors.jobRole && (
                  <span className="error-text">{errors.jobRole}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="applicationDate" className="form-label">
                  Application Date <span className="req">*</span>
                </label>
                <input
                  id="applicationDate"
                  name="applicationDate"
                  type="date"
                  className={`form-input ${errors.applicationDate ? 'input-error' : ''}`}
                  value={formData.applicationDate}
                  onChange={handleChange}
                />
                {errors.applicationDate && (
                  <span className="error-text">{errors.applicationDate}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="jobType" className="form-label">
                  Job Type <span className="req">*</span>
                </label>
                <select
                  id="jobType"
                  name="jobType"
                  className={`form-input ${errors.jobType ? 'input-error' : ''}`}
                  value={formData.jobType}
                  onChange={handleChange}
                >
                  {JOB_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.jobType && (
                  <span className="error-text">{errors.jobType}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="packageLPA" className="form-label">
                  Package (LPA) <span className="req">*</span>
                </label>
                <input
                  id="packageLPA"
                  name="packageLPA"
                  type="number"
                  step="0.1"
                  min="0"
                  max="500"
                  className={`form-input ${errors.packageLPA ? 'input-error' : ''}`}
                  placeholder="e.g., 14.5"
                  value={formData.packageLPA}
                  onChange={handleChange}
                />
                {errors.packageLPA && (
                  <span className="error-text">{errors.packageLPA}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="status" className="form-label">
                  Application Status <span className="req">*</span>
                </label>
                <select
                  id="status"
                  name="status"
                  className={`form-input ${errors.status ? 'input-error' : ''}`}
                  value={formData.status}
                  onChange={handleChange}
                >
                  {APPLICATION_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                {errors.status && (
                  <span className="error-text">{errors.status}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="assessmentDate" className="form-label">
                  Assessment Date
                </label>
                <input
                  id="assessmentDate"
                  name="assessmentDate"
                  type="date"
                  className={`form-input ${errors.assessmentDate ? 'input-error' : ''}`}
                  value={formData.assessmentDate}
                  onChange={handleChange}
                />
                {errors.assessmentDate && (
                  <span className="error-text">{errors.assessmentDate}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="interviewDate" className="form-label">
                  Interview Date
                </label>
                <input
                  id="interviewDate"
                  name="interviewDate"
                  type="date"
                  className={`form-input ${errors.interviewDate ? 'input-error' : ''}`}
                  value={formData.interviewDate}
                  onChange={handleChange}
                />
                {errors.interviewDate && (
                  <span className="error-text">{errors.interviewDate}</span>
                )}
              </div>
            </div>

            <div className="form-group form-group-full">
              <div className="label-row">
                <label htmlFor="notes" className="form-label">
                  Notes
                </label>
                <span className="char-count">{formData.notes.length}/1000</span>
              </div>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                className={`form-input form-textarea ${errors.notes ? 'input-error' : ''}`}
                placeholder="Add test platform links, DSA topics asked, interviewer feedback, or referral notes..."
                value={formData.notes}
                onChange={handleChange}
                maxLength={1000}
              />
              {errors.notes && (
                <span className="error-text">{errors.notes}</span>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="spin" />
                  <span>{isEditMode ? 'Updating...' : 'Saving...'}</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>{isEditMode ? 'Update Application' : 'Save Application'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationModal;
