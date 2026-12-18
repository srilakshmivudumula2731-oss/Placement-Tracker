import React from 'react';
import {
  Calendar,
  Briefcase,
  IndianRupee,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react';
import { STATUS_META } from '../utils/constants';
import {
  formatDate,
  formatPackage,
  getCompanyInitials,
} from '../utils/formatters';

const ApplicationCards = ({ applications, onView, onEdit, onDelete }) => {
  return (
    <div className="app-cards-grid">
      {applications.map((app) => {
        const statusMeta = STATUS_META[app.status] || STATUS_META.Applied;
        return (
          <article key={app._id} className="app-card">
            <div className="app-card-head">
              <div className="company-cell">
                <div className="company-avatar" aria-hidden="true">
                  {getCompanyInitials(app.companyName)}
                </div>
                <div>
                  <h3 className="app-card-company">{app.companyName}</h3>
                  <p className="app-card-role">{app.jobRole}</p>
                </div>
              </div>
              <span className={`status-badge ${statusMeta.badgeClass}`}>
                {app.status}
              </span>
            </div>

            <div className="app-card-meta">
              <div className="meta-item">
                <Briefcase size={14} />
                <span>{app.jobType}</span>
              </div>
              <div className="meta-item">
                <IndianRupee size={14} />
                <span className="font-medium">
                  {formatPackage(app.packageLPA)}
                </span>
              </div>
              <div className="meta-item">
                <Calendar size={14} />
                <span>Applied {formatDate(app.applicationDate)}</span>
              </div>
            </div>

            {(app.assessmentDate || app.interviewDate) && (
              <div className="app-card-dates">
                {app.assessmentDate && (
                  <span className="date-pill">
                    OA: {formatDate(app.assessmentDate)}
                  </span>
                )}
                {app.interviewDate && (
                  <span className="date-pill date-pill-purple">
                    Interview: {formatDate(app.interviewDate)}
                  </span>
                )}
              </div>
            )}

            {app.notes && (
              <p className="app-card-notes" title={app.notes}>
                {app.notes}
              </p>
            )}

            <div className="app-card-footer">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onView(app)}
              >
                <Eye size={14} />
                <span>Details</span>
              </button>
              <div className="row-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onEdit(app)}
                >
                  <Pencil size={14} />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm"
                  onClick={() => onDelete(app)}
                  aria-label={`Delete ${app.companyName}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default ApplicationCards;
