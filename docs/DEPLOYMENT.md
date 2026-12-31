# WahanAlert — Deployment Guide

1. Provision a PostgreSQL database and set `DATABASE_URL` and `AUTH_SECRET` in environment variables.
2. Run `npx prisma migrate deploy` and `npx prisma db seed`.
3. Configure optional notification adapters (`FIREBASE_*`, `SMS_*`, `EMAIL_*`, `WHATSAPP_*`).
4. Build and start with `npm run build` and `npm run start` (or deploy to Vercel / Node.js hosting).
