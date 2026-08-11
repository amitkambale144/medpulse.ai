# MedPulse AI - Relational Database Schema & Data Model

## 1. Schema Overview

MedPulse AI uses PostgreSQL (via Prisma ORM / Supabase) to store user data, clinical intake sessions, reports, medical rules, and audit trails.

```mermaid
erDiagram
    User ||--o| PatientProfile : "has"
    User ||--o{ AssessmentSession : "conducts"
    User ||--o{ AuditLog : "triggers"
    AssessmentSession ||--o{ SymptomAnswer : "contains"
    AssessmentSession ||--o| AssessmentReport : "generates"
    AssessmentReport ||--o{ PossibleCondition : "identifies"
    MedicalRule ||--o{ Question : "governs"
```

---

## 2. Table Definitions & Relations

### Users & Profiles
- **`User`**: Core identity table (`id`, `email`, `passwordHash`, `role` [`patient`, `physician`, `admin`], `name`, `createdAt`).
- **`PatientProfile`**: Detailed health profile (`age`, `gender`, `heightCm`, `weightKg`, `bloodType`, `chronicConditions`, `currentMedications`, `allergies`, `smokingStatus`).

### Clinical Assessments & Reports
- **`AssessmentSession`**: Tracks intake session state (`id`, `userId`, `status` [`active`, `emergency_takeover`, `completed`], `primarySymptom`, `startedAt`, `completedAt`).
- **`SymptomAnswer`**: Granular question responses (`id`, `sessionId`, `questionId`, `questionText`, `answerValue`).
- **`AssessmentReport`**: Immutable clinical output (`id`, `sessionId`, `overallRiskLevel`, `emergencyLevel`, `confidenceScore`, `emergencyTakeoverData`, `recommendations`, `doctorQuestions`, `pdfUrl`).

### Knowledge & Audit Rules
- **`MedicalRule`**: Clinical decision rules (`id`, `name`, `authority`, `category`, `redFlagId`, `ruleConditionJson`).
- **`AuditLog`**: Security and compliance log (`id`, `userId`, `action`, `resource`, `ipAddress`, `timestamp`).
