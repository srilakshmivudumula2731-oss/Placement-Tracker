import React from 'react';
import { TrendingUp } from 'lucide-react';
import { APPLICATION_STATUSES, STATUS_META } from '../utils/constants';
import { formatPackage } from '../utils/formatters';

const PipelineStats = ({ stats, onSelectStatus }) => {
  const total = stats.totalApplications || 0;
  const activePipeline =
    (stats.appliedCompanies || 0) +
    (stats.aptitudeCleared || 0) +
    (stats.technicalRounds || 0) +
    (stats.hrRounds || 0);

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Application Statistics</h2>
          <p className="card-subtitle">
            Stage-by-stage breakdown across your placement funnel
          </p>
        </div>
        <span className="pill-accent">
          <TrendingUp size={14} />
          <span>{activePipeline} Active</span>
        </span>
      </div>

      <div className="kpi-strip">
        <div className="kpi-box">
          <span className="kpi-label">Avg Package</span>
          <strong className="kpi-val">
            {total > 0 ? formatPackage(stats.averagePackageLPA) : '—'}
          </strong>
        </div>
        <div className="kpi-box">
          <span className="kpi-label">Highest Package</span>
          <strong className="kpi-val">
            {total > 0 ? formatPackage(stats.highestPackageLPA) : '—'}
          </strong>
        </div>
        <div className="kpi-box">
          <span className="kpi-label">Selection Rate</span>
          <strong className="kpi-val">{stats.selectionRate || 0}%</strong>
        </div>
      </div>

      <div className="pipeline-bars">
        {APPLICATION_STATUSES.map((status) => {
          const count = stats.statusBreakdown?.[status] || 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          const meta = STATUS_META[status];

          return (
            <button
              key={status}
              type="button"
              className="pipeline-row"
              onClick={() => onSelectStatus && onSelectStatus(status)}
            >
              <div className="pipeline-row-head">
                <span className="pipeline-status-name">
                  <span
                    className="pipeline-dot"
                    style={{ backgroundColor: meta.color }}
                  />
                  {status}
                </span>
                <span className="pipeline-counts">
                  <strong>{count}</strong>
                  <span className="muted"> ({pct}%)</span>
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: meta.color,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default PipelineStats;
