# MedPulse AI - Conversational Symptom Intake Engine

## 1. Dialogue Design Philosophy

The MedPulse AI intake engine replaces rigid static forms with a empathetic, human-like conversational experience.

### Example Intake Greeting:
> *"Hello Sarah."*
> *"I'm here to understand your symptoms."*
> *"I'll ask questions one by one. Take your time."*
> *"How are you feeling today?"*

---

## 2. Dynamic Question State Machine

```mermaid
stateDiagram-v2
    [*] --> InitialGreeting
    InitialGreeting --> PrimarySymptomInput
    PrimarySymptomInput --> EvaluateRuleEngine
    
    state EvaluateRuleEngine {
        [*] --> CheckRedFlags
        CheckRedFlags --> CriticalTakeover: Red Flags Present
        CheckRedFlags --> NextAdaptiveQuestion: No Red Flags
    }

    CriticalTakeover --> EmergencyModal
    NextAdaptiveQuestion --> RenderQuestionUI
    RenderQuestionUI --> UserAnswerInput
    UserAnswerInput --> EvaluateRuleEngine
    UserAnswerInput --> AssessmentComplete: Intake Sufficient
    AssessmentComplete --> GenerateReport
```

---

## 3. UI Features
- **Fluid Micro-Animations**: Smooth message slide-in transitions with Apple-style soft translucency.
- **Progress Tracking**: Non-intrusive step counter and completion percentage.
- **Input Flexibility**: Buttons for single-choice/multi-choice, interactive pain scale slider (1-10), duration selector, and free text input.
