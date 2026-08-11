# MedPulse AI - System Requirements & Domain Model Specification

## 1. Executive Summary & Cost Constraints
MedPulse AI is a clinical-grade AI medical symptom checker and risk assessment application.
**Deployment & Cost Directive**: 0$ infrastructure footprint. All deployments will utilize free-tier cloud platforms (Vercel subdomains `*.vercel.app`, Supabase free PostgreSQL, Render/Railway free tiers) with zero domain purchase costs.

---

## 2. Functional Requirements (FR)

### FR-1: Dynamic Conversational Symptom Intake
- **FR-1.1**: Provide a human-like, non-robotic initial prompt ("Hello Sarah, I'm here to understand your symptoms. I'll ask questions one by one. Take your time. How are you feeling today?").
- **FR-1.2**: Generate follow-up questions dynamically based on prior responses and medical rule evaluation.
- **FR-1.3**: Support multi-select, single-select, numeric scale (pain 1-10), duration, and text inputs.

### FR-2: Immediate Red-Flag Emergency Takeover
- **FR-2.1**: Evaluate every symptom response in real-time against critical emergency rules.
- **FR-2.2**: If emergency triggers match (ACS, Stroke FAST, Respiratory Distress, Sepsis), immediately pause questioning and display:
  > "Your symptoms may represent a medical emergency. Please call your local emergency services or go to the nearest emergency department immediately."
- **FR-2.3**: Display emergency hotlines (911, 112, 999) and immediate step-by-step action guidance.

### FR-3: Multi-Factor Risk Analysis & Stratification
- **FR-3.1**: Compute condition likelihoods, reasoning breakdown, symptom match percentages, and confidence scores (0-100%).
- **FR-3.2**: Assign one of 5 visual risk levels with distinct color coding:
  - 🟢 **Green (Low Risk)**
  - 🟡 **Yellow (Moderate Risk)**
  - 🟠 **Orange (Elevated Risk)**
  - 🔴 **Red (High Risk)**
  - 🚨 **Critical (Emergency)**
- **FR-3.3**: Provide actionable next steps, emergency advice, and structured questions for the patient's doctor.

### FR-4: AI Clinical Report & Multi-Channel Export
- **FR-4.1**: Generate a comprehensive report summarizing Intake, Timeline, Risk Level, Possible Conditions, Lifestyle Factors, Medical History, and Recommendations.
- **FR-4.2**: Enable PDF export (`.pdf`), native browser printing, direct share links, and secure local/cloud saving.

### FR-5: Role-Based Access & Admin Portal
- **FR-5.1**: Role separation: `patient`, `physician`, `admin`.
- **FR-5.2**: Patient Dashboard for viewing past assessments, risk trends, and profile details.
- **FR-5.3**: Admin Panel for user management, assessment logs review, feedback monitoring, live medical rule updates, and security audit logs.

---

## 3. Non-Functional Requirements (NFR)

### NFR-1: Performance & Responsiveness
- **NFR-1.1**: Dynamic question evaluation response time < 200ms.
- **NFR-1.2**: Mobile-first, fully responsive design optimized for iOS/Android smartphones, tablets, and desktop displays.
- **NFR-1.3**: Smooth Apple-like UI with glassmorphism effects, fluid transitions, light & dark modes.

### NFR-2: Security & Privacy
- **NFR-2.1**: Encrypt sensitive medical intake and user credentials (JWT, BCrypt salt round 12).
- **NFR-2.2**: Role-Based Access Control (RBAC) middleware protecting API routes and pages.
- **NFR-2.3**: Rate limiting on authentication and intake endpoints (max 100 requests / 15 minutes).
- **NFR-2.4**: Audit logging for sensitive administrative actions.

---

## 4. User Personas & Core Journeys

```mermaid
journey
    title Patient Symptom Intake Journey
    section Intake
      User lands on MedPulse AI: 5: Patient
      Greeting & human-like intro: 5: Patient
    section Assessment
      Enters initial symptom: 4: Patient
      Answers adaptive dynamic questions: 5: Patient
    section Analysis
      Real-time red-flag emergency check: 5: System
      Generates Risk Score & Differential: 5: System
    section Action
      Views Apple-like Glassmorphism Report: 5: Patient
      Downloads PDF report for Doctor: 5: Patient
```
