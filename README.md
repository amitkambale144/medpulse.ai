# 🩺 MedPulse AI — Next-Gen AI Medical Symptom & Risk Assessment System

> **A clinical-grade, Apple-inspired, privacy-first AI Medical Symptom Checker & Triage System grounded in AHA, ESC, NICE, NIH, and MedlinePlus guidelines.**

---

## 🌟 Key Features

- **Human-Like Dynamic Symptom Intake**: Empathetic, non-robotic step-by-step intake conversation with adaptive follow-up questions.
- **Immediate Red-Flag Emergency Takeover**: Instant takeover modal for critical emergencies (Acute Coronary Syndrome, Acute Stroke FAST, Severe Dyspnea, Sepsis).
- **Multi-Factor Risk Analysis**: 5-tier color-coded risk levels (🟢 `Green`, 🟡 `Yellow`, 🟠 `Orange`, 🔴 `Red`, 🚨 `Critical`).
- **Direct PDF Download to Device**: Export dual-column clinical assessment reports (`MedPulse_Assessment_Report.pdf`) directly onto the patient's device.
- **Adaptive Machine Learning Engine**: Learns from user feedback, doctor diagnoses, and post-assessment reviews to continuously refine rule accuracy.
- **Apple-Inspired Glassmorphism UI**: Backdrop blurs, light & dark themes, smooth transitions, and high-contrast accessibility.
- **Enterprise Admin Portal**: User role management, live rule updates, system performance metrics, and security audit logging.
- **Hot-Swappable AI Architecture**: Zero-downtime switching between Native Clinical Rule Engine, OpenAI (`gpt-4o`), Anthropic (`claude-3-5-sonnet`), and Google (`gemini-1.5-flash`).

---

## 📦 Project Architecture

```
scratch/medpulse-ai/
├── src/
│   ├── app/                    # Next.js App Router Pages & REST API Endpoints
│   ├── components/             # Apple-like UI Primitives, Intake Chat, Reports, Admin Panel
│   ├── lib/
│   │   ├── auth/               # JWT & Password Security Layer
│   │   ├── db/                 # Seed Scripts & Prisma Client
│   │   ├── engine/             # Medical Rule Engine & Risk Analyzer
│   │   ├── llm/                # Hot-Swappable LLM Provider Abstraction
│   │   ├── medical/            # Clinical Guidelines Mapping (AHA, ESC, NICE, NIH)
│   │   └── pdf/                # Local Device PDF Compiler
│   ├── tests/                  # Automated Verification Test Suite
│   └── types/                  # TypeScript Domain Data Models
├── docs/                       # Architecture, Guidelines, Security, API & Deployment Guides
├── prisma/                     # Database Schema
├── vercel.json                 # Vercel Deployment Settings
├── Dockerfile                  # Container Build Spec
└── README.md
```

---

## 🚀 Quick Start & Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Environment Setup**:
   ```bash
   cp .env.example .env.local
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run Verification Test Suite**:
   ```bash
   node src/tests/standalone_verifier.js
   ```

---

## 🌐 Zero-Cost Cloud Deployment

MedPulse AI can be hosted 100% free of charge:
- **Frontend & API**: Deploy on **Vercel** (`*.vercel.app` subdomains with 0$ domain cost).
- **Database**: Connect to **Supabase** (Free PostgreSQL).

See [`docs/deployment.md`](file:///C:/Users/amitr.AMIT.001/.gemini/antigravity/scratch/medpulse-ai/docs/deployment.md) for full instructions.

---

## ⚖️ Medical Disclaimer
MedPulse AI provides symptom risk stratification and clinical decision support for informational purposes only. It does not replace professional medical diagnosis, advice, or treatment. In a medical emergency, always call local emergency services (911 / 112) immediately.
