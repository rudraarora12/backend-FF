import { HttpError } from '../utils/validation.js';

export function requireSession(verifyToken) {
  return async (req, _res, next) => {
    const token = req.get('authorization')?.match(/^Bearer ([^\s]+)$/i)?.[1];
    if (!token) throw new HttpError(401, 'Sign in to continue.');
    if (!verifyToken) throw new HttpError(503, 'Firebase Authentication is not configured on the API.');
    try {
      req.user = await verifyToken(token);
    } catch {
      throw new HttpError(401, 'Your session could not be verified. Sign in again.');
    }
    if (!req.user?.uid) throw new HttpError(401, 'Your session could not be verified.');
    next();
  };
}

export function requireAdmin(req, _res, next) {
  if (req.user.admin !== true) throw new HttpError(403, 'This account does not have moderation access.');
  next();
}
