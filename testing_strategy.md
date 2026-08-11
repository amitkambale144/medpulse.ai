# MedPulse AI - Automated & Manual Testing Strategy

## 1. Overview
The MedPulse AI testing suite validates clinical rule accuracy, emergency red-flag takeover execution, risk scoring math, JWT authentication security, and cross-browser PDF generation.

---

## 2. Test Execution Matrix

```mermaid
graph TD
    TestRunner[Automated Test Suite] --> Suite1[Unit Tests: Medical Rule Engine]
    TestRunner --> Suite2[Integration Tests: Risk Analyzer]
    TestRunner --> Suite3[Security Tests: JWT & RBAC Guard]
    TestRunner --> Suite4[System Tests: PDF Export Generator]
    
    Suite1 --> Pass1[✓ 100% Rule Math Accuracy]
    Suite2 --> Pass2[✓ Emergency Red Flags Triggered]
    Suite3 --> Pass3[✓ Unauthorized API Calls Blocked]
    Suite4 --> Pass4[✓ Valid PDF Download Blob Built]
```

### Critical Test Cases Covered:
1. **Red Flag Emergency Takeover Test**: Verifies that substernal chest pain with left arm radiation immediately triggers `Critical` risk and halts questioning.
2. **Adaptive Learning Test**: Verifies that positive/negative physician feedback updates rule weight modifiers.
3. **RBAC Guard Test**: Verifies non-admin tokens are denied access to `/api/admin`.
