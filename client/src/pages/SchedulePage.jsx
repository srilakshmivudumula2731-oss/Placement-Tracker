import React from 'react';
import { Calendar, Clock, Pencil, Eye } from 'lucide-react';
import { STATUS_META } from '../utils/constants';
import { formatDate, formatPackage } from '../utils/formatters';
import EmptyState from '../components/EmptyState';

const SchedulePage = ({
  applications,
  onViewApplication,
  onEditApplication,
  onAddApplication,
}) => {
  const todayMidnight = new Date();
  todayMidnight.setUTCHours(0, 0, 0, 0);

  const events = [];
  applications.forEach((app) => {
    if (app.assessmentDate) {
      const dt = new Date(app.assessmentDate);
      if (!Number.isNaN(dt.getTime())) {
        events.push({
          id: `${app._id}-assessment`,
          roundType: 'Assessment',
          date: dt,
          rawDate: app.assessmentDate,
          isUpcoming: dt >= todayMidnight,
          application: app,
        });
      }
    }
    if (app.interviewDate) {
      const dt = new Date(app.interviewDate);
      if (!Number.isNaN(dt.getTime())) {
        events.push({
          id: `${app._id}-interview`,
          roundType: 'Interview',
          date: dt,
          rawDate: app.interviewDate,
          isUpcoming: dt >= todayMidnight,
          application: app,
        });
      }
    }
  });

  const upcoming = events
    .filter((e) => e.isUpcoming)
    .sort((a, b) => a.date - b.date);
  const past = events
    .filter((e) => !e.isUpcoming)
    .sort((a, b) => b.date - a.date);

  if (events.length === 0) {
    return (
      <div className="card">
        <EmptyState onAddApplication={onAddApplication} />
      </div>
    );
  }

  const renderEventList = (items, emptyMsg) => {
    if (items.length === 0) {
      return (
        <div className="mini-empty">
          <Calendar size={24} />
          <p>{emptyMsg}</p>
        </div>
      );
    }

    return (
      <div className="timeline-list">
        {items.map((event) => {
          const { application } = event;
          const statusMeta =
            STATUS_META[application.status] || STATUS_META.Applied;

          return (
            <div key={event.id} className="timeline-card">
              <div className="timeline-left">
                <div className="schedule-date-pill">
                  <Clock size={14} />
                  <span>{formatDate(event.rawDate)}</span>
                </div>
                <span
                  className={`round-tag ${
                    event.roundType === 'Interview'
                      ? 'round-interview'
                      : 'round-assessment'
                  }`}
                >
                  {event.roundType}
                </span>
              </div>

              <div className="timeline-body">
                <div className="timeline-company">{application.companyName}</div>
                <div className="timeline-role">
                  {application.jobRole} · {formatPackage(application.packageLPA)}
                </div>
                {application.notes && (
                  <p className="timeline-notes">{application.notes}</p>
                )}
              </div>

              <div className="timeline-right">
                <span className={`status-badge ${statusMeta.badgeClass}`}>
                  {application.status}
                </span>
                <div className="row-actions">
                  <button
                    type="button"
                    className="action-btn"
                    onClick={() => onViewApplication(application)}
                    title="View details"
                  >
                    <Eye size={15} />
                  </button>
                  <button
                    type="button"
                    className="action-btn"
                    onClick={() => onEditApplication(application)}
                    title="Edit dates or status"
                  >
                    <Pencil size={15} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="page-stack">
      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Upcoming Rounds ({upcoming.length})</h2>
            <p className="card-subtitle">
              Scheduled online assessments and interviews from today onward
            </p>
          </div>
        </div>
        {renderEventList(upcoming, 'No upcoming rounds scheduled.')}
      </section>

      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Past Rounds ({past.length})</h2>
            <p className="card-subtitle">
              Previously completed assessment and interview dates
            </p>
          </div>
        </div>
        {renderEventList(past, 'No past rounds recorded yet.')}
      </section>
    </div>
  );
};

export default SchedulePage;
