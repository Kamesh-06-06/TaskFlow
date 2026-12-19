import pool from '../config/db.js';

const SORT_MAP = {
  deadline_asc: "deadline ASC, FIELD(priority, 'High', 'Medium', 'Low')",
  deadline_desc: "deadline DESC, FIELD(priority, 'High', 'Medium', 'Low')",
  priority_desc: "FIELD(priority, 'High', 'Medium', 'Low'), deadline ASC",
  newest: 'created_at DESC',
  oldest: 'created_at ASC',
};

const BASE_SELECT = `
  SELECT
    id,
    user_id,
    title,
    description,
    priority,
    status,
    start_date,
    deadline,
    created_at,
    updated_at,
    (deadline < CURDATE() AND status != 'Completed') AS is_overdue
  FROM tasks
`;

export async function findTasksByUser(userId, filters = {}) {
  const conditions = ['user_id = ?'];
  const params = [userId];

  if (filters.status && filters.status !== 'All') {
    conditions.push('status = ?');
    params.push(filters.status);
  }

  if (filters.priority && filters.priority !== 'All') {
    conditions.push('priority = ?');
    params.push(filters.priority);
  }

  if (filters.overdueOnly === 'true' || filters.overdueOnly === true) {
    conditions.push("deadline < CURDATE() AND status != 'Completed'");
  }

  if (filters.search) {
    conditions.push('(title LIKE ? OR description LIKE ?)');
    const term = `%${filters.search}%`;
    params.push(term, term);
  }

  const orderBy = SORT_MAP[filters.sort] || SORT_MAP.deadline_asc;
  const sql = `${BASE_SELECT} WHERE ${conditions.join(' AND ')} ORDER BY ${orderBy}`;

  const [rows] = await pool.execute(sql, params);
  return rows.map((row) => ({ ...row, is_overdue: Boolean(row.is_overdue) }));
}

export async function findTaskById(taskId, userId) {
  const [rows] = await pool.execute(
    `${BASE_SELECT} WHERE id = ? AND user_id = ? LIMIT 1`,
    [taskId, userId]
  );
  if (!rows[0]) return null;
  return { ...rows[0], is_overdue: Boolean(rows[0].is_overdue) };
}

export async function createTask(userId, { title, description, priority, status, start_date, deadline }) {
  const [result] = await pool.execute(
    `INSERT INTO tasks (user_id, title, description, priority, status, start_date, deadline)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      userId,
      title,
      description ?? null,
      priority || 'Medium',
      status || 'Pending',
      start_date || null,
      deadline,
    ]
  );
  return findTaskById(result.insertId, userId);
}

export async function updateTask(taskId, userId, fields) {
  const allowed = ['title', 'description', 'priority', 'status', 'start_date', 'deadline'];
  const updates = [];
  const params = [];

  for (const key of allowed) {
    if (fields[key] !== undefined) {
      updates.push(`${key} = ?`);
      params.push(fields[key] === '' ? null : fields[key]);
    }
  }

  if (updates.length === 0) {
    return findTaskById(taskId, userId);
  }

  params.push(taskId, userId);
  await pool.execute(
    `UPDATE tasks SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
    params
  );

  return findTaskById(taskId, userId);
}

export async function deleteTask(taskId, userId) {
  const [result] = await pool.execute(
    'DELETE FROM tasks WHERE id = ? AND user_id = ?',
    [taskId, userId]
  );
  return result.affectedRows > 0;
}

export async function getDashboardStats(userId) {
  const [rows] = await pool.execute(
    `SELECT
      COUNT(*) AS totalTasks,
      COALESCE(SUM(status = 'Completed'), 0) AS completedTasks,
      COALESCE(SUM(status = 'Pending'), 0) AS pendingTasks,
      COALESCE(SUM(status = 'In Progress'), 0) AS inProgressTasks,
      COALESCE(SUM(deadline < CURDATE() AND status != 'Completed'), 0) AS overdueTasks,
      COALESCE(SUM(deadline = CURDATE() AND status != 'Completed'), 0) AS dueTodayTasks,
      COALESCE(SUM(deadline >= CURDATE() AND status != 'Completed'), 0) AS upcomingCount,
      COALESCE(SUM(status = 'Completed' AND YEARWEEK(updated_at, 1) = YEARWEEK(CURDATE(), 1)), 0) AS completedThisWeek
    FROM tasks
    WHERE user_id = ?`,
    [userId]
  );

  const row = rows[0];
  const totalTasks = Number(row.totalTasks);
  const completedTasks = Number(row.completedTasks);
  const completionPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalTasks,
    completedTasks,
    pendingTasks: Number(row.pendingTasks),
    inProgressTasks: Number(row.inProgressTasks),
    overdueTasks: Number(row.overdueTasks),
    dueTodayTasks: Number(row.dueTodayTasks),
    upcomingCount: Number(row.upcomingCount),
    completedThisWeek: Number(row.completedThisWeek),
    remainingTasks: totalTasks - completedTasks,
    completionPercentage,
  };
}

export async function getPriorityBreakdown(userId) {
  const [rows] = await pool.execute(
    `SELECT priority, COUNT(*) AS count,
      COALESCE(SUM(status = 'Completed'), 0) AS completed
     FROM tasks
     WHERE user_id = ?
     GROUP BY priority
     ORDER BY FIELD(priority, 'High', 'Medium', 'Low')`,
    [userId]
  );
  return rows.map((r) => ({
    priority: r.priority,
    count: Number(r.count),
    completed: Number(r.completed),
  }));
}

export async function getWeeklyCompletionTrend(userId) {
  const [rows] = await pool.execute(
    `SELECT
      DATE(updated_at) AS day,
      COUNT(*) AS completed
     FROM tasks
     WHERE user_id = ?
       AND status = 'Completed'
       AND updated_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     GROUP BY DATE(updated_at)
     ORDER BY day ASC`,
    [userId]
  );
  return rows.map((r) => ({
    day: r.day,
    completed: Number(r.completed),
  }));
}

export async function getUpcomingTasks(userId, limit = 8) {
  const safeLimit = Math.min(Math.max(Number(limit) || 8, 1), 50);
  const [rows] = await pool.execute(
    `${BASE_SELECT}
     WHERE user_id = ? AND status != 'Completed' AND deadline >= CURDATE()
     ORDER BY deadline ASC, FIELD(priority, 'High', 'Medium', 'Low')
     LIMIT ${safeLimit}`,
    [userId]
  );
  return rows.map((row) => ({ ...row, is_overdue: Boolean(row.is_overdue) }));
}

export async function getRecentTasks(userId, limit = 5) {
  const safeLimit = Math.min(Math.max(Number(limit) || 5, 1), 20);
  const [rows] = await pool.execute(
    `${BASE_SELECT}
     WHERE user_id = ?
     ORDER BY created_at DESC
     LIMIT ${safeLimit}`,
    [userId]
  );
  return rows.map((row) => ({ ...row, is_overdue: Boolean(row.is_overdue) }));
}

export async function getCompactActiveTasks(userId, limit = 25) {
  const safeLimit = Math.min(Math.max(Number(limit) || 25, 1), 50);
  const [rows] = await pool.execute(
    `SELECT
      title,
      priority,
      status,
      start_date,
      deadline,
      (deadline < CURDATE()) AS is_overdue,
      (deadline = CURDATE()) AS is_due_today
     FROM tasks
     WHERE user_id = ? AND status != 'Completed'
     ORDER BY is_overdue DESC, deadline ASC, FIELD(priority, 'High', 'Medium', 'Low')
     LIMIT ${safeLimit}`,
    [userId]
  );
  return rows.map((r) => ({
    title: r.title,
    priority: r.priority,
    status: r.status,
    start_date: r.start_date,
    deadline: r.deadline,
    is_overdue: Boolean(r.is_overdue),
    is_due_today: Boolean(r.is_due_today),
  }));
}
