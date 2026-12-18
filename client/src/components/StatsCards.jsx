import React from 'react';
import {
  Briefcase,
  Send,
  Code2,
  Award,
  XCircle,
} from 'lucide-react';

const StatsCards = ({ stats, onQuickFilter }) => {
  const cards = [
    {
      key: 'total',
      label: 'Total Applications',
      value: stats.totalApplications,
      sub: `${stats.uniqueCompaniesCount || 0} unique companies`,
      icon: Briefcase,
      tone: 'tone-indigo',
      filterStatus: 'All',
    },
    {
      key: 'applied',
      label: 'Applied Companies',
      value: stats.appliedCompanies,
      sub: 'Awaiting shortlisting',
      icon: Send,
      tone: 'tone-blue',
      filterStatus: 'Applied',
    },
    {
      key: 'technical',
      label: 'Technical Rounds',
      value: stats.technicalRounds,
      sub: `${stats.aptitudeCleared || 0} aptitude · ${stats.hrRounds || 0} HR`,
      icon: Code2,
      tone: 'tone-purple',
      filterStatus: 'Technical Round',
    },
    {
      key: 'selected',
      label: 'Selected Companies',
      value: stats.selectedCompanies,
      sub: `${stats.selectionRate || 0}% selection rate`,
      icon: Award,
      tone: 'tone-green',
      filterStatus: 'Selected',
    },
    {
      key: 'rejected',
      label: 'Rejected Applications',
      value: stats.rejectedApplications,
      sub: 'Closed applications',
      icon: XCircle,
      tone: 'tone-red',
      filterStatus: 'Rejected',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Placement Summary Metrics">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <button
            key={card.key}
            type="button"
            className={`stat-card ${card.tone}`}
            onClick={() => onQuickFilter && onQuickFilter(card.filterStatus)}
            title={`View ${card.label}`}
          >
            <div className="stat-card-top">
              <span className="stat-label">{card.label}</span>
              <span className="stat-icon-wrap">
                <Icon size={18} />
              </span>
            </div>
            <div className="stat-value">{card.value}</div>
            <div className="stat-sub">{card.sub}</div>
          </button>
        );
      })}
    </section>
  );
};

export default StatsCards;
