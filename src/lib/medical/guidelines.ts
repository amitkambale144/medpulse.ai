/**
 * MedPulse AI - Modular Clinical Knowledge & Guidelines Layer
 * 
 * References:
 * - AHA (American Heart Association) - Acute Coronary Syndrome & Cardiovascular Triage
 * - ESC (European Society of Cardiology) - Acute Chest Pain & Dyspnea Guidelines
 * - NICE (National Institute for Health & Care Excellence) - Acute Triage (CG95, NG51 Sepsis)
 * - NIH / MedlinePlus - General Medical Taxonomy & Differential Diagnosis
 */

export type MedicalAuthority = 'AHA' | 'ESC' | 'NICE' | 'NIH' | 'MedlinePlus';

export type RiskLevel = 'Green' | 'Yellow' | 'Orange' | 'Red' | 'Critical';

export interface GuidelineReference {
  id: string;
  authority: MedicalAuthority;
  title: string;
  code?: string;
  url: string;
  summary: string;
  category: 'Cardiovascular' | 'Neurological' | 'Respiratory' | 'Systemic' | 'General';
}

export interface RedFlagRule {
  id: string;
  name: string;
  category: string;
  primarySymptoms: string[];
  requiredSecondarySymptoms?: string[];
  minimumAge?: number;
  emergencyAction: string;
  guidelineId: string;
}

export const CLINICAL_GUIDELINES: Record<string, GuidelineReference> = {
  AHA_ACS_2021: {
    id: 'AHA_ACS_2021',
    authority: 'AHA',
    title: 'AHA/ACC Guideline for the Evaluation and Diagnosis of Chest Pain',
    code: 'AHA-2021-CP',
    url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001029',
    summary: 'Establishes rapid triage pathways for acute chest pain, anginal equivalents, and high-risk cardiovascular red flags.',
    category: 'Cardiovascular',
  },
  ESC_NSTE_ACS: {
    id: 'ESC_NSTE_ACS',
    authority: 'ESC',
    title: 'ESC Guidelines for the Management of Acute Coronary Syndromes in Patients Presenting Without Persistent ST-Segment Elevation',
    code: 'ESC-2020-NSTEACS',
    url: 'https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines',
    summary: 'Rapid risk stratification protocols for non-ST-elevation acute coronary syndrome.',
    category: 'Cardiovascular',
  },
  NICE_CG95: {
    id: 'NICE_CG95',
    authority: 'NICE',
    title: 'Chest Pain of Recent Onset: Assessment and Diagnosis (CG95)',
    code: 'NICE-CG95',
    url: 'https://www.nice.org.uk/guidance/cg95',
    summary: 'Clinical decision framework for assessing non-traumatic acute chest pain in primary and secondary care.',
    category: 'Cardiovascular',
  },
  NICE_NG51_SEPSIS: {
    id: 'NICE_NG51_SEPSIS',
    authority: 'NICE',
    title: 'Sepsis: Recognition, Diagnosis and Early Management (NG51)',
    code: 'NICE-NG51',
    url: 'https://www.nice.org.uk/guidance/ng51',
    summary: 'Criteria for identifying red flag sepsis signs in patients with infection.',
    category: 'Systemic',
  },
  NIH_STROKE_FAST: {
    id: 'NIH_STROKE_FAST',
    authority: 'NIH',
    title: 'NINDS Stroke Recognition and Acute Management (FAST)',
    code: 'NIH-NINDS-FAST',
    url: 'https://www.stroke.nih.gov/',
    summary: 'Facial drooping, Arm weakness, Speech difficulty, Time to call emergency services.',
    category: 'Neurological',
  },
};

export const CRITICAL_RED_FLAGS: RedFlagRule[] = [
  {
    id: 'RF_ACUTE_MI',
    name: 'Suspected Acute Myocardial Infarction',
    category: 'Cardiovascular',
    primarySymptoms: ['chest_pain', 'substernal_pressure'],
    requiredSecondarySymptoms: ['left_arm_radiation', 'diaphoresis', 'shortness_of_breath'],
    emergencyAction: 'Please call your local emergency services (911/112) or go to the nearest emergency department immediately.',
    guidelineId: 'AHA_ACS_2021',
  },
  {
    id: 'RF_ACUTE_STROKE',
    name: 'Suspected Acute Stroke (FAST)',
    category: 'Neurological',
    primarySymptoms: ['facial_droop', 'unilateral_arm_weakness', 'speech_difficulty'],
    emergencyAction: 'Stroke is a medical emergency. Call 911 / EMS immediately. Note the exact time symptoms started.',
    guidelineId: 'NIH_STROKE_FAST',
  },
  {
    id: 'RF_SEVERE_DYSPNEA',
    name: 'Acute Severe Respiratory Failure',
    category: 'Respiratory',
    primarySymptoms: ['severe_shortness_of_breath', 'inability_to_speak_sentences'],
    emergencyAction: 'Severe breathing difficulty requires immediate emergency medical attention. Call EMS immediately.',
    guidelineId: 'ESC_NSTE_ACS',
  },
  {
    id: 'RF_SEPSIS_RED',
    name: 'Suspected Severe Systemic Infection / Sepsis',
    category: 'Systemic',
    primarySymptoms: ['high_fever', 'confusion', 'extreme_chills_rigors'],
    requiredSecondarySymptoms: ['rapid_breathing', 'severe_weakness'],
    emergencyAction: 'Possible sepsis detected. Seek emergency medical care immediately.',
    guidelineId: 'NICE_NG51_SEPSIS',
  },
];

export const RISK_LEVEL_CONFIG: Record<RiskLevel, { color: string; badgeClass: string; description: string; emergencyLevel: string }> = {
  Green: {
    color: '#10B981',
    badgeClass: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400',
    description: 'Mild symptoms unlikely to indicate a serious condition. Self-care and routine monitoring recommended.',
    emergencyLevel: 'None - Self Care / Routine Doctor Visit',
  },
  Yellow: {
    color: '#F59E0B',
    badgeClass: 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400',
    description: 'Moderate symptoms requiring non-urgent evaluation by a primary care physician within 24–48 hours.',
    emergencyLevel: 'Low - Contact Primary Care Provider',
  },
  Orange: {
    color: '#F97316',
    badgeClass: 'bg-orange-500/10 text-orange-600 border-orange-500/20 dark:text-orange-400',
    description: 'Elevated risk requiring prompt medical evaluation at an Urgent Care clinic or specialist within 12–24 hours.',
    emergencyLevel: 'Moderate - Visit Urgent Care / Specialist',
  },
  Red: {
    color: '#EF4444',
    badgeClass: 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400',
    description: 'High risk symptoms requiring immediate clinical evaluation in an Emergency Department.',
    emergencyLevel: 'High - Emergency Department Visit Needed',
  },
  Critical: {
    color: '#DC2626',
    badgeClass: 'bg-rose-600 text-white animate-pulse border-rose-700',
    description: 'CRITICAL EMERGENCY. Life-threatening symptoms detected requiring instant EMS (911/112) activation.',
    emergencyLevel: 'CRITICAL - Immediate Emergency Services (911/112)',
  },
};
