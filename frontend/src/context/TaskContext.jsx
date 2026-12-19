import { useCallback, useState } from 'react';
import * as taskService from '../services/taskService.js';
import * as dashboardService from '../services/dashboardService.js';
import { TaskContext } from './contexts.js';

const DEFAULT_FILTERS = {
  search: '',
  status: 'All',
  priority: 'All',
  sort: 'deadline_asc',
  overdueOnly: false,
};

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [upcomingTasks, setUpcomingTasks] = useState([]);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [loadingStats, setLoadingStats] = useState(false);

  const loadTasks = useCallback(async (overrideFilters) => {
    setLoadingTasks(true);
    try {
      const activeFilters = overrideFilters ?? filters;
      const data = await taskService.fetchTasks(activeFilters);
      setTasks(data);
      return data;
    } finally {
      setLoadingTasks(false);
    }
  }, [filters]);

  const loadDashboard = useCallback(async () => {
    setLoadingStats(true);
    try {
      const [statsData, upcomingData] = await Promise.all([
        dashboardService.fetchDashboardStats(),
        dashboardService.fetchUpcomingTasks(8),
      ]);
      setStats(statsData);
      setUpcomingTasks(upcomingData);
      return { stats: statsData, upcoming: upcomingData };
    } finally {
      setLoadingStats(false);
    }
  }, []);

  const addTask = async (payload) => {
    const created = await taskService.createTask(payload);
    await Promise.all([loadTasks(), loadDashboard()]);
    return created;
  };

  const editTask = async (id, payload) => {
    const updated = await taskService.updateTask(id, payload);
    await Promise.all([loadTasks(), loadDashboard()]);
    return updated;
  };

  const removeTask = async (id) => {
    await taskService.deleteTask(id);
    await Promise.all([loadTasks(), loadDashboard()]);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        upcomingTasks,
        filters,
        setFilters,
        loadingTasks,
        loadingStats,
        loadTasks,
        loadDashboard,
        addTask,
        editTask,
        removeTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
