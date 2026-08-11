# MedPulse AI - Patient Dashboard & Analytics Architecture

## 1. Overview
The Patient Dashboard acts as the central command center for patients to review past symptom evaluations, track longitudinal risk trends, access health profile settings, and re-download PDF reports.

---

## 2. Dashboard Widgets & Features

```mermaid
graph TD
    User[Patient Login] --> Dashboard[Patient Dashboard Hub]
    
    Dashboard --> Stat1[Stat: Total Assessments Completed]
    Dashboard --> Stat2[Stat: Last Risk Score Level]
    Dashboard --> Stat3[Stat: Health Profile Healthiness Score]
    
    Dashboard --> History[Assessment History List]
    Dashboard --> Action[Quick Start New Intake]
    Dashboard --> PDF[Re-download Past PDF Reports]
```

### Key Analytics:
- **Risk Score History**: Visual timeline of risk categories over time.
- **Report Archives**: Instant client-side PDF re-generation for past sessions.
- **Profile Completeness Indicator**: Guidance to complete allergies and medication records.
