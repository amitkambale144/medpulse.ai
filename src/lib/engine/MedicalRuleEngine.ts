/**
 * MedPulse AI - Standalone Modular Medical Rule Engine & Learning System
 */

import { SymptomAnswer, PossibleCondition } from '../../types/domain';
import { CLINICAL_GUIDELINES, MedicalAuthority } from '../medical/guidelines';

export interface RuleDefinition {
  id: string;
  name: string;
  authority: MedicalAuthority;
  category: string;
  primarySymptoms: string[];
  secondarySymptoms?: string[];
  baseConfidence: number; // 0 to 100
  icdCode?: string;
  learningWeightModifier: number; // Modifiable by user/physician feedback loops
}

export interface FeedbackRecord {
  assessmentId: string;
  conditionId: string;
  userRating: number; // 1 to 5 stars
  actualDoctorDiagnosis?: string;
  wasCorrect: boolean;
  timestamp: string;
}

export class MedicalRuleEngine {
  private rules: RuleDefinition[] = [
    {
      id: 'rule_acs_angina',
      name: 'Acute Coronary Syndrome / Angina',
      authority: 'AHA',
      category: 'Cardiovascular',
      primarySymptoms: ['chest_pain', 'substernal_pressure'],
      secondarySymptoms: ['left_arm_radiation', 'jaw_radiation', 'diaphoresis', 'shortness_of_breath'],
      baseConfidence: 90,
      icdCode: 'I20.9',
      learningWeightModifier: 1.0,
    },
    {
      id: 'rule_gerd',
      name: 'Gastroesophageal Reflux Disease (GERD)',
      authority: 'NIH',
      category: 'Gastrointestinal',
      primarySymptoms: ['chest_pain', 'heartburn', 'acid_reflux'],
      secondarySymptoms: ['worse_after_eating', 'lying_flat'],
      baseConfidence: 75,
      icdCode: 'K21.9',
      learningWeightModifier: 1.0,
    },
    {
      id: 'rule_asthma_exacerbation',
      name: 'Acute Asthma Exacerbation',
      authority: 'NICE',
      category: 'Respiratory',
      primarySymptoms: ['shortness_of_breath', 'wheezing', 'cough'],
      secondarySymptoms: ['chest_tightness'],
      baseConfidence: 85,
      icdCode: 'J45.901',
      learningWeightModifier: 1.0,
    },
  ];

  /**
   * Evaluates patient intake answers against rules and computes likelihood scores
   */
  public evaluateConditions(
    primarySymptom: string,
    answers: SymptomAnswer[]
  ): PossibleCondition[] {
    const allAnswersStr = JSON.stringify(answers).toLowerCase();
    const primaryLower = primarySymptom.toLowerCase();

    return this.rules.map((rule) => {
      let matchedCount = 0;
      const matchedList: string[] = [];

      // Check primary symptoms
      for (const sym of rule.primarySymptoms) {
        if (primaryLower.includes(sym.replace('_', ' ')) || allAnswersStr.includes(sym)) {
          matchedCount += 2; // Higher weight for primary symptoms
          matchedList.push(sym.replace('_', ' '));
        }
      }

      // Check secondary symptoms
      if (rule.secondarySymptoms) {
        for (const sec of rule.secondarySymptoms) {
          if (allAnswersStr.includes(sec)) {
            matchedCount += 1;
            matchedList.push(sec.replace('_', ' '));
          }
        }
      }

      // Compute final confidence adjusted by adaptive learning multiplier
      const totalPossible = (rule.primarySymptoms.length * 2) + (rule.secondarySymptoms?.length || 0);
      const matchRatio = totalPossible > 0 ? matchedCount / totalPossible : 0;
      
      const rawConfidence = Math.min(100, Math.round(rule.baseConfidence * matchRatio * rule.learningWeightModifier));

      let likelihood: 'Low' | 'Moderate' | 'High' | 'Very High' = 'Low';
      if (rawConfidence >= 85) likelihood = 'Very High';
      else if (rawConfidence >= 65) likelihood = 'High';
      else if (rawConfidence >= 40) likelihood = 'Moderate';

      const guideline = Object.values(CLINICAL_GUIDELINES).find((g) => g.authority === rule.authority);

      return {
        id: rule.id,
        name: rule.name,
        icdCode: rule.icdCode,
        likelihood,
        confidenceScore: rawConfidence,
        reasoning: `Matched ${matchedList.length} characteristic symptoms. Confidence refined by clinical feedback rules.`,
        symptomsMatched: matchedList,
        totalSymptomsEvaluated: answers.length,
        medicalAuthorityRef: rule.authority,
        guidelineTitle: guideline?.title || `${rule.authority} Clinical Practice Guidelines`,
      };
    }).sort((a, b) => b.confidenceScore - a.confidenceScore);
  }

  /**
   * Adaptive Learning Engine: Adjusts rule confidence weight modifiers based on user and physician reviews
   */
  public applyFeedback(feedback: FeedbackRecord): void {
    const targetRule = this.rules.find((r) => r.id === feedback.conditionId);
    if (!targetRule) return;

    if (feedback.wasCorrect) {
      // Increase rule weight slightly (up to max 1.25)
      targetRule.learningWeightModifier = Math.min(1.25, targetRule.learningWeightModifier + 0.02);
      console.log(`[Rule Engine Learning] Reinforced '${targetRule.name}'. New modifier: ${targetRule.learningWeightModifier.toFixed(2)}`);
    } else {
      // Decrease rule weight slightly for false positive (down to min 0.75)
      targetRule.learningWeightModifier = Math.max(0.75, targetRule.learningWeightModifier - 0.04);
      console.log(`[Rule Engine Learning] Penalized '${targetRule.name}' false positive. New modifier: ${targetRule.learningWeightModifier.toFixed(2)}`);
    }
  }
}
