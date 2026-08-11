# MedPulse AI - Zero-Cost Cloud Deployment & Infrastructure Blueprint

## 1. Zero-Cost Deployment Architecture

As mandated, MedPulse AI is designed to run 100% free of charge without purchasing custom domains or paying monthly hosting subscriptions.

```mermaid
graph TD
    Client[Patient / Browser] --> Vercel[Vercel Free Tier: *.vercel.app]
    Vercel <--> API[Next.js App Router Serverless Functions]
    API <--> Supabase[(Supabase Free PostgreSQL)]
    
    subgraph Zero Cost Hosting
        Vercel
        Supabase
    end
```

---

## 2. Step-by-Step Deployment Options

### Option A: Vercel + Supabase (Recommended Free Path)
1. **Database Setup (Supabase)**:
   - Create a free account at [supabase.com](https://supabase.com).
   - Create a new project "MedPulse AI".
   - Copy your PostgreSQL Connection String (`DATABASE_URL`).
2. **Frontend & API Setup (Vercel)**:
   - Sign in to [vercel.com](https://vercel.com) using GitHub.
   - Import your MedPulse AI repository.
   - Configure Environment Variables (`DATABASE_URL`, `JWT_SECRET`, `ACTIVE_AI_PROVIDER=native`).
   - Click **Deploy**. Vercel will provide your live URL (e.g. `https://medpulse-ai.vercel.app`).

### Option B: Render / Railway All-in-One (Alternative Free Path)
1. Create a free web service at [render.com](https://render.com).
2. Connect your repository and select the included `Dockerfile`.

---

## 3. Environment Variables Reference

| Variable | Description | Default Value | Required |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection URL | `postgresql://postgres:password@localhost:5432/medpulse` | Yes |
| `JWT_SECRET` | 32+ char secret key for JWT signing | `medpulse-ai-production-secret-key-32chars!` | Yes |
| `ACTIVE_AI_PROVIDER` | AI provider selector (`native`, `openai`, `claude`, `gemini`) | `native` | Yes |
| `OPENAI_API_KEY` | Optional OpenAI API Key | `sk-...` | No |
| `CLAUDE_API_KEY` | Optional Anthropic API Key | `sk-ant-...` | No |
| `GEMINI_API_KEY` | Optional Google Gemini API Key | `AIzaSy...` | No |
