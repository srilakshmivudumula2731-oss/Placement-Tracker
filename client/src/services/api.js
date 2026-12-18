import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extracts a human-friendly error message and optional field errors from an Axios failure.
 */
export const parseApiError = (error) => {
  if (error.response) {
    const { data, status } = error.response;
    return {
      status,
      message:
        data?.message ||
        `Request failed with status ${status}. Please try again.`,
      errors: data?.errors || {},
    };
  }

  if (error.request) {
    return {
      status: 0,
      message:
        'Unable to reach the server. Please verify the backend API and MongoDB are running.',
      errors: {},
    };
  }

  return {
    status: 0,
    message: error.message || 'An unexpected error occurred.',
    errors: {},
  };
};

/**
 * Fetch all placement applications with optional search, status, jobType, and sort params.
 */
export const fetchApplications = async (params = {}) => {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== 'All')
  );
  const response = await apiClient.get('/applications', { params: cleanParams });
  return response.data;
};

/**
 * Fetch aggregated placement statistics from MongoDB.
 */
export const fetchApplicationStats = async () => {
  const response = await apiClient.get('/applications/stats');
  return response.data;
};

/**
 * Fetch a single placement application by ID.
 */
export const fetchApplicationById = async (id) => {
  const response = await apiClient.get(`/applications/${id}`);
  return response.data;
};

/**
 * Create a new placement application.
 */
export const createApplication = async (payload) => {
  const response = await apiClient.post('/applications', payload);
  return response.data;
};

/**
 * Update an existing placement application by ID.
 */
export const updateApplication = async (id, payload) => {
  const response = await apiClient.put(`/applications/${id}`, payload);
  return response.data;
};

/**
 * Delete a placement application by ID.
 */
export const deleteApplication = async (id) => {
  const response = await apiClient.delete(`/applications/${id}`);
  return response.data;
};

/**
 * Check backend and MongoDB health status.
 */
export const checkHealth = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};

export default apiClient;
