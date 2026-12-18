import React, { useCallback, useEffect, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import ApplicationModal from './components/ApplicationModal';
import ApplicationDetailModal from './components/ApplicationDetailModal';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import ToastContainer from './components/ToastContainer';
import DashboardPage from './pages/DashboardPage';
import ApplicationsPage from './pages/ApplicationsPage';
import SchedulePage from './pages/SchedulePage';
import {
  checkHealth,
  createApplication,
  deleteApplication,
  fetchApplications,
  fetchApplicationStats,
  parseApiError,
  updateApplication,
} from './services/api';

const DEFAULT_STATS = {
  totalApplications: 0,
  uniqueCompaniesCount: 0,
  appliedCompanies: 0,
  aptitudeCleared: 0,
  technicalRounds: 0,
  hrRounds: 0,
  selectedCompanies: 0,
  rejectedApplications: 0,
  averagePackageLPA: 0,
  highestPackageLPA: 0,
  selectionRate: 0,
  statusBreakdown: {},
};

const App = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Core data from MongoDB
  const [allApplications, setAllApplications] = useState([]);
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);

  // Connection & loading states
  const [dbConnected, setDbConnected] = useState(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isListLoading, setIsListLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [apiError, setApiError] = useState('');

  // Search, filter, sort, and view mode state
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [sortValue, setSortValue] = useState('applicationDate:desc');
  const [viewMode, setViewMode] = useState('table');

  // Modals & action states
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formServerErrors, setFormServerErrors] = useState({});

  const [viewingApplication, setViewingApplication] = useState(null);
  const [deletingApplication, setDeletingApplication] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((type, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Debounce search input before hitting the API
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch overview data (all applications + aggregated stats + health)
  const loadDashboardData = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setIsInitialLoading(true);
    setApiError('');

    try {
      const [appsRes, statsRes, healthRes] = await Promise.all([
        fetchApplications({ sortBy: 'applicationDate', order: 'desc' }),
        fetchApplicationStats(),
        checkHealth().catch(() => ({ database: 'disconnected' })),
      ]);

      setAllApplications(appsRes.data || []);
      setStats(statsRes.data || DEFAULT_STATS);
      setDbConnected(healthRes?.database === 'connected');
    } catch (error) {
      const parsed = parseApiError(error);
      setApiError(parsed.message);
      setDbConnected(false);
    } finally {
      setIsInitialLoading(false);
    }
  }, []);

  // Fetch filtered list for Applications page via backend query params
  const loadFilteredApplications = useCallback(async () => {
    setIsListLoading(true);
    try {
      const [sortBy, order] = sortValue.split(':');
      const res = await fetchApplications({
        search: debouncedSearch,
        status: statusFilter,
        jobType: jobTypeFilter,
        sortBy,
        order,
      });
      setFilteredApplications(res.data || []);
      setApiError('');
    } catch (error) {
      const parsed = parseApiError(error);
      setApiError(parsed.message);
      addToast('error', parsed.message);
    } finally {
      setIsListLoading(false);
    }
  }, [debouncedSearch, statusFilter, jobTypeFilter, sortValue, addToast]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  useEffect(() => {
    loadFilteredApplications();
  }, [loadFilteredApplications]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([
      loadDashboardData({ silent: true }),
      loadFilteredApplications(),
    ]);
    setIsRefreshing(false);
    addToast('success', 'Data synced with MongoDB.');
  };

  const handleOpenAddModal = () => {
    setEditingApplication(null);
    setFormServerErrors({});
    setFormModalOpen(true);
  };

  const handleOpenEditModal = (application) => {
    setEditingApplication(application);
    setFormServerErrors({});
    setFormModalOpen(true);
  };

  const handleFormSubmit = async (payload) => {
    setIsSubmitting(true);
    setFormServerErrors({});

    try {
      if (editingApplication?._id) {
        const res = await updateApplication(editingApplication._id, payload);
        addToast(
          'success',
          res.message || `${payload.companyName} updated successfully.`
        );
      } else {
        const res = await createApplication(payload);
        addToast(
          'success',
          res.message || `${payload.companyName} added successfully.`
        );
      }

      setFormModalOpen(false);
      setEditingApplication(null);
      await Promise.all([
        loadDashboardData({ silent: true }),
        loadFilteredApplications(),
      ]);
    } catch (error) {
      const parsed = parseApiError(error);
      if (parsed.errors && Object.keys(parsed.errors).length > 0) {
        setFormServerErrors(parsed.errors);
      }
      addToast('error', parsed.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async (id) => {
    setIsDeleting(true);
    try {
      const res = await deleteApplication(id);
      addToast('success', res.message || 'Application deleted.');
      setDeletingApplication(null);
      await Promise.all([
        loadDashboardData({ silent: true }),
        loadFilteredApplications(),
      ]);
    } catch (error) {
      const parsed = parseApiError(error);
      addToast('error', parsed.message);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleQuickFilter = (status) => {
    setStatusFilter(status || 'All');
    setActivePage('applications');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setDebouncedSearch('');
    setStatusFilter('All');
    setJobTypeFilter('All');
    setSortValue('applicationDate:desc');
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onOpenAddModal={handleOpenAddModal}
        totalCount={stats.totalApplications}
        dbConnected={dbConnected}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-area">
        <TopHeader
          activePage={activePage}
          onOpenSidebar={() => setSidebarOpen(true)}
          onOpenAddModal={handleOpenAddModal}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
        />

        <main className="main-content">
          {apiError && (
            <div className="error-banner" role="alert">
              <div className="error-banner-left">
                <AlertCircle size={18} />
                <div>
                  <strong>Connection / API Error:</strong> {apiError}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleRefresh}
              >
                <RefreshCw size={14} />
                <span>Retry</span>
              </button>
            </div>
          )}

          {activePage === 'dashboard' && (
            <DashboardPage
              applications={allApplications}
              stats={stats}
              isLoading={isInitialLoading}
              onQuickFilter={handleQuickFilter}
              onViewApplication={setViewingApplication}
              onEditApplication={handleOpenEditModal}
              onDeleteApplication={setDeletingApplication}
              onAddApplication={handleOpenAddModal}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'applications' && (
            <ApplicationsPage
              applications={filteredApplications}
              isLoading={isInitialLoading || isListLoading}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              jobTypeFilter={jobTypeFilter}
              onJobTypeChange={setJobTypeFilter}
              sortValue={sortValue}
              onSortChange={setSortValue}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              onClearFilters={handleClearFilters}
              onViewApplication={setViewingApplication}
              onEditApplication={handleOpenEditModal}
              onDeleteApplication={setDeletingApplication}
              onAddApplication={handleOpenAddModal}
            />
          )}

          {activePage === 'schedule' && (
            <SchedulePage
              applications={allApplications}
              onViewApplication={setViewingApplication}
              onEditApplication={handleOpenEditModal}
              onAddApplication={handleOpenAddModal}
            />
          )}
        </main>
      </div>

      <ApplicationModal
        isOpen={formModalOpen}
        initialData={editingApplication}
        onClose={() => {
          if (!isSubmitting) {
            setFormModalOpen(false);
            setEditingApplication(null);
          }
        }}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
        serverErrors={formServerErrors}
      />

      <ApplicationDetailModal
        application={viewingApplication}
        onClose={() => setViewingApplication(null)}
        onEdit={handleOpenEditModal}
        onDelete={setDeletingApplication}
      />

      <ConfirmDeleteModal
        application={deletingApplication}
        onClose={() => {
          if (!isDeleting) setDeletingApplication(null);
        }}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};

export default App;
