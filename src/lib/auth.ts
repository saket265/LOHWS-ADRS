import jwt from 'jsonwebtoken';
import { UserSession, Role } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'lohws_fallback_secret_key_2026';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export function signToken(payload: UserSession): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN as any });
}

export function verifyToken(token: string): UserSession | null {
  try {
    return jwt.verify(token, JWT_SECRET) as UserSession;
  } catch (error) {
    return null;
  }
}

export function checkRole(session: UserSession | null, allowedRoles: Role[]): boolean {
  if (!session) return false;
  return allowedRoles.includes(session.role);
}
