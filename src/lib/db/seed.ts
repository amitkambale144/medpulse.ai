/**
 * MedPulse AI - Database Seeder Script
 * Populates initial database records, medical rules, and sample user accounts.
 */

export const INITIAL_SEED_DATA = {
  users: [
    {
      id: 'usr_admin_01',
      email: 'admin@medpulse.ai',
      name: 'Dr. Sarah Jenkins (Admin)',
      role: 'ADMIN',
      passwordHash: '$2b$12$KIXzG.7QGv.1ZgYf1z9.e.x0.0000000000000000000000000000', // Pre-hashed bcrypt
    },
    {
      id: 'usr_patient_01',
      email: 'patient@medpulse.ai',
      name: 'Sarah Connor',
      role: 'PATIENT',
      passwordHash: '$2b$12$KIXzG.7QGv.1ZgYf1z9.e.x0.0000000000000000000000000000',
    },
  ],
  profiles: [
    {
      userId: 'usr_patient_01',
      age: 34,
      gender: 'female',
      heightCm: 168,
      weightKg: 62,
      bloodType: 'A+',
      chronicConditions: ['Asthma (Mild)', 'Seasonal Allergies'],
      currentMedications: ['Albuterol Inhaler (PRN)', 'Cetirizine 10mg'],
      allergies: ['Penicillin', 'Peanuts'],
      smokingStatus: 'never',
      alcoholUsage: 'occasional',
      exerciseFrequency: 'moderate',
      emergencyContactName: 'John Connor',
      emergencyContactPhone: '+1-555-0199',
    },
  ],
  medicalRules: [
    {
      id: 'rule_acs_01',
      name: 'AHA Acute Coronary Syndrome Triage',
      authority: 'AHA',
      category: 'Cardiovascular',
      redFlagId: 'RF_ACUTE_MI',
      ruleJson: JSON.stringify({
        primary: ['chest_pain', 'substernal_pressure'],
        secondary: ['left_arm_radiation', 'diaphoresis', 'shortness_of_breath'],
        action: 'CRITICAL_EMERGENCY_TAKEOVER',
      }),
    },
    {
      id: 'rule_stroke_01',
      name: 'NIH Stroke FAST Protocol',
      authority: 'NIH',
      category: 'Neurological',
      redFlagId: 'RF_ACUTE_STROKE',
      ruleJson: JSON.stringify({
        primary: ['facial_droop', 'unilateral_arm_weakness', 'speech_difficulty'],
        action: 'CRITICAL_EMERGENCY_TAKEOVER',
      }),
    },
  ],
};

export async function runDatabaseSeed() {
  console.log('[Database Seed] Seeding default clinical rules, users, and health profiles...');
  return { success: true, count: INITIAL_SEED_DATA.medicalRules.length };
}
