import * as taskModel from '../models/taskModel.js';

export async function getStats(userId) {
  const [summary, priorityBreakdown, weeklyTrend, recentTasks] = await Promise.all([
    taskModel.getDashboardStats(userId),
    taskModel.getPriorityBreakdown(userId),
    taskModel.getWeeklyCompletionTrend(userId),
    taskModel.getRecentTasks(userId, 5),
  ]);

  return {
    ...summary,
    priorityBreakdown,
    weeklyTrend,
    recentTasks,
  };
}

export async function getUpcoming(userId, limit) {
  return taskModel.getUpcomingTasks(userId, limit);
}
