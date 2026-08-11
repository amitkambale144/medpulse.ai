# MedPulse AI - Developer & Contributor Guide

## 1. Code Standards & Architecture Guidelines
- **TypeScript Strict Mode**: All code in `src/` must adhere to strict type checking without `any` overrides where possible.
- **Component Isolation**: UI primitives live in `src/components/ui/` and must not contain raw SQL or business logic.
- **Clinical Rules Integrity**: Any modification to red flags in `src/lib/medical/guidelines.ts` must be accompanied by unit tests in `src/tests/`.

---

## 2. Adding a New Medical Rule

1. Open `src/lib/engine/MedicalRuleEngine.ts`.
2. Add your rule definition to the `rules` array:
   ```typescript
   {
     id: 'rule_stroke_fast',
     name: 'Acute Ischemic Stroke (FAST)',
     authority: 'NIH',
     category: 'Neurological',
     primarySymptoms: ['facial_droop', 'unilateral_arm_weakness'],
     secondarySymptoms: ['speech_difficulty'],
     baseConfidence: 95,
     icdCode: 'I63.9',
     learningWeightModifier: 1.0,
   }
   ```
3. Run the test suite:
   ```bash
   node src/tests/standalone_verifier.js
   ```
