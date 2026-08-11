import { verifyJwt } from '../../../lib/auth/security';

const MOCK_PROFILES_STORE: Record<string, any> = {
  usr_patient_01: {
    id: 'prof_01',
    userId: 'usr_patient_01',
    age: 34,
    gender: 'female',
    heightCm: 168,
    weightKg: 62,
    bloodType: 'A+',
    chronicConditions: ['Asthma (Mild)'],
    currentMedications: ['Albuterol Inhaler'],
    allergies: ['Penicillin'],
    smokingStatus: 'never',
    alcoholUsage: 'occasional',
    exerciseFrequency: 'moderate',
    emergencyContactName: 'John Connor',
    emergencyContactPhone: '+1-555-0199',
  },
};

export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization') || '';
  const token = authHeader.replace('Bearer ', '');
  const decoded = verifyJwt(token);

  const userId = decoded?.userId || 'usr_patient_01';
  const profile = MOCK_PROFILES_STORE[userId] || MOCK_PROFILES_STORE.usr_patient_01;

  return Response.json({ success: true, profile });
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization') || '';
    const token = authHeader.replace('Bearer ', '');
    const decoded = verifyJwt(token);

    const userId = decoded?.userId || 'usr_patient_01';
    const body = await request.json();

    MOCK_PROFILES_STORE[userId] = {
      ...MOCK_PROFILES_STORE[userId],
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return Response.json({
      success: true,
      profile: MOCK_PROFILES_STORE[userId],
      message: 'Profile updated successfully',
    });
  } catch (error: any) {
    return Response.json({ error: 'Failed to update profile', details: error.message }, { status: 500 });
  }
}
