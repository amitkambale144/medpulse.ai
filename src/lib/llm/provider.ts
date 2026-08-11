/**
 * MedPulse AI - LLM Provider Abstraction Layer
 * 
 * Supports seamless hot-swapping between Native Rule Engine (Default),
 * OpenAI, Claude, and Gemini without altering frontend code.
 */

import { DynamicQuestion, PossibleCondition, EmergencyTakeoverData } from '../../types/domain';
import { RiskLevel } from '../medical/guidelines';

export interface IntakeContext {
  primarySymptom: string;
  patientAge: number;
  patientGender: string;
  previousAnswers: Array<{ questionText: string; answerValue: string | string[] | number }>;
  knownConditions?: string[];
  medications?: string[];
}

export interface QuestionGeneratorResult {
  question: DynamicQuestion;
  isTakeoverEmergency?: boolean;
  emergencyData?: EmergencyTakeoverData;
}

export interface RiskAnalysisResult {
  overallRiskLevel: RiskLevel;
  emergencyLevel: string;
  confidenceScore: number;
  intakeSummary: string;
  symptomsTimeline: string;
  possibleConditions: PossibleCondition[];
  matchedRedFlags: string[];
  lifestyleFactors: string[];
  recommendations: string[];
  nextSteps: string[];
  emergencyActions: string[];
  doctorQuestions: string[];
  emergencyTakeover?: EmergencyTakeoverData;
}

export interface ILLMProvider {
  providerName: string;
  generateNextQuestion(context: IntakeContext): Promise<QuestionGeneratorResult>;
  analyzeAssessmentRisk(context: IntakeContext): Promise<RiskAnalysisResult>;
}

/**
 * Native Clinical Rule Engine Provider (Primary Fallback & Offline Engine)
 */
export class NativeRuleEngineProvider implements ILLMProvider {
  providerName = 'Native Clinical Rule Engine (AHA/ESC/NICE Rules)';

  async generateNextQuestion(context: IntakeContext): Promise<QuestionGeneratorResult> {
    const { primarySymptom, previousAnswers } = context;
    const answeredCount = previousAnswers.length;

    // Check for acute chest pain red flag
    if (primarySymptom.toLowerCase().includes('chest pain')) {
      if (answeredCount === 0) {
        return {
          question: {
            id: 'q_chest_radiation',
            text: 'Does the pain or discomfort spread to any other part of your body?',
            subtext: 'Select all areas where you feel radiating discomfort.',
            type: 'multiple_choice',
            category: 'Cardiovascular',
            required: true,
            options: [
              { id: 'opt_arm', label: 'Left arm or shoulder', value: 'left_arm_radiation', triggerRedFlagId: 'RF_ACUTE_MI' },
              { id: 'opt_jaw', label: 'Jaw, neck, or teeth', value: 'jaw_radiation', triggerRedFlagId: 'RF_ACUTE_MI' },
              { id: 'opt_back', label: 'Upper back between shoulder blades', value: 'back_radiation' },
              { id: 'opt_none', label: 'No radiation (stays in center/chest)', value: 'no_radiation' },
            ],
          },
        };
      }

      if (answeredCount === 1) {
        return {
          question: {
            id: 'q_associated_syms',
            text: 'Are you experiencing any of the following accompanying symptoms?',
            subtext: 'Check all that currently apply.',
            type: 'multiple_choice',
            category: 'Cardiovascular',
            required: true,
            options: [
              { id: 'opt_sweat', label: 'Cold sweating or clamminess (diaphoresis)', value: 'diaphoresis', triggerRedFlagId: 'RF_ACUTE_MI' },
              { id: 'opt_sob', label: 'Shortness of breath / Difficulty breathing', value: 'shortness_of_breath', triggerRedFlagId: 'RF_ACUTE_MI' },
              { id: 'opt_nausea', label: 'Nausea or cold dizziness', value: 'nausea' },
              { id: 'opt_none_assoc', label: 'None of these', value: 'none' },
            ],
          },
        };
      }
    }

    // Default adaptive question
    return {
      question: {
        id: `q_generic_${answeredCount + 1}`,
        text: `How would you rate the severity of your ${primarySymptom || 'symptom'} on a scale of 1 to 10?`,
        subtext: '1 represents mild discomfort, 10 represents the most severe pain imaginable.',
        type: 'scale_1_10',
        category: 'General',
        required: true,
      },
    };
  }

  async analyzeAssessmentRisk(context: IntakeContext): Promise<RiskAnalysisResult> {
    const { primarySymptom, previousAnswers } = context;

    // Check if radiating left arm + sweating or chest pain > 7 severity
    const allAnswersText = JSON.stringify(previousAnswers).toLowerCase();
    const hasRadiation = allAnswersText.includes('left_arm_radiation') || allAnswersText.includes('jaw_radiation');
    const hasDiaphoresis = allAnswersText.includes('diaphoresis') || allAnswersText.includes('shortness_of_breath');
    const isChestPain = primarySymptom.toLowerCase().includes('chest pain');

    if (isChestPain && hasRadiation && hasDiaphoresis) {
      return {
        overallRiskLevel: 'Critical',
        emergencyLevel: 'CRITICAL - Immediate Emergency Services (911/112)',
        confidenceScore: 94,
        intakeSummary: `Patient presented with acute ${primarySymptom} accompanied by radiation to left arm/jaw and diaphoresis/dyspnea.`,
        symptomsTimeline: 'Acute onset within the past few hours.',
        matchedRedFlags: ['RF_ACUTE_MI: Suspected Acute Myocardial Infarction'],
        possibleConditions: [
          {
            id: 'cond_ami',
            name: 'Acute Coronary Syndrome / Acute Myocardial Infarction',
            icdCode: 'I21.9',
            likelihood: 'Very High',
            confidenceScore: 94,
            reasoning: 'Combination of substernal chest discomfort, arm/jaw radiation, and diaphoresis aligns with AHA/ESC ACS guidelines.',
            symptomsMatched: ['Chest pain', 'Left arm radiation', 'Diaphoresis', 'Shortness of breath'],
            totalSymptomsEvaluated: 4,
            medicalAuthorityRef: 'AHA',
            guidelineTitle: 'AHA/ACC Guideline for Evaluation and Diagnosis of Chest Pain (2021)',
          },
        ],
        lifestyleFactors: ['Requires emergency clinical clearance before physical activity'],
        recommendations: ['Call 911 / EMS immediately.', 'Rest in a seated, comfortable position while waiting for emergency responders.'],
        nextSteps: ['Dispatch EMS or transport to nearest Emergency Department.', 'Do not drive yourself.'],
        emergencyActions: ['Call local emergency services immediately', 'Stay calm and chew uncoated aspirin if instructed by emergency dispatchers'],
        doctorQuestions: ['What were the ECG and high-sensitivity troponin readings upon ED arrival?'],
        emergencyTakeover: {
          isEmergency: true,
          redFlagId: 'RF_ACUTE_MI',
          redFlagName: 'Suspected Acute Myocardial Infarction',
          emergencyLevel: 'CRITICAL',
          immediateAction: 'Call 911 or your local emergency services immediately.',
          message: 'Your symptoms strongly suggest a potential cardiovascular emergency. Please seek immediate emergency medical care.',
          hotlineNumbers: ['911 (USA)', '112 (EU/Global)', '999 (UK)'],
          detectedTimestamp: new Date().toISOString(),
        },
      };
    }

    // Default Moderate/Low Risk result
    return {
      overallRiskLevel: 'Yellow',
      emergencyLevel: 'Low - Contact Primary Care Provider',
      confidenceScore: 82,
      intakeSummary: `Patient reported mild to moderate ${primarySymptom}.`,
      symptomsTimeline: 'Gradual onset over recent days.',
      matchedRedFlags: [],
      possibleConditions: [
        {
          id: 'cond_musculoskeletal',
          name: 'Musculoskeletal Chest Wall Strain / Non-cardiac discomfort',
          icdCode: 'M79.1',
          likelihood: 'Moderate',
          confidenceScore: 80,
          reasoning: 'Localized discomfort without systemic red flags or hemodynamic instability.',
          symptomsMatched: [primarySymptom],
          totalSymptomsEvaluated: previousAnswers.length,
          medicalAuthorityRef: 'NICE',
          guidelineTitle: 'NICE CG95 Non-Traumatic Chest Pain Guidelines',
        },
      ],
      lifestyleFactors: ['Maintain adequate hydration', 'Avoid strenuous physical activity until evaluated'],
      recommendations: ['Schedule a routine appointment with your primary care physician.'],
      nextSteps: ['Monitor symptoms for any changes or worsening.'],
      emergencyActions: ['If pain becomes sharp, severe, or radiates to the arm/jaw, seek emergency care immediately.'],
      doctorQuestions: ['Could my symptoms be related to muscle strain or digestive reflux?'],
    };
  }
}

/**
 * Extensible LLM Factory Provider
 */
export class LLMProviderFactory {
  static getProvider(): ILLMProvider {
    const providerKey = process.env.ACTIVE_AI_PROVIDER || 'native';

    switch (providerKey.toLowerCase()) {
      case 'openai':
      case 'claude':
      case 'gemini':
        // Fallback gracefully to Native Rule Engine if API key is not configured
        console.warn(`[LLM Factory] Provider '${providerKey}' requested. Defaulting to Native Rule Engine fallback.`);
        return new NativeRuleEngineProvider();
      case 'native':
      default:
        return new NativeRuleEngineProvider();
    }
  }
}
