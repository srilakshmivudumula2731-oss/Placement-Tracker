import React from 'react';
import { ArrowRight } from 'lucide-react';
import StatsCards from '../components/StatsCards';
import PipelineStats from '../components/PipelineStats';
import UpcomingRounds from '../components/UpcomingRounds';
import ApplicationTable from '../components/ApplicationTable';
import EmptyState from '../components/EmptyState';
import { DashboardSkeleton } from '../components/LoadingState';

const DashboardPage = ({
  applications,
  stats,
  isLoading,
  onQuickFilter,
  onViewApplication,
  onEditApplication,
  onDeleteApplication,
  onAddApplication,
  onNavigate,
}) => {
  if (isLoading) {
    return <DashboardSkeleton />;
  }

  const recentApplications = applications.slice(0, 5);

  return (
    <div className="page-stack">
      <StatsCards stats={stats} onQuickFilter={onQuickFilter} />

      <div className="dashboard-split">
        <PipelineStats stats={stats} onSelectStatus={onQuickFilter} />
        <UpcomingRounds
          applications={applications}
          onViewApplication={onViewApplication}
          onViewAllSchedule={() => onNavigate('schedule')}
        />
      </div>

      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Recent Applications</h2>
            <p className="card-subtitle">
              Your latest campus placement submissions and round updates
            </p>
          </div>
          {applications.length > 0 && (
            <button
              type="button"
              className="btn-link"
              onClick={() => onNavigate('applications')}
            >
              <span>Manage all ({applications.length})</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>

        {recentApplications.length === 0 ? (
          <EmptyState onAddApplication={onAddApplication} />
        ) : (
          <ApplicationTable
            applications={recentApplications}
            onView={onViewApplication}
            onEdit={onEditApplication}
            onDelete={onDeleteApplication}
            compact
          />
        )}
      </section>
    </div>
  );
};

export default DashboardPage;
