# MedPulse AI - Patient Profile & Health History Module

## 1. Overview
The Patient Profile module manages patient health demographics, baseline clinical parameters, active chronic conditions, current medications, known allergies, lifestyle indicators, and emergency contacts.

---

## 2. Health Parameters & Weighting Matrix

| Parameter | Type | Clinical Importance | Rule Engine Impact |
| :--- | :--- | :--- | :--- |
| **Age** | Numeric | Baseline cardiovascular & stroke risk modifier | Age > 55 increases ACS & stroke weighting |
| **Gender** | Select | Atypical symptom presentation mapping | Women present more frequently with atypical ACS symptoms (nausea, fatigue, dyspnea) |
| **Chronic Conditions** | Multi-Tag | Comorbidity weighting (Diabetes, Hypertension, CAD, Asthma) | Hypertensive/Diabetic patients receive higher ACS risk weighting |
| **Current Medications** | Multi-Tag | Drug interaction & symptom masking | Beta-blockers can mask tachycardia in sepsis |
| **Allergies** | Multi-Tag | Treatment advice safety | Prevents recommending contra-indicated self-care measures |
| **Emergency Contact** | Text / Phone | Instant emergency SMS/call dispatch trigger | Displayed during critical emergency takeovers |
