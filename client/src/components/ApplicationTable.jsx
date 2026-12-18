import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { STATUS_META } from '../utils/constants';
import {
  formatDate,
  formatPackage,
  getCompanyInitials,
} from '../utils/formatters';

const ApplicationTable = ({
  applications,
  onView,
  onEdit,
  onDelete,
  compact = false,
}) => {
  return (
    <div className="table-wrapper">
      <table className="app-table">
        <thead>
          <tr>
            <th>Company & Role</th>
            <th>Job Type</th>
            <th>Package</th>
            <th>Applied On</th>
            {!compact && <th>Assessment</th>}
            {!compact && <th>Interview</th>}
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => {
            const statusMeta = STATUS_META[app.status] || STATUS_META.Applied;
            return (
              <tr key={app._id}>
                <td>
                  <div className="company-cell">
                    <div className="company-avatar" aria-hidden="true">
                      {getCompanyInitials(app.companyName)}
                    </div>
                    <div>
                      <button
                        type="button"
                        className="company-name-btn"
                        onClick={() => onView(app)}
                      >
                        {app.companyName}
                      </button>
                      <div className="job-role-sub">{app.jobRole}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="job-type-pill">{app.jobType}</span>
                </td>
                <td className="tabular-num font-medium">
                  {formatPackage(app.packageLPA)}
                </td>
                <td className="tabular-num muted">
                  {formatDate(app.applicationDate)}
                </td>
                {!compact && (
                  <td className="tabular-num muted">
                    {formatDate(app.assessmentDate)}
                  </td>
                )}
                {!compact && (
                  <td className="tabular-num muted">
                    {formatDate(app.interviewDate)}
                  </td>
                )}
                <td>
                  <span className={`status-badge ${statusMeta.badgeClass}`}>
                    {app.status}
                  </span>
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="action-btn"
                      onClick={() => onView(app)}
                      title="View details"
                      aria-label={`View ${app.companyName}`}
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      className="action-btn"
                      onClick={() => onEdit(app)}
                      title="Edit application"
                      aria-label={`Edit ${app.companyName}`}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      className="action-btn action-btn-danger"
                      onClick={() => onDelete(app)}
                      title="Delete application"
                      aria-label={`Delete ${app.companyName}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;
