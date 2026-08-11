import { verifyJwt } from '../../../lib/auth/security';

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.replace('Bearer ', '');
  const decoded = verifyJwt(token);

  const userId = decoded?.userId || 'usr_patient_01';

  return Response.json({
    success: true,
    stats: {
      totalAssessments: 3,
      latestRiskLevel: 'Yellow',
      profileCompleteness: 92,
    },
    userId,
  });
}
