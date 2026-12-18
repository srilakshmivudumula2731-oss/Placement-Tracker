import React from 'react';
import { FolderOpen, Plus, RotateCcw } from 'lucide-react';

const EmptyState = ({
  hasFilters = false,
  onAddApplication,
  onClearFilters,
}) => {
  return (
    <div className="empty-state">
      <div className="empty-icon-wrap" aria-hidden="true">
        <FolderOpen size={28} />
      </div>
      <h3 className="empty-title">
        {hasFilters
          ? 'No matching placement applications'
          : 'No placement applications yet'}
      </h3>
      <p className="empty-description">
        {hasFilters
          ? 'Try adjusting your search query, status filter, or job type selection.'
          : 'Start tracking your campus drives, online assessments, interviews, and offers in one place.'}
      </p>
      <div className="empty-actions">
        {hasFilters ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearFilters}
          >
            <RotateCcw size={15} />
            <span>Reset Filters</span>
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onAddApplication}
          >
            <Plus size={16} />
            <span>Add First Application</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
