import { verifyToken } from '../utils/jwtUtils.js';
import { AppError } from './errorMiddleware.js';

/**
 * Protect routes by verifying the JWT stored in the httpOnly cookie
 * (with optional Bearer fallback for non-browser API testing).
 */
export function authenticate(req, res, next) {
  let token = req.cookies?.token;

  if (!token && req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('Authentication required. Please log in.', 401));
  }

  try {
    const decoded = verifyToken(token);
    req.user = { id: decoded.id, email: decoded.email };
    return next();
  } catch {
    return next(new AppError('Invalid or expired session. Please log in again.', 401));
  }
}
