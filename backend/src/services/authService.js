import bcrypt from 'bcrypt';
import * as userModel from '../models/userModel.js';
import { signToken } from '../utils/jwtUtils.js';
import { AppError } from '../middleware/errorMiddleware.js';

const SALT_ROUNDS = 10;

export async function registerUser({ name, email, password }) {
  const existing = await userModel.findByEmail(email);
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await userModel.createUser({ name, email, passwordHash });
  const token = signToken({ id: user.id, email: user.email });

  return { user, token };
}

export async function loginUser({ email, password }) {
  const userWithPassword = await userModel.findByEmail(email);
  if (!userWithPassword) {
    throw new AppError('Invalid email or password.', 401);
  }

  const isMatch = await bcrypt.compare(password, userWithPassword.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  const user = {
    id: userWithPassword.id,
    name: userWithPassword.name,
    email: userWithPassword.email,
    created_at: userWithPassword.created_at,
  };
  const token = signToken({ id: user.id, email: user.email });

  return { user, token };
}

export async function getCurrentUser(userId) {
  const user = await userModel.findById(userId);
  if (!user) {
    throw new AppError('User account not found.', 404);
  }
  return user;
}

export async function changeUserPassword(userId, { currentPassword, newPassword }) {
  const user = await userModel.findByIdWithPassword(userId);
  if (!user) {
    throw new AppError('User account not found.', 404);
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    throw new AppError('Current password is incorrect.', 401);
  }

  const newHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await userModel.updatePassword(userId, newHash);
}
