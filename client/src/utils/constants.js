export const APPLICATION_STATUSES = [
  'Applied',
  'Aptitude Cleared',
  'Technical Round',
  'HR Round',
  'Selected',
  'Rejected',
];

export const JOB_TYPES = [
  'Full-Time',
  'Internship',
  'PPO',
  'Internship + Full-Time',
  'Contract',
];

export const STATUS_META = {
  Applied: {
    badgeClass: 'badge-applied',
    color: '#2563eb',
    bg: '#eff6ff',
    description: 'Application submitted',
  },
  'Aptitude Cleared': {
    badgeClass: 'badge-aptitude',
    color: '#7c3aed',
    bg: '#f5f3ff',
    description: 'Online assessment cleared',
  },
  'Technical Round': {
    badgeClass: 'badge-technical',
    color: '#4f46e5',
    bg: '#eef2ff',
    description: 'Coding / system design rounds',
  },
  'HR Round': {
    badgeClass: 'badge-hr',
    color: '#0891b2',
    bg: '#ecfeff',
    description: 'Final behavioral / HR discussion',
  },
  Selected: {
    badgeClass: 'badge-selected',
    color: '#059669',
    bg: '#ecfdf5',
    description: 'Offer received',
  },
  Rejected: {
    badgeClass: 'badge-rejected',
    color: '#dc2626',
    bg: '#fef2f2',
    description: 'Process concluded',
  },
};

export const SORT_OPTIONS = [
  { value: 'applicationDate:desc', label: 'Newest Applied' },
  { value: 'applicationDate:asc', label: 'Oldest Applied' },
  { value: 'packageLPA:desc', label: 'Highest Package (LPA)' },
  { value: 'packageLPA:asc', label: 'Lowest Package (LPA)' },
  { value: 'companyName:asc', label: 'Company (A–Z)' },
];
