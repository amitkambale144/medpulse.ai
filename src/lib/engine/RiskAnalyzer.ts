/**
 * MedPulse AI - Multi-Factor Risk Calculation Engine
 */

import { SymptomAnswer, AssessmentReport, EmergencyTakeoverData } from '../../types/domain';
import { CRITICAL_RED_FLAGS, RISK_LEVEL_CONFIG } from '../medical/guidelines';
import { MedicalRuleEngine } from './MedicalRuleEngine';

export class RiskAnalyzer {
  private ruleEngine = new MedicalRuleEngine();

  public analyzeAssessment(
    primarySymptom: string,
    answers: SymptomAnswer[],
    patientAge = 34,
    patientGender = 'female',
    patientName = 'Sarah'
  ): Partial<AssessmentReport> {
    const allAnswersText = JSON.stringify(answers).toLowerCase();
    const primaryLower = primarySymptom.toLowerCase();

    // Step 1: Check Critical Red Flags
    for (const rf of CRITICAL_RED_FLAGS) {
      const primaryMatch = rf.primarySymptoms.some(
        (s) => primaryLower.includes(s.replace('_', ' ')) || allAnswersText.includes(s)
      );

      const secondaryMatch = rf.requiredSecondarySymptoms
        ? rf.requiredSecondarySymptoms.some((sec) => allAnswersText.includes(sec))
        : true;

      if (primaryMatch && secondaryMatch) {
        const emergencyData: EmergencyTakeoverData = {
          isEmergency: true,
          redFlagId: rf.id,
          redFlagName: rf.name,
          emergencyLevel: 'CRITICAL - Immediate Emergency Services (911/112)',
          immediateAction: rf.emergencyAction,
          message: 'Your symptoms may represent a medical emergency. Please call your local emergency services or go to the nearest emergency department immediately.',
          hotlineNumbers: ['911 (USA/Canada)', '112 (EU/Global)', '999 (UK)'],
          detectedTimestamp: new Date().toISOString(),
        };

        return {
          patientName,
          patientAge,
          patientGender,
          primarySymptom,
          overallRiskLevel: 'Critical',
          emergencyLevel: RISK_LEVEL_CONFIG.Critical.emergencyLevel,
          confidenceScore: 96,
          emergencyTakeover: emergencyData,
          matchedRedFlags: [rf.name],
          intakeSummary: `Patient presented with acute ${primarySymptom} triggering emergency red flag '${rf.name}'.`,
          symptomsTimeline: 'Acute onset needing immediate triage.',
          recommendations: ['Call 911 / EMS immediately.', 'Do not drive yourself to the hospital.'],
          nextSteps: ['Dispatch emergency responders.'],
          emergencyActions: [rf.emergencyAction],
          doctorQuestions: ['What are the initial vitals and cardiac/neurological workup results?'],
          disclaimer: 'CRITICAL ALERT: This assessment is for emergency triage decision support only.',
        };
      }
    }

    // Step 2: Standard Differential Rule Evaluation
    const conditions = this.ruleEngine.evaluateConditions(primarySymptom, answers);
    const topCondition = conditions[0];

    let overallRiskLevel: 'Green' | 'Yellow' | 'Orange' | 'Red' | 'Critical' = 'Yellow';
    if (topCondition && topCondition.confidenceScore >= 80) {
      overallRiskLevel = 'Orange';
    }

    return {
      patientName,
      patientAge,
      patientGender,
      primarySymptom,
      overallRiskLevel,
      emergencyLevel: RISK_LEVEL_CONFIG[overallRiskLevel].emergencyLevel,
      confidenceScore: topCondition?.confidenceScore || 75,
      possibleConditions: conditions,
      matchedRedFlags: [],
      intakeSummary: `Patient reported ${primarySymptom} evaluated across ${answers.length} diagnostic questions.`,
      symptomsTimeline: 'Recent onset over the past 24-48 hours.',
      recommendations: [
        'Schedule an evaluation with your primary care provider or urgent care clinic.',
        'Monitor for any new or escalating symptoms.',
      ],
      nextSteps: ['Keep a daily symptom log.', 'Rest and maintain hydration.'],
      emergencyActions: ['If you experience severe shortness of breath, chest pain, or sudden weakness, call 911 immediately.'],
      doctorQuestions: [
        `Could my ${primarySymptom} be related to ${topCondition?.name || 'an underlying issue'}?`,
        'What diagnostic tests or blood work do you recommend?',
      ],
      disclaimer: 'This assessment is provided for informational and educational purposes only and does not constitute a formal medical diagnosis.',
    };
  }
}
