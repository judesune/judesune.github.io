# Portfolio Contact Backend

Node.js + Express + PostgreSQL API that powers the contact form on `judesune.github.io`.

## Endpoints

- `GET /api/health` — Returns server status, active storage (`postgres` or `local-json`), and whether SMTP email notifications are enabled.
- `POST /api/contact` — Validates `{ nome, email, mensagem }`, stores the message in PostgreSQL (or `backend/data/messages.json` if `DATABASE_URL` is unset), and optionally sends an email via SMTP.
- `GET /api/messages` — Lists the 50 most recent messages when `x-api-key` matches `ADMIN_API_KEY`.

## Local Setup

```bash
cd backend
npm install
cp .env.example .env
npm start
```

If you have PostgreSQL running locally, set `DATABASE_URL` in `.env` — the table in `schema.sql` is created automatically on startup. If `DATABASE_URL` is omitted, messages are stored in `backend/data/messages.json` for quick local testing.

## Deploying to Production (for GitHub Pages)

GitHub Pages serves static files only, so host this `backend/` folder on **Render**, **Railway**, or **Fly.io** paired with a free PostgreSQL database (**Neon**, **Supabase**, or Render Postgres):

1. Deploy `backend/` as a Node web service (`npm install` / `npm start`).
2. Set `DATABASE_URL`, `ALLOWED_ORIGINS=https://judesune.github.io`, `ADMIN_API_KEY`, and optional `SMTP_*` env vars.
3. Update `CONTACT_API_URL` at the top of `script.js` with your deployed `/api/contact` URL.
