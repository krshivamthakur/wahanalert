# WahanAlert — Project Structure

- `src/app/(public)/`: Public marketing & legal pages (`/`, `/about`, `/features`, `/pricing`, `/contact`, `/privacy-policy`, `/terms`).
- `src/app/(auth)/`: Owner authentication (`/login`, `/register`, `/forgot-password`, `/reset-password`).
- `src/app/dashboard/`: Authenticated owner dashboard (QR codes, alerts, notifications, fleet, drivers, vehicles, assignments, trips, live tracking, reports, settings, support).
- `src/app/scan/[qrCode]/` & `src/app/alert/[qrCode]/`: Public QR scan and alert submission pages (no app install required).
- `src/app/admin/`: Platform admin console (`/admin`, `/admin/users`, `/admin/qr-codes`, `/admin/alerts`, `/admin/subscriptions`).
- `src/app/api/`: REST route handlers for auth, QR codes, public scan/alerts, owner alerts, notifications, fleets, drivers, vehicles, trips, and GPS tracking.
- `prisma/`: PostgreSQL schema (`schema.prisma`) and seed script (`seed.ts`).
