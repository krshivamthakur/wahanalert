# WahanAlert — Security & Privacy

1. Passwords and driver PINs are hashed with `scrypt` / `sha256` + salt on the server.
2. Public QR tokens (`WA-VEH-...`, `WA-HOM-...`, `WA-SHP-...`) are non-sequential and unpredictable.
3. Public QR scan pages never expose private owner phone numbers or home addresses by default.
4. Browser geolocation on QR scan is optional and requires explicit user permission.
5. All owner APIs verify session authentication and resource ownership.
6. Driver GPS ingestion uses driver-scoped authorization bound to an active trip.
7. Security-sensitive actions are recorded in `AuditLog`.
