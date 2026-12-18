
import React from 'react';
import ApplicationsToolbar from '../components/ApplicationsToolbar';
import ApplicationTable from '../components/ApplicationTable';
import ApplicationCards from '../components/ApplicationCards';
import EmptyState from '../components/EmptyState';
import { TableSkeleton } from '../components/LoadingState';

const ApplicationsPage = ({
  applications = [],
  isLoading,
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
  onClearFilters,
  onViewApplication,
  onEditApplication,
  onDeleteApplication,
  onAddApplication,
}) => {
  const hasFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'All' ||
    jobTypeFilter !== 'All';

  return (
    <div className="page-stack">

      {/* Page Header */}
      <div className="applications-header">
        <div>
          <h2>Applications</h2>
          <p>Manage and track all placement applications.</p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onAddApplication}
        >
          + Add Applicant
        </button>
      </div>

      {/* Search and Filters */}
      <ApplicationsToolbar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        statusFilter={statusFilter}
        onStatusChange={onStatusChange}
        jobTypeFilter={jobTypeFilter}
        onJobTypeChange={onJobTypeChange}
        sortValue={sortValue}
        onSortChange={onSortChange}
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        totalResults={applications.length}
        onClearFilters={onClearFilters}
      />

      {/* Applications List */}
      {isLoading ? (
        <TableSkeleton />
      ) : applications.length === 0 ? (
        <div className="card">
          <EmptyState
            hasFilters={hasFilters}
            onAddApplication={onAddApplication}
            onClearFilters={onClearFilters}
          />
        </div>
      ) : viewMode === 'cards' ? (
        <ApplicationCards
          applications={applications}
          onView={onViewApplication}
          onEdit={onEditApplication}
          onDelete={onDeleteApplication}
        />
      ) : (
        <div className="card card-flush">
          <ApplicationTable
            applications={applications}
            onView={onViewApplication}
            onEdit={onEditApplication}
            onDelete={onDeleteApplication}
          />
        </div>
      )}

    </div>
  );
};

export default ApplicationsPage;
