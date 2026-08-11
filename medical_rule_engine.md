# MedPulse AI - Modular Medical Rule Engine & Adaptive Learning Architecture

## 1. Engine Overview

The Medical Rule Engine is a standalone clinical decision layer. It evaluates user intake data against evidence-based rules (AHA, ESC, NICE, NIH) and continuously improves its accuracy based on user reviews and physician diagnosis feedback.

---

## 2. Adaptive Learning & Feedback Loop Algorithm

```mermaid
graph TD
    Intake[User Symptom Intake] --> Engine[Rule Engine Evaluation]
    Engine --> Output[Assessment & Risk Report]
    
    Output --> Feedback[User / Physician Diagnosis Feedback]
    Feedback --> FeedbackStore[Feedback & Outcome Database]
    
    FeedbackStore --> Adjuster[Accuracy Weight Adjuster]
    Adjuster --> RuleWeights[Updated Rule Weight Modifiers]
    RuleWeights --> Engine
```

### Self-Improvement Mechanics:
1. **Outcome Feedback Capture**: Users and physicians can submit post-assessment outcomes (e.g. "Diagnosed by doctor as GERD rather than Angina").
2. **Confidence Refinement**: Conditions that are confirmed positive receive weight boosts (`+0.05` confidence multiplier); false positives receive penalty adjustments (`-0.08` multiplier).
3. **Red Flag Integrity**: Emergency triggers remain locked to strict AHA/ESC clinical thresholds for zero-compromise emergency safety.
