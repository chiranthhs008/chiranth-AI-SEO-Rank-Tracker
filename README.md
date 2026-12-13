# Rank Pilot — AI SEO Rank Tracker (MERN)

Full-stack MERN project: users add a website + keywords, the app checks Google rankings (country/device), stores history, shows trends on a dashboard, and uses AI to suggest improvements.

## screenshot
<img width="1905" height="867" alt="project screenshot 4" src="https://github.com/user-attachments/assets/38551db8-a05b-4530-9785-4fdef6dc9dc4" />
<img width="1907" height="867" alt="project screen 5" src="https://github.com/user-attachments/assets/4aa0f372-05bc-4b6a-820a-d009bdd80b34" />

## Project structure

```
rank-pilot/
├─ backend/                 Node + Express + MongoDB API (port 5000)
│  ├─ server.js             entry point
│  ├─ workers/rankChecker.js daily 2:00 AM rank-check worker
│  ├─ services/             serpService.js (Serper/SerpApi), rankCheckService.js
│  ├─ lib/                  mailer.js, emailTemplates.js (HTML email alerts)
│  ├─ models/ controllers/ routes/ middleware/ config/
│  ├─ package.json
│  └─ .env.example          copy this to .env and fill values
└─ frontend/                React + Vite + Tailwind (port 5173)
   ├─ package.json
   ├─ vite.config.js        proxies /api -> http://localhost:5000
   └─ src/
```

## Prerequisites (install first)

1. **Node.js LTS** — https://nodejs.org (tick "Add to PATH"). Verify in PowerShell: `node -v` and `npm -v`
2. **MongoDB** — either:
   - **Option A (easiest, cloud):** MongoDB Atlas https://www.mongodb.com/atlas — create free cluster, database user, Network Access allow 0.0.0.0/0, copy connection string.
   - **Option B (local):** Install MongoDB Community + Compass, it runs as a Windows service. URI: `mongodb://127.0.0.1:27017/rankpilot`

Optional keys (app works without them — mock fallback / email skipped):
- `SERPER_API_KEY` or `SERPAPI_KEY` — real Google rankings (`SERP_PROVIDER=serper|serpapi`)
- `SMTP_*` — email alerts (Mailtrap/SendGrid/Gmail)
- `GEMINI_API_KEY` — AI suggestions
- `STRIPE_*` — Pro subscription checkout

## Run on Windows (PowerShell)

### Terminal 1 — Backend

```powershell
cd C:\path\to\rank-pilot\backend
Copy-Item .env.example .env
# edit .env in Notepad: JWT_SECRET=any-long-secret, MONGO_URI=your-mongo-uri
npm install
npm run dev
```

You should see `MongoDB Connected` and `Server running on port 5000`.
Check: http://localhost:5000/api/health → `{"status":"ok"}`

### Terminal 2 — Frontend

```powershell
cd C:\path\to\rank-pilot\frontend
npm install
npm run dev
```

Open http://localhost:5173 → Register → you are logged in → Dashboard.

### Terminal 3 — Rank-check worker (optional)

Only needed for automatic daily checks. Manual "Check now" works without it.

```powershell
cd C:\path\to\rank-pilot\backend
npm run worker
```

## Environment variables (backend/.env)

```
PORT=5000
MONGO_URI=
JWT_SECRET=make-this-long-and-random
CLIENT_URL=http://localhost:5173
NODE_ENV=development
GEMINI_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_PRO_PRICE_ID=
STRIPE_WEBHOOK_SECRET=
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
SMTP_FROM=noreply@rankpilot.com
SERP_PROVIDER=serper
SERPER_API_KEY=
SERPAPI_KEY=
```

## Features

- JWT auth, projects (domain/country/language/device), keywords add/import-CSV/delete
- Daily cron + manual rank checks, history charts, current/best position, change
- Competitor tracking, AI keyword suggestions/clustering/content ideas, weekly insights, on-page audit
- Email alerts for drops/gains >= 5 positions (Settings → Test Alert Email)
- Daily check limits: Free 5/day, Pro 1000/day; CSV/PDF export; Stripe Pro ($19/mo)

## Troubleshooting

- `npm is not recognized` → reinstall Node.js LTS, close and reopen PowerShell.
- Backend exits on Mongo error → MongoDB not running or wrong `MONGO_URI`.
- `EADDRINUSE 5000/5173` → another app uses the port; close it or change `PORT` in `.env`.
- Login fails → make sure backend terminal is running and http://localhost:5000/api/health works.
- No real rankings → add SERPER_API_KEY/SERPAPI_KEY; without keys the app uses mock positions so the UI still works.
- No emails → fill `SMTP_*` values; without them emails are skipped (logged in console).
