import { AppError } from './errorMiddleware.js';
import { isValidDateString } from '../utils/dateUtils.js';

const VALID_PRIORITIES = ['High', 'Medium', 'Low'];
const VALID_STATUSES = ['Pending', 'In Progress', 'Completed'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(req, res, next) {
  const { name, email, password } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return next(new AppError('Name must be at least 2 characters long.', 400));
  }
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return next(new AppError('Please provide a valid email address.', 400));
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    return next(new AppError('Password must be at least 6 characters long.', 400));
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  return next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return next(new AppError('Please provide a valid email address.', 400));
  }
  if (!password || typeof password !== 'string') {
    return next(new AppError('Password is required.', 400));
  }

  req.body.email = email.trim().toLowerCase();
  return next();
}

export function validatePasswordChange(req, res, next) {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || typeof currentPassword !== 'string') {
    return next(new AppError('Current password is required.', 400));
  }
  if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 6) {
    return next(new AppError('New password must be at least 6 characters long.', 400));
  }
  return next();
}

export function validateTaskCreate(req, res, next) {
  const { title, description, priority, status, start_date, deadline } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return next(new AppError('Task title is required.', 400));
  }
  if (title.trim().length > 255) {
    return next(new AppError('Task title must be 255 characters or fewer.', 400));
  }
  if (description !== undefined && description !== null && typeof description !== 'string') {
    return next(new AppError('Description must be text.', 400));
  }
  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return next(new AppError(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}.`, 400));
  }
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return next(new AppError(`Status must be one of: ${VALID_STATUSES.join(', ')}.`, 400));
  }
  if (start_date !== undefined && start_date !== null && start_date !== '' && !isValidDateString(start_date)) {
    return next(new AppError('start_date must be a valid YYYY-MM-DD date.', 400));
  }
  if (!deadline || !isValidDateString(deadline)) {
    return next(new AppError('deadline is required and must be a valid YYYY-MM-DD date.', 400));
  }
  if (start_date && deadline && start_date > deadline) {
    return next(new AppError('start_date cannot be later than deadline.', 400));
  }

  req.body.title = title.trim();
  req.body.description = description ? description.trim() : null;
  req.body.start_date = start_date || null;
  return next();
}

export function validateTaskUpdate(req, res, next) {
  const { title, description, priority, status, start_date, deadline } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return next(new AppError('Task title cannot be empty.', 400));
    }
    if (title.trim().length > 255) {
      return next(new AppError('Task title must be 255 characters or fewer.', 400));
    }
    req.body.title = title.trim();
  }
  if (description !== undefined && description !== null && typeof description !== 'string') {
    return next(new AppError('Description must be text.', 400));
  }
  if (priority !== undefined && !VALID_PRIORITIES.includes(priority)) {
    return next(new AppError(`Priority must be one of: ${VALID_PRIORITIES.join(', ')}.`, 400));
  }
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return next(new AppError(`Status must be one of: ${VALID_STATUSES.join(', ')}.`, 400));
  }
  if (start_date !== undefined && start_date !== null && start_date !== '' && !isValidDateString(start_date)) {
    return next(new AppError('start_date must be a valid YYYY-MM-DD date.', 400));
  }
  if (deadline !== undefined && !isValidDateString(deadline)) {
    return next(new AppError('deadline must be a valid YYYY-MM-DD date.', 400));
  }
  if (start_date && deadline && start_date > deadline) {
    return next(new AppError('start_date cannot be later than deadline.', 400));
  }

  return next();
}

export function validateChatMessage(req, res, next) {
  const { message } = req.body;
  if (!message || typeof message !== 'string' || !message.trim()) {
    return next(new AppError('Message cannot be empty.', 400));
  }
  if (message.trim().length > 1000) {
    return next(new AppError('Message must be 1000 characters or fewer.', 400));
  }
  req.body.message = message.trim();
  return next();
}
