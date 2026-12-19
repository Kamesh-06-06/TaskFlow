import * as taskModel from '../models/taskModel.js';
import { AppError } from '../middleware/errorMiddleware.js';

export async function listTasks(userId, filters) {
  return taskModel.findTasksByUser(userId, filters);
}

export async function getTaskById(userId, taskId) {
  const task = await taskModel.findTaskById(taskId, userId);
  if (!task) {
    throw new AppError('Task not found.', 404);
  }
  return task;
}

export async function createTask(userId, data) {
  return taskModel.createTask(userId, data);
}

export async function updateTask(userId, taskId, data) {
  const existing = await taskModel.findTaskById(taskId, userId);
  if (!existing) {
    throw new AppError('Task not found.', 404);
  }

  const nextStart = data.start_date !== undefined ? data.start_date : existing.start_date;
  const nextDeadline = data.deadline !== undefined ? data.deadline : existing.deadline;
  if (nextStart && nextDeadline && nextStart > nextDeadline) {
    throw new AppError('start_date cannot be later than deadline.', 400);
  }

  return taskModel.updateTask(taskId, userId, data);
}

export async function deleteTask(userId, taskId) {
  const deleted = await taskModel.deleteTask(taskId, userId);
  if (!deleted) {
    throw new AppError('Task not found.', 404);
  }
}
