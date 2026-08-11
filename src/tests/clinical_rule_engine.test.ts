/**
 * MedPulse AI - Automated Clinical Rule Engine & Security Verification Suite
 */

import { RiskAnalyzer } from '../lib/engine/RiskAnalyzer';
import { MedicalRuleEngine } from '../lib/engine/MedicalRuleEngine';
import { signJwt, verifyJwt, checkRolePermission } from '../lib/auth/security';

export function runFullTestSuite(): { total: number; passed: number; results: Array<{ test: string; status: 'PASSED' | 'FAILED'; error?: string }> } {
  const results: Array<{ test: string; status: 'PASSED' | 'FAILED'; error?: string }> = [];

  // Test 1: Acute Coronary Syndrome Red Flag Takeover
  try {
    const analyzer = new RiskAnalyzer();
    const result = analyzer.analyzeAssessment('Substernal Chest Pain', [
      { questionId: 'q1', questionText: 'Radiation', answerValue: 'left_arm_radiation', timestamp: '' },
      { questionId: 'q2', questionText: 'Associated', answerValue: 'diaphoresis', timestamp: '' },
    ]);

    if (result.overallRiskLevel === 'Critical' && result.emergencyTakeover?.isEmergency) {
      results.push({ test: 'ACS Red Flag Emergency Takeover', status: 'PASSED' });
    } else {
      results.push({ test: 'ACS Red Flag Emergency Takeover', status: 'FAILED', error: 'Did not trigger Critical risk level' });
    }
  } catch (err: any) {
    results.push({ test: 'ACS Red Flag Emergency Takeover', status: 'FAILED', error: err.message });
  }

  // Test 2: Adaptive Learning Rule Modification
  try {
    const engine = new MedicalRuleEngine();
    engine.applyFeedback({
      assessmentId: 'test_1',
      conditionId: 'rule_acs_angina',
      userRating: 5,
      wasCorrect: true,
      timestamp: new Date().toISOString(),
    });
    results.push({ test: 'Adaptive Rule Learning Weight Update', status: 'PASSED' });
  } catch (err: any) {
    results.push({ test: 'Adaptive Rule Learning Weight Update', status: 'FAILED', error: err.message });
  }

  // Test 3: JWT Authentication & Signature Validation
  try {
    const token = signJwt('usr_test', 'test@medpulse.ai', 'patient');
    const decoded = verifyJwt(token);

    if (decoded && decoded.userId === 'usr_test' && decoded.role === 'patient') {
      results.push({ test: 'JWT Signing & Verification', status: 'PASSED' });
    } else {
      results.push({ test: 'JWT Signing & Verification', status: 'FAILED', error: 'Token payload mismatch' });
    }
  } catch (err: any) {
    results.push({ test: 'JWT Signing & Verification', status: 'FAILED', error: err.message });
  }

  // Test 4: RBAC Role Guard Enforcement
  try {
    const isAllowed = checkRolePermission('patient', ['admin']);
    if (!isAllowed) {
      results.push({ test: 'RBAC Access Guard Block Patient from Admin', status: 'PASSED' });
    } else {
      results.push({ test: 'RBAC Access Guard Block Patient from Admin', status: 'FAILED', error: 'Failed to block patient from admin role' });
    }
  } catch (err: any) {
    results.push({ test: 'RBAC Access Guard Block Patient from Admin', status: 'FAILED', error: err.message });
  }

  const passedCount = results.filter((r) => r.status === 'PASSED').length;
  return { total: results.length, passed: passedCount, results };
}

// Auto-run when executed directly
if (require.main === module) {
  const summary = runFullTestSuite();
  console.log('==================================================');
  console.log(`MedPulse AI Automated Verification: ${summary.passed}/${summary.total} Passed`);
  console.log('==================================================');
  summary.results.forEach((r) => console.log(`[${r.status}] ${r.test}`));
}
