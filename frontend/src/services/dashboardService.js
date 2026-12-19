import api from './api.js';

export async function fetchDashboardStats() {
  const { data } = await api.get('/dashboard/stats');
  return data.stats;
}

export async function fetchUpcomingTasks(limit = 8) {
  const { data } = await api.get('/dashboard/upcoming', { params: { limit } });
  return data.tasks;
}
