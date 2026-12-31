# WahanAlert — Database Design

Defined in `prisma/schema.prisma` for PostgreSQL:
- **Core Auth & Owner:** `User`, `OwnerProfile`, `Subscription`, `AuditLog`
- **QR & Public Alerts:** `QRCode` (`VEHICLE`, `HOME`, `SHOP`), `QRScan`, `Alert`, `AlertMessage`
- **Notifications:** `Notification`, `NotificationPreference`, `NotificationDelivery` (`IN_APP`, `PUSH`, `SMS`, `EMAIL`, `WHATSAPP`)
- **Fleet & GPS Tracking:** `Fleet`, `Driver`, `Vehicle`, `VehicleAssignment`, `Trip` (`PLANNED` -> `ACTIVE` -> `COMPLETED` / `CANCELLED`), `TripLocation`, `Geofence`, `GeofenceEvent`
