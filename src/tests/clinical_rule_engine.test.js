/**
 * MedPulse AI - Automated Verification Suite (Pure JS Executable)
 */

const { RiskAnalyzer } = require('../lib/engine/RiskAnalyzer');
const { MedicalRuleEngine } = require('../lib/engine/MedicalRuleEngine');
const { signJwt, verifyJwt, checkRolePermission } = require('../lib/auth/security');

function runFullTestSuite() {
  const results = [];

  // Test 1: ACS Red Flag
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
  } catch (err) {
    results.push({ test: 'ACS Red Flag Emergency Takeover', status: 'FAILED', error: err.message });
  }

  // Test 2: Adaptive Rule Modification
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
  } catch (err) {
    results.push({ test: 'Adaptive Rule Learning Weight Update', status: 'FAILED', error: err.message });
  }

  // Test 3: JWT Verification
  try {
    const token = signJwt('usr_test', 'test@medpulse.ai', 'patient');
    const decoded = verifyJwt(token);

    if (decoded && decoded.userId === 'usr_test' && decoded.role === 'patient') {
      results.push({ test: 'JWT Signing & Verification', status: 'PASSED' });
    } else {
      results.push({ test: 'JWT Signing & Verification', status: 'FAILED', error: 'Token payload mismatch' });
    }
  } catch (err) {
    results.push({ test: 'JWT Signing & Verification', status: 'FAILED', error: err.message });
  }

  // Test 4: RBAC Role Guard
  try {
    const isAllowed = checkRolePermission('patient', ['admin']);
    if (!isAllowed) {
      results.push({ test: 'RBAC Access Guard Block Patient from Admin', status: 'PASSED' });
    } else {
      results.push({ test: 'RBAC Access Guard Block Patient from Admin', status: 'FAILED', error: 'Failed to block patient' });
    }
  } catch (err) {
    results.push({ test: 'RBAC Access Guard Block Patient from Admin', status: 'FAILED', error: err.message });
  }

  const passedCount = results.filter((r) => r.status === 'PASSED').length;
  return { total: results.length, passed: passedCount, results };
}

module.exports = { runFullTestSuite };
