import React from 'react';
import {
  LayoutDashboard,
  Briefcase,
  CalendarClock,
  GraduationCap,
  Plus,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'applications', label: 'Applications', icon: Briefcase },
  { id: 'schedule', label: 'Upcoming Rounds', icon: CalendarClock },
];

const Sidebar = ({
  activePage,
  onNavigate,
  onOpenAddModal,
  totalCount,
  dbConnected,
  isOpen,
  onClose,
}) => {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-icon" aria-hidden="true">
              <GraduationCap size={20} />
            </div>
            <div>
              <div className="brand-name">PlaceTrack</div>
              <div className="brand-tag">Campus Placement</div>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-cta">
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => {
              onOpenAddModal();
              onClose();
            }}
          >
            <Plus size={17} />
            <span>Add Application</span>
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary Navigation">
          <div className="nav-section-label">Workspace</div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.id === 'applications' && (
                  <span className="nav-badge">{totalCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="db-status-card">
            <div className="db-status-row">
              <span
                className={`status-dot ${
                  dbConnected === true
                    ? 'dot-online'
                    : dbConnected === false
                      ? 'dot-offline'
                      : 'dot-checking'
                }`}
              />
              <span className="db-status-text">
                {dbConnected === true
                  ? 'MongoDB Connected'
                  : dbConnected === false
                    ? 'Backend Disconnected'
                    : 'Checking API...'}
              </span>
            </div>
            <p className="db-status-sub">
              Persistent MERN storage synced via Express API
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
