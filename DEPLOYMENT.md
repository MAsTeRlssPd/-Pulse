# 🚀 SevaPulse Deployment Guide

This guide will help you deploy the SevaPulse platform to the web.

## 🎨 Frontend: Vercel (Next.js)

Vercel is the best home for the SevaPulse frontend.

### 1. Link Your Repository
1.  Go to [vercel.com/new](https://vercel.com/new).
2.  Import your GitHub repository: `MAsTeRlssPd/-Pulse`.

### 2. Configure Monorepo Settings
During the import, configure these settings:
- **Framework Preset**: Next.js
- **Root Directory**: `frontend`
- **Build Command**: `next build`
- **Output Directory**: `.next`

### 3. Environment Variables
Add the following in the Vercel Dashboard:
- `NEXT_PUBLIC_API_URL`: The URL of your deployed backend (see below).

---

## ⚙️ Backend: Railway / Render (FastAPI + PG)

The backend requires PostgreSQL (PostGIS), Redis, and long-running Celery workers.

### 1. Recommendation: Railway
1.  Go to [Railway.app](https://railway.app/).
2.  **New Project** -> **GitHub Repo**.
3.  Add a **PostgreSQL** database and **Redis** service from the "New" menu.
4.  Railway will automatically detect the `backend/Dockerfile`.

### 2. Required Variables (Railway/Render)
- `DATABASE_URL`: (Auto-provided by Railway)
- `REDIS_URL`: (Auto-provided by Railway)
- `CLAUDE_API_KEY`: Your Anthropic API Key.
- `TWILIO_ACCOUNT_SID`: For escalations.

---

## 🔗 Connecting Them
Once your backend is live (e.g., `sevapulse-api.up.railway.app`), update the `NEXT_PUBLIC_API_URL` in your **Vercel** settings to this URL.

**Deployed!** Your citizens can now report issues on the live URL provided by Vercel.
