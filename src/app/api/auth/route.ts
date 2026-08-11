import { hashPassword, verifyPassword, signJwt, sanitizeString, checkRateLimit } from '../../../lib/auth/security';
import { UserRole } from '../../../types/domain';

// Mock in-memory database for dev & instant test
const USERS_DB: Array<{ id: string; email: string; passwordHash: string; name: string; role: UserRole }> = [
  {
    id: 'usr_admin_01',
    email: 'admin@medpulse.ai',
    name: 'Dr. Sarah Jenkins',
    passwordHash: hashPassword('Admin123!'),
    role: 'admin',
  },
  {
    id: 'usr_patient_01',
    email: 'patient@medpulse.ai',
    name: 'Sarah Connor',
    passwordHash: hashPassword('Patient123!'),
    role: 'patient',
  },
];

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
    const rateCheck = checkRateLimit(ip, 20, 15 * 60 * 1000);

    if (!rateCheck.allowed) {
      return Response.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const action = body.action; // 'login' | 'register'

    if (action === 'login') {
      const email = sanitizeString(body.email || '').toLowerCase().trim();
      const password = body.password || '';

      const user = USERS_DB.find((u) => u.email === email);
      if (!user || !verifyPassword(password, user.passwordHash)) {
        return Response.json({ error: 'Invalid email or password' }, { status: 401 });
      }

      const token = signJwt(user.id, user.email, user.role);

      return Response.json(
        {
          success: true,
          user: { id: user.id, email: user.email, name: user.name, role: user.role },
          token,
        },
        {
          status: 200,
          headers: {
            'Set-Cookie': `medpulse_token=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400`,
          },
        }
      );
    }

    if (action === 'register') {
      const email = sanitizeString(body.email || '').toLowerCase().trim();
      const name = sanitizeString(body.name || '').trim();
      const password = body.password || '';

      if (!email || !password || !name) {
        return Response.json({ error: 'Name, email, and password are required' }, { status: 400 });
      }

      if (USERS_DB.some((u) => u.email === email)) {
        return Response.json({ error: 'User with this email already exists' }, { status: 400 });
      }

      const newUser = {
        id: `usr_${Date.now()}`,
        email,
        name,
        passwordHash: hashPassword(password),
        role: 'patient' as UserRole,
      };

      USERS_DB.push(newUser);
      const token = signJwt(newUser.id, newUser.email, newUser.role);

      return Response.json(
        {
          success: true,
          user: { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role },
          token,
        },
        {
          status: 201,
          headers: {
            'Set-Cookie': `medpulse_token=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400`,
          },
        }
      );
    }

    return Response.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    return Response.json({ error: 'Authentication server error', details: error.message }, { status: 500 });
  }
}
