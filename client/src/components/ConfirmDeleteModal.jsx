import React from 'react';
import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';

const ConfirmDeleteModal = ({
  application,
  onClose,
  onConfirm,
  isDeleting,
}) => {
  if (!application) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isDeleting) onClose();
      }}
    >
      <div className="modal-panel modal-sm">
        <div className="modal-header">
          <div className="delete-header-title">
            <span className="danger-icon-wrap">
              <AlertTriangle size={18} />
            </span>
            <h2 id="delete-modal-title" className="modal-title">
              Delete Application
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            disabled={isDeleting}
            aria-label="Close confirmation"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p className="confirm-text">
            Are you sure you want to permanently remove your application for{' '}
            <strong>{application.companyName}</strong> ({application.jobRole})?
          </p>
          <p className="confirm-subtext">
            This action will delete the record from MongoDB and cannot be undone.
          </p>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onConfirm(application._id)}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <>
                <Loader2 size={15} className="spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 size={15} />
                <span>Delete Application</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
