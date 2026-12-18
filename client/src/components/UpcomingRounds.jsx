import React from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { formatDate } from '../utils/formatters';

const UpcomingRounds = ({ applications, onViewApplication, onViewAllSchedule }) => {
  const todayMidnight = new Date();
  todayMidnight.setUTCHours(0, 0, 0, 0);

  const upcomingEvents = [];

  applications.forEach((app) => {
    if (app.status === 'Rejected' || app.status === 'Selected') return;

    if (app.assessmentDate) {
      const dt = new Date(app.assessmentDate);
      if (!Number.isNaN(dt.getTime()) && dt >= todayMidnight) {
        upcomingEvents.push({
          id: `${app._id}-assessment`,
          type: 'Assessment',
          date: dt,
          rawDate: app.assessmentDate,
          application: app,
        });
      }
    }

    if (app.interviewDate) {
      const dt = new Date(app.interviewDate);
      if (!Number.isNaN(dt.getTime()) && dt >= todayMidnight) {
        upcomingEvents.push({
          id: `${app._id}-interview`,
          type: 'Interview',
          date: dt,
          rawDate: app.interviewDate,
          application: app,
        });
      }
    }
  });

  upcomingEvents.sort((a, b) => a.date - b.date);
  const topEvents = upcomingEvents.slice(0, 5);

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Upcoming Schedule</h2>
          <p className="card-subtitle">Next assessments and interview dates</p>
        </div>
        {onViewAllSchedule && (
          <button
            type="button"
            className="btn-link"
            onClick={onViewAllSchedule}
          >
            <span>View all</span>
            <ArrowRight size={14} />
          </button>
        )}
      </div>

      {topEvents.length === 0 ? (
        <div className="mini-empty">
          <Calendar size={28} />
          <p>No upcoming assessments or interviews scheduled.</p>
          <span className="muted">
            Add assessment or interview dates when creating or editing an application.
          </span>
        </div>
      ) : (
        <ul className="schedule-list">
          {topEvents.map((event) => (
            <li key={event.id} className="schedule-item">
              <button
                type="button"
                className="schedule-item-btn"
                onClick={() => onViewApplication(event.application)}
              >
                <div className="schedule-date-pill">
                  <Clock size={14} />
                  <span>{formatDate(event.rawDate)}</span>
                </div>
                <div className="schedule-info">
                  <div className="schedule-company">
                    {event.application.companyName}
                  </div>
                  <div className="schedule-role">
                    {event.application.jobRole}
                  </div>
                </div>
                <span
                  className={`round-tag ${
                    event.type === 'Interview'
                      ? 'round-interview'
                      : 'round-assessment'
                  }`}
                >
                  {event.type}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default UpcomingRounds;
