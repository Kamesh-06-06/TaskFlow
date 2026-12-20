import * as authService from '../services/authService.js';
import { getAuthCookieOptions } from '../utils/jwtUtils.js';

export async function register(req, res, next) {
  try {
    const { user, token } = await authService.registerUser(req.body);
    res.cookie('token', token, getAuthCookieOptions());
    res.status(201).json({ success: true, user, token });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { user, token } = await authService.loginUser(req.body);
    res.cookie('token', token, getAuthCookieOptions());
    res.json({ success: true, user, token });
  } catch (err) {
    next(err);
  }
}

export function logout(req, res) {
  const { maxAge: _maxAge, ...clearOptions } = getAuthCookieOptions();
  res.clearCookie('token', clearOptions);
  res.json({ success: true, message: 'Logged out successfully.' });
}

export async function me(req, res, next) {
  try {
    const user = await authService.getCurrentUser(req.user.id);
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
}

export async function changePassword(req, res, next) {
  try {
    await authService.changeUserPassword(req.user.id, req.body);
    res.json({ success: true, message: 'Password updated successfully.' });
  } catch (err) {
    next(err);
  }
}
