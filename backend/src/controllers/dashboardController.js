import * as dashboardService from '../services/dashboardService.js';

export async function getStats(req, res, next) {
  try {
    const stats = await dashboardService.getStats(req.user.id);
    res.json({ success: true, stats });
  } catch (err) {
    next(err);
  }
}

export async function getUpcoming(req, res, next) {
  try {
    const tasks = await dashboardService.getUpcoming(req.user.id, req.query.limit);
    res.json({ success: true, tasks });
  } catch (err) {
    next(err);
  }
}
