import { verifyJwt, checkRolePermission } from '../../../lib/auth/security';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.replace('Bearer ', '');
  const decoded = verifyJwt(token);

  if (!decoded || !checkRolePermission(decoded.role, ['admin'])) {
    return Response.json(
      { error: 'Unauthorized. Admin role required to access governance APIs.' },
      { status: 403 }
    );
  }

  return Response.json({
    success: true,
    systemMetrics: {
      totalUsers: 1248,
      assessmentsRun: 4892,
      redFlagEmergencies: 142,
      uptime: '99.98%',
    },
    message: 'Admin metrics retrieved successfully',
  });
}
