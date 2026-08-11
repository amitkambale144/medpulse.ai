# MedPulse AI - Clinical Guidelines & Medical Knowledge Architecture

## Overview
MedPulse AI relies on an evidence-based clinical knowledge layer grounded in peer-reviewed clinical practice guidelines from major medical institutions. This document details the mapping between symptoms, risk factors, emergency red flags, and clinical recommendations.

---

## 1. Guideline Sources & Mapping Matrix

| Source | Focus Area | Applied Clinical Logic |
| :--- | :--- | :--- |
| **AHA (American Heart Association)** | Acute Coronary Syndromes (ACS), Heart Failure, Arrhythmia | Anginal symptom classification, radiating chest discomfort, exertion-triggered dyspnea |
| **ESC (European Society of Cardiology)** | NSTE-ACS, Acute Chest Pain Stratification | High-sensitivity troponin equivalents, high-risk clinical presentation, rapid triage |
| **NICE (National Institute for Health & Care Excellence)** | CG95 Chest Pain, NG51 Sepsis, Stroke Triage | FAST protocol for acute stroke, NEWS2 score parameters for systemic deterioration |
| **NIH / MedlinePlus** | General Symptom Taxonomy, Comorbidity Risk Weighting | Primary symptom hierarchy, age-adjusted risk modifiers, differential diagnosis mapping |

---

## 2. Emergency Red Flag Triage Matrix

The following symptom combinations represent critical emergency states requiring immediate EMS activation:

```mermaid
graph TD
    Sub[Patient Symptom Intake] --> Evaluation{Rule Engine Evaluation}
    Evaluation -->|Red Flags Present| Emergency[CRITICAL RED FLAG TAKEOVER]
    Evaluation -->|Standard Symptoms| Stratification[Risk Level Scoring]
    
    Emergency --> Alert["CALL 911 / EMS IMMEDIATELY"]
    Stratification --> Green[Green: Low Risk]
    Stratification --> Yellow[Yellow: Moderate Risk]
    Stratification --> Orange[Orange: Elevated Risk]
    Stratification --> Red[Red: High Risk]
```

### Critical Emergency Triggers (Immediate Takeover)
1. **Acute Coronary Syndrome (ACS) / Myocardial Infarction**:
   - Severe pressure-like substernal chest pain > 10 mins.
   - Radiation to left arm, jaw, shoulder, or back.
   - Associated with cold diaphoresis, dyspnea, nausea.
2. **Acute Ischemic / Hemorrhagic Stroke (NICE / AHA FAST)**:
   - **F**acial drooping (sudden unilateral weakness).
   - **A**rm weakness or numbness.
   - **S**peech difficulty (dysarthria / aphasia).
   - **T**ime-critical emergency onset.
3. **Severe Respiratory Distress**:
   - Stridor, inability to speak full sentences, cyanosis, severe tachypnea.
4. **Anaphylaxis**:
   - Sudden lip/tongue swelling, stridor, urticaria, acute hypotension.
5. **Systemic Sepsis (NICE NG51)**:
   - High fever/hypothermia + altered mental status + tachypnea + extreme rigors.

---

## 3. Risk Level Definitions

- 🟢 **Green (Low Risk)**: Mild self-limiting symptoms. Self-care, routine primary care consultation if persistent.
- 🟡 **Yellow (Moderate Risk)**: Non-urgent clinical symptoms. Non-emergency clinic or primary care physician visit within 24-48 hours.
- 🟠 **Orange (Elevated Risk)**: Significant symptoms requiring urgent evaluation (Urgent Care / Specialist within 12-24 hours).
- 🔴 **Red (High Risk)**: Potentially serious condition needing same-day Emergency Department evaluation.
- 🚨 **Critical (Emergency)**: Immediate life-threatening emergency. Direct EMS (911 / local emergency services) activation.

---

## 4. Ethical & Medical Disclaimers
MedPulse AI provides symptom stratification and decision support, not definitive medical diagnosis. All outputs feature prominent clinical disclaimers urging users to consult licensed medical professionals for diagnostic evaluation.
