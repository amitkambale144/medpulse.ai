# MedPulse AI - Clinical Report Generation & PDF Export Architecture

## 1. Overview
The Report Generation module creates printable, downloadable, and shareable clinical assessment reports summarizing patient intake, timeline, risk level, differential diagnosis, lifestyle factors, and doctor questions.

---

## 2. Report Sections & Content Schema

```mermaid
graph TD
    Data[Intake & Risk Engine Data] --> Compiler[Report Compiler]
    
    Compiler --> Section1[1. Patient Demographics & Intake Summary]
    Compiler --> Section2[2. Risk Level & Emergency Alert Status]
    Compiler --> Section3[3. Possible Conditions & Clinical Reasoning]
    Compiler --> Section4[4. Lifestyle Factors & Medical History Impact]
    Compiler --> Section5[5. Recommendations & Next Steps]
    Compiler --> Section6[6. Structured Doctor Discussion Questions]
    
    Compiler --> PDF[Direct PDF Download to Device]
    Compiler --> Print[Native Browser Print View]
    Compiler --> Share[Encrypted Share Link]
```

---

## 3. Local Device Download Pipeline
- **Direct PDF Export**: Generates a clean, dual-column formatted PDF document (`MedPulse_Assessment_Report.pdf`) rendered directly in the user's browser without requiring server-side rendering fees.
- **Privacy First**: The PDF is generated locally on the patient's device for maximum data confidentiality.
