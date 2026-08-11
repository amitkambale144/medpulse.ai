# MedPulse AI - REST API Endpoint Documentation

## 1. Authentication Endpoint (`/api/auth`)
- **`POST /api/auth`**: Perform login or user registration.
  - **Body (Login)**: `{ "action": "login", "email": "patient@medpulse.ai", "password": "Patient123!" }`
  - **Response**: `{ "success": true, "user": {...}, "token": "JWT_TOKEN" }`

---

## 2. Dynamic Question Endpoint (`/api/assessment/question`)
- **`POST /api/assessment/question`**: Evaluates prior intake context and returns the next dynamic question or emergency takeover.
  - **Body**: `{ "primarySymptom": "Chest Pain", "previousAnswers": [...] }`
  - **Response**: `{ "success": true, "question": {...}, "isTakeoverEmergency": false }`

---

## 3. Reports API (`/api/reports`)
- **`POST /api/reports`**: Compiles intake data into a structured assessment report with differential diagnoses and recommendations.

---

## 4. Rules Feedback Learning API (`/api/rules/feedback`)
- **`POST /api/rules/feedback`**: Submits user or physician review outcome to update rule accuracy multipliers.

---

## 5. Admin Governance API (`/api/admin`)
- **`GET /api/admin`**: Requires `Authorization: Bearer <ADMIN_JWT>`. Returns system analytics and governance logs.
