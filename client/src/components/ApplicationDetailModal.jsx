import React from 'react';
import {
  X,
  Briefcase,
  Calendar,
  IndianRupee,
  FileText,
  Pencil,
  Trash2,
} from 'lucide-react';
import { STATUS_META } from '../utils/constants';
import {
  formatDate,
  formatPackage,
  getCompanyInitials,
} from '../utils/formatters';

const ApplicationDetailModal = ({ application, onClose, onEdit, onDelete }) => {
  if (!application) return null;

  const statusMeta = STATUS_META[application.status] || STATUS_META.Applied;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel modal-md">
        <div className="modal-header">
          <div className="company-cell">
            <div className="company-avatar company-avatar-lg" aria-hidden="true">
              {getCompanyInitials(application.companyName)}
            </div>
            <div>
              <h2 id="detail-modal-title" className="modal-title">
                {application.companyName}
              </h2>
              <p className="modal-subtitle">{application.jobRole}</p>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-status-banner">
            <span className="detail-status-label">Current Stage</span>
            <span className={`status-badge ${statusMeta.badgeClass}`}>
              {application.status}
            </span>
          </div>

          <div className="detail-grid">
            <div className="detail-box">
              <div className="detail-box-label">
                <Briefcase size={14} />
                <span>Job Type</span>
              </div>
              <div className="detail-box-value">{application.jobType}</div>
            </div>

            <div className="detail-box">
              <div className="detail-box-label">
                <IndianRupee size={14} />
                <span>Package</span>
              </div>
              <div className="detail-box-value">
                {formatPackage(application.packageLPA)}
              </div>
            </div>

            <div className="detail-box">
              <div className="detail-box-label">
                <Calendar size={14} />
                <span>Applied Date</span>
              </div>
              <div className="detail-box-value">
                {formatDate(application.applicationDate)}
              </div>
            </div>

            <div className="detail-box">
              <div className="detail-box-label">
                <Calendar size={14} />
                <span>Assessment Date</span>
              </div>
              <div className="detail-box-value">
                {formatDate(application.assessmentDate)}
              </div>
            </div>

            <div className="detail-box">
              <div className="detail-box-label">
                <Calendar size={14} />
                <span>Interview Date</span>
              </div>
              <div className="detail-box-value">
                {formatDate(application.interviewDate)}
              </div>
            </div>

            <div className="detail-box">
              <div className="detail-box-label">
                <Calendar size={14} />
                <span>Last Updated</span>
              </div>
              <div className="detail-box-value">
                {formatDate(application.updatedAt || application.createdAt)}
              </div>
            </div>
          </div>

          <div className="detail-notes-block">
            <div className="detail-box-label">
              <FileText size={14} />
              <span>Notes & Preparation</span>
            </div>
            <p className="detail-notes-text">
              {application.notes?.trim()
                ? application.notes
                : 'No notes added for this application yet.'}
            </p>
          </div>
        </div>

        <div className="modal-footer modal-footer-between">
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => {
              onClose();
              onDelete(application);
            }}
          >
            <Trash2 size={15} />
            <span>Delete</span>
          </button>

          <div className="row-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose();
                onEdit(application);
              }}
            >
              <Pencil size={15} />
              <span>Edit Application</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetailModal;
