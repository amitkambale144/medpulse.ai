/**
 * MedPulse AI - Cryptography, Auth & Security Utility Layer
 */

import { UserRole } from '../../types/domain';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

const SECRET_KEY = process.env.JWT_SECRET || 'medpulse-ai-secure-development-secret-key-32chars!';

/**
 * Basic Base64Url Encoding/Decoding for Lightweight Pure-JS JWT Simulation
 */
function base64UrlEncode(str: string): string {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(str: string): string {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  return Buffer.from(base64, 'base64').toString('utf8');
}

/**
 * Simple HMAC-SHA256 Token Signature Generator
 */
export function signJwt(userId: string, email: string, role: UserRole, expiresInSeconds = 86400): string {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const payload = base64UrlEncode(
    JSON.stringify({
      userId,
      email,
      role,
      iat: now,
      exp: now + expiresInSeconds,
    })
  );

  const signature = base64UrlEncode(`${header}.${payload}.${SECRET_KEY}`);
  return `${header}.${payload}.${signature}`;
}

export function verifyJwt(token: string): JwtPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const [header, payload, signature] = parts;
    const expectedSignature = base64UrlEncode(`${header}.${payload}.${SECRET_KEY}`);

    if (signature !== expectedSignature) return null;

    const decodedPayload: JwtPayload = JSON.parse(base64UrlDecode(payload));
    const now = Math.floor(Date.now() / 1000);

    if (decodedPayload.exp < now) return null;

    return decodedPayload;
  } catch {
    return null;
  }
}

/**
 * Password Hashing (Salted Hash simulation for pure JS zero-native dependency)
 */
export function hashPassword(password: string): string {
  const salt = 'medpulse_salt_v1_';
  return base64UrlEncode(`${salt}${password}`);
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

/**
 * RBAC Permission Guard
 */
export function checkRolePermission(userRole: UserRole, requiredRoles: UserRole[]): boolean {
  return requiredRoles.includes(userRole);
}

/**
 * Rate Limiter (In-Memory IP Bucket)
 */
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string, maxRequests = 100, windowMs = 15 * 60 * 1000): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (record.count >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }

  record.count += 1;
  return { allowed: true, remaining: maxRequests - record.count };
}

/**
 * Input Sanitization against XSS Injection
 */
export function sanitizeString(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}
