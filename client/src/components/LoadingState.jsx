import React from 'react';

export const DashboardSkeleton = () => (
  <div className="skeleton-stack" aria-busy="true" aria-label="Loading dashboard">
    <div className="stats-grid">
      {[1, 2, 3, 4, 5].map((n) => (
        <div key={n} className="skeleton-card" />
      ))}
    </div>
    <div className="dashboard-split">
      <div className="skeleton-panel" />
      <div className="skeleton-panel" />
    </div>
  </div>
);

export const TableSkeleton = () => (
  <div className="card skeleton-table" aria-busy="true" aria-label="Loading applications">
    {[1, 2, 3, 4, 5].map((n) => (
      <div key={n} className="skeleton-row" />
    ))}
  </div>
);
