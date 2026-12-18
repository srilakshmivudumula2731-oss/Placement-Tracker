import React from 'react';
import { Menu, Plus, RefreshCw } from 'lucide-react';

const PAGE_TITLES = {
  dashboard: {
    title: 'Placement Dashboard',
    subtitle: 'Track your campus recruitment pipeline, rounds, and offers.',
  },
  applications: {
    title: 'Applications',
    subtitle: 'Search, filter, edit, and manage all company applications.',
  },
  schedule: {
    title: 'Assessments & Interviews',
    subtitle: 'Stay prepared for upcoming online assessments and interview rounds.',
  },
};

const TopHeader = ({
  activePage,
  onOpenSidebar,
  onOpenAddModal,
  onRefresh,
  isRefreshing,
}) => {
  const meta = PAGE_TITLES[activePage] || PAGE_TITLES.dashboard;

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="icon-btn mobile-only"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="page-title">{meta.title}</h1>
          <p className="page-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Refresh data from MongoDB"
        >
          <RefreshCw size={16} className={isRefreshing ? 'spin' : ''} />
          <span className="hide-sm">Refresh</span>
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onOpenAddModal}
        >
          <Plus size={17} />
          <span>Add Application</span>
        </button>
      </div>
    </header>
  );
};

export default TopHeader;
