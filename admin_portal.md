# MedPulse AI - Enterprise Admin Portal & Knowledge Governance

## 1. Overview
The Admin Portal provides system administrators and clinical directors with real-time oversight of user accounts, intake sessions, emergency red-flag triggers, security audit logs, and live medical rule configurations.

---

## 2. Admin Modules & RBAC Security

```mermaid
graph TD
    Admin[Admin Login] --> Guard{RBAC Middleware Check}
    Guard -->|Authorized: ADMIN| Portal[Admin Panel Dashboard]
    Guard -->|Unauthorized| Denied[403 Forbidden]
    
    Portal --> Mod1[User & Role Management]
    Portal --> Mod2[Assessment & Red-Flag Audit Logs]
    Portal --> Mod3[Security Audit Trails]
    Portal --> Mod4[Live Medical Rules Management]
```

### Governance Capabilities:
- **User Role Assignment**: Elevate patients to physicians or administrators.
- **Audit Logging**: Trace all data access, profile updates, and login attempts with timestamp and IP origin.
- **Live Rule Updates**: Adjust rule JSON definitions without redeploying frontend code.
