# WahanAlert — API Reference

## Authentication
- `POST /api/auth/register` — Register an owner account
- `POST /api/auth/login` — Sign in and receive HTTP-only session cookie
- `POST /api/auth/logout` — Clear session cookie

## QR Codes & Public Scan
- `GET /api/qr` — List owner QR codes
- `POST /api/qr` — Create a Vehicle, Home, or Shop QR code
- `GET /api/qr/[id]` — Get QR code details
- `GET /api/public/scan/[code]` — Resolve public QR metadata (no private owner contact exposed)
- `POST /api/public/scan/[code]/event` — Record a QR scan event
- `POST /api/public/alerts` — Submit a visitor alert for a QR code

## Alerts & Notifications
- `GET /api/alerts` — Owner alert inbox
- `GET /api/alerts/[id]` / `PATCH /api/alerts/[id]` — Inspect or update alert status
- `GET /api/notifications` — Owner notifications
- `GET /api/notifications/preferences` / `PATCH /api/notifications/preferences` — Notification channel preferences

## Fleet, Trips & GPS Tracking
- `GET /api/fleets` / `POST /api/fleets` / `GET /api/fleets/[id]`
- `GET /api/drivers` / `POST /api/drivers` / `GET /api/drivers/[id]`
- `GET /api/vehicles` / `POST /api/vehicles` / `GET /api/vehicles/[id]`
- `GET /api/trips` / `POST /api/trips` / `GET /api/trips/[id]` / `PATCH /api/trips/[id]/end`
- `GET /api/tracking/live` — Latest vehicle GPS coordinates & freshness
- `POST /api/tracking/location` — Driver app GPS point ingestion
- `GET /api/tracking/trips/[tripId]/route` — Trip GPS route history
