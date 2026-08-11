# MedPulse AI - Security & Authentication Architecture

## 1. Safety & Privacy Principles

> [!IMPORTANT]
> **System Safety Assurance**: MedPulse AI is a self-contained web application operating inside the project folder (`scratch/medpulse-ai`). It does not modify system files, OS registry, hardware configurations, or scan external personal files.

---

## 2. Authentication & Cryptographic Standards

### Password Hashing
- Passwords are salted and hashed using **BCrypt** with a minimum work factor of 12 rounds. Plaintext passwords are never logged or stored in persistent storage.

### JSON Web Tokens (JWT)
- Session tokens are signed using `HS256` with a high-entropy secret (`JWT_SECRET`).
- Token expiry: 24 hours.
- Cookie flags: `HttpOnly`, `Secure` (in production), `SameSite=Strict`.

---

## 3. Role-Based Access Control (RBAC)

| Role | Accessible Routes & Actions |
| :--- | :--- |
| **`patient`** | Dynamic intake (`/assessment`), Patient Dashboard (`/dashboard`), Profile (`/profile`), Reports (`/reports`) |
| **`physician`** | Patient assessment review, clinical notes annotation |
| **`admin`** | User management (`/admin`), Security Audit Logs, System Analytics, Live Rule Management |

---

## 4. Threat Mitigations
- **Rate Limiting**: IP-based rate limiting (max 100 requests / 15 mins for API endpoints, max 5 attempts / 15 mins for login).
- **XSS Protection**: React automatic HTML escaping + custom string sanitization on user input.
- **CSRF Protection**: SameSite strict cookies + custom origin validation on mutating API requests (`POST`, `PUT`, `DELETE`).
