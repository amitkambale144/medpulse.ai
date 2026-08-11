# MedPulse AI - System Architecture & LLM Strategy

## 1. High-Level Architecture Overview

MedPulse AI utilizes a decoupled, 4-tier modular architecture designed for maximum reliability, speed, and safety.

```mermaid
graph TD
    Client[Next.js App Router Client - Apple-like UI] <--> API[Next.js API Routes / Middleware]
    API <--> Auth[Auth & Security: JWT + RBAC + Rate Limit]
    API <--> Engine[Dynamic Medical Engine]
    
    subgraph Medical Core
        Engine <--> Rules[Modular Knowledge Base: AHA, ESC, NICE, NIH]
        Engine <--> LLM[LLM Provider Abstraction Layer]
    end
    
    LLM <--> OpenAI[OpenAI API Adapter]
    LLM <--> Claude[Claude API Adapter]
    LLM <--> Gemini[Gemini API Adapter]
    LLM <--> Native[Native Clinical Rule Engine Fallback]
    
    API <--> DB[(Prisma ORM / Supabase PostgreSQL)]
```

---

## 2. LLM Provider Abstraction Strategy

To ensure zero vendor lock-in and 100% availability even during external API outages, MedPulse AI uses a unified `ILLMProvider` interface.

```typescript
export interface ILLMProvider {
  name: string;
  generateDynamicQuestion(params: DynamicQuestionParams): Promise<DynamicQuestionResponse>;
  analyzeRiskAndConditions(params: RiskAnalysisParams): Promise<RiskAnalysisResponse>;
}
```

### Hot-Swappable AI Backends
1. **Native Clinical Rule Engine (Default & Fallback)**: Operates 100% offline using deterministic decision trees and AHA/ESC/NICE rule matrices. Zero cost, instantaneous (< 10ms), 100% reproducible.
2. **OpenAI Provider**: Connected via standard REST API (`gpt-4o-mini` / `gpt-4o`).
3. **Claude Provider**: Connected via Anthropic API (`claude-3-5-sonnet`).
4. **Gemini Provider**: Connected via Google Generative AI (`gemini-1.5-flash`).

Changing the active provider requires modifying a single environment variable (`ACTIVE_AI_PROVIDER=native|openai|claude|gemini`) without touching any UI code or API endpoints.

---

## 3. Layer Separation & Security Boundaries
- **Layer 1: View Layer (`src/app/`, `src/components/`)**: Pure UI rendering (Apple-like Glassmorphism, dark/light modes, animations). No clinical logic or raw SQL queries.
- **Layer 2: API & Controller Layer (`src/app/api/`)**: Validation, rate-limiting, JWT authentication verification, request sanitization.
- **Layer 3: Medical Intelligence Layer (`src/lib/medical/`, `src/lib/engine/`, `src/lib/llm/`)**: Rule calculation, emergency red-flag checking, risk score math, prompt building.
- **Layer 4: Data Layer (`src/lib/db/`, `prisma/`)**: Database connection pooling, models, audit logging, user credentials encryption.
