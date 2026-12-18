import React from 'react';
import {
  Search,
  X,
  LayoutGrid,
  Table2,
  SlidersHorizontal,
} from 'lucide-react';
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  SORT_OPTIONS,
} from '../utils/constants';

const ApplicationsToolbar = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  jobTypeFilter,
  onJobTypeChange,
  sortValue,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalResults,
  onClearFilters,
}) => {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'All' ||
    jobTypeFilter !== 'All';

  return (
    <div className="toolbar-card">
      <div className="toolbar-top">
        <div className="search-box">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by company name or job role..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search companies by name or role"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="toolbar-controls">
          <div className="select-wrap">
            <SlidersHorizontal size={15} className="select-icon" />
            <select
              className="select-control"
              value={jobTypeFilter}
              onChange={(e) => onJobTypeChange(e.target.value)}
              aria-label="Filter by job type"
            >
              <option value="All">All Job Types</option>
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <select
            className="select-control"
            value={sortValue}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort applications"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="view-toggle" role="group" aria-label="Layout view">
            <button
              type="button"
              className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => onViewModeChange('table')}
              title="Table View"
              aria-label="Table View"
            >
              <Table2 size={16} />
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === 'cards' ? 'active' : ''}`}
              onClick={() => onViewModeChange('cards')}
              title="Card View"
              aria-label="Card View"
            >
              <LayoutGrid size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="toolbar-bottom">
        <div className="status-chips" role="tablist" aria-label="Filter by status">
          <button
            type="button"
            className={`chip ${statusFilter === 'All' ? 'chip-active' : ''}`}
            onClick={() => onStatusChange('All')}
          >
            All
          </button>
          {APPLICATION_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              className={`chip ${statusFilter === status ? 'chip-active' : ''}`}
              onClick={() => onStatusChange(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="toolbar-meta">
          <span className="result-count">
            Showing <strong>{totalResults}</strong>{' '}
            {totalResults === 1 ? 'application' : 'applications'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className="btn-link"
              onClick={onClearFilters}
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationsToolbar;
