/**
 * MedPulse AI - Core Domain Data Types & Models
 */

import { RiskLevel, MedicalAuthority } from '../lib/medical/guidelines';

export type UserRole = 'patient' | 'physician' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PatientProfile {
  id: string;
  userId: string;
  age: number;
  gender: 'male' | 'female' | 'other' | 'prefer_not_to_say';
  heightCm?: number;
  weightKg?: number;
  bloodType?: string;
  chronicConditions: string[];
  currentMedications: string[];
  allergies: string[];
  smokingStatus: 'never' | 'former' | 'current';
  alcoholUsage: 'none' | 'occasional' | 'regular';
  exerciseFrequency: 'sedentary' | 'light' | 'moderate' | 'active';
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  createdAt: string;
  updatedAt: string;
}

export type QuestionType = 'single_choice' | 'multiple_choice' | 'scale_1_10' | 'duration' | 'text';

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
  associatedSymptoms?: string[];
  riskWeightModifier?: number;
  triggerRedFlagId?: string;
}

export interface DynamicQuestion {
  id: string;
  text: string;
  subtext?: string;
  type: QuestionType;
  category: string;
  options?: QuestionOption[];
  required: boolean;
  dependsOnSymptom?: string;
}

export interface SymptomAnswer {
  questionId: string;
  questionText: string;
  answerValue: string | string[] | number;
  selectedOptionIds?: string[];
  timestamp: string;
}

export interface PossibleCondition {
  id: string;
  name: string;
  icdCode?: string;
  likelihood: 'Low' | 'Moderate' | 'High' | 'Very High';
  confidenceScore: number; // 0 to 100
  reasoning: string;
  symptomsMatched: string[];
  totalSymptomsEvaluated: number;
  medicalAuthorityRef: MedicalAuthority;
  guidelineTitle: string;
}

export interface EmergencyTakeoverData {
  isEmergency: boolean;
  redFlagId: string;
  redFlagName: string;
  emergencyLevel: string;
  immediateAction: string;
  message: string;
  hotlineNumbers: string[];
  detectedTimestamp: string;
}

export interface AssessmentReport {
  id: string;
  sessionId: string;
  userId?: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  primarySymptom: string;
  intakeSummary: string;
  symptomsTimeline: string;
  overallRiskLevel: RiskLevel;
  emergencyLevel: string;
  confidenceScore: number;
  emergencyTakeover?: EmergencyTakeoverData;
  possibleConditions: PossibleCondition[];
  matchedRedFlags: string[];
  lifestyleFactors: string[];
  medicalHistorySummary: string[];
  recommendations: string[];
  nextSteps: string[];
  emergencyActions: string[];
  doctorQuestions: string[];
  disclaimer: string;
  createdAt: string;
}

export interface AssessmentSession {
  id: string;
  userId?: string;
  status: 'active' | 'emergency_takeover' | 'completed';
  primarySymptom?: string;
  answers: SymptomAnswer[];
  report?: AssessmentReport;
  startedAt: string;
  completedAt?: string;
}

export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  resource: string;
  ipAddress?: string;
  userAgent?: string;
  details?: string;
  timestamp: string;
}
