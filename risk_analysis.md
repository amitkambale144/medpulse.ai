# MedPulse AI - Risk Analysis & Red-Flag Emergency Takeover Engine

## 1. Overview
The Risk Analysis Engine synthesizes primary symptoms, intake answers, patient health history, and clinical rule engine outputs into a structured, color-coded risk assessment.

---

## 2. Risk Level Matrix & Action Requirements

| Risk Level | Color Code | Emergency Level | Recommended Action |
| :--- | :--- | :--- | :--- |
| 🟢 **Green** | `#10B981` | None | Self-care & routine primary care monitoring |
| 🟡 **Yellow** | `#F59E0B` | Low | Non-urgent Primary Care Physician visit within 24-48 hours |
| 🟠 **Orange** | `#F97316` | Moderate | Urgent Care clinic or specialist visit within 12-24 hours |
| 🔴 **Red** | `#EF4444` | High | Same-day Emergency Department evaluation |
| 🚨 **Critical** | `#DC2626` | CRITICAL | Immediate EMS (911/112) activation & Emergency Department |

---

## 3. Emergency Takeover Protocol

> [!CAUTION]
> **Immediate Triage Protocol**: If a critical red flag is identified (e.g. Acute Coronary Syndrome, Acute Stroke FAST, Respiratory Failure, Sepsis), questioning is immediately halted.

### Screen Display Message:
> *"Your symptoms may represent a medical emergency. Please call your local emergency services or go to the nearest emergency department immediately."*
