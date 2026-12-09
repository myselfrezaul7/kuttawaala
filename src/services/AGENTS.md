<!-- context-layer: 2 | verified: 2026-12-09 -->
# Scoped Context: Services & Firebase Integration (`src/services/`)

Deep reference: `docs/context/security-and-firebase.md`.

## Service Inventory
- `src/services/AdoptionService.ts` — Submit & query adoption applications (`adoptions`)
- `src/services/AuditService.ts` — Non-fatal admin audit logging (`admin_audit_logs`)
- `src/services/DogService.ts` — Query `dogs`, fallback to `src/data/dogs.ts` if empty
- `src/services/MemorialService.ts` — Approved tributes, user tributes & image uploads (`memorials`)
- `src/services/ProfileService.ts` — Read/update user profile (`users`), strips `role`, `points`, `created_at`
- `src/services/RemoteConfigService.ts` — Maintenance mode, hero banner & donations flags
- `src/services/ReportService.ts` — Lost/Found/Injured dog reports + image uploads (`reports`)
- `src/services/VetService.ts` — Merges Firestore `vets` with `MOCK_VET_CLINICS`, filters `FAKE_LEGACY_PHONES`
- `src/services/VolunteerService.ts` — Volunteer applications (`volunteers`)
- `src/services/server-data.ts` — Shared domain interfaces (`Dog`, `Report`, `Memorial`, etc.)

## Security & Validation Contract
- Firebase client SDK initialized in `src/utils/firebase.ts` (Analytics + Remote Config guarded for browser only).
- All user writes must check `rateLimiter` (`src/lib/rate-limit.ts`), sanitize text via `sanitizeInput` / `isSafeUrl` + Zod (`src/lib/validation.ts`), and map errors via `src/lib/errors.ts` & `src/utils/friendlyErrors.ts`.
- Keep payload keys aligned strictly with `hasOnlyAllowedFields(...)` in `firestore.rules` and size/type rules in `storage.rules`.
