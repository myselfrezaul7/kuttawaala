<!-- context-layer: 3 | verified: 2026-12-09 -->
# Security, Firebase Rules & Validation Reference

## Auth, Admin & Rate Limiting
- **Auth State**: `src/contexts/AuthContext.tsx` manages Google OAuth, Email/Password sign-in & sign-up, and auto-provisions `users/{uid}` docs with `role: "user"`.
- **Admin Gate**: UI routes under `src/app/admin/layout.tsx` check `userData?.role === "admin" || user.email === "kuttawaala@gmail.com"`. Server-side rules in `firestore.rules` & `storage.rules` check `request.auth.token.role == 'admin' || request.auth.token.email in ['kuttawaala@gmail.com', 'admin@kuttawaala.com']`.
- **Rate Limiter (`src/lib/rate-limit.ts`)**:
  - Login lockout: 5 failed attempts within 5 minutes triggers a 60-second cooldown persisted in `sessionStorage`.
  - Reports (`src/services/ReportService.ts`): max 3 reports per 10 minutes.
  - Adoptions (`src/services/AdoptionService.ts`): max 5 applications per 10 minutes.

## Input Sanitization & Schemas (`src/lib/validation.ts`)
- `sanitizeInput(str)` strips null bytes, control chars, `<script>`/`<iframe>` blocks, `javascript:`/`vbscript:`/`data:` schemes, inline `on*=` handlers, and escapes `& < > " ' /`.
- `isSafeUrl(url)` + `SafeUrlSchema` / `SafeOptionalUrlSchema` strictly enforce `http://` or `https://` (`<= 500` chars).
- Zod schemas: `ReportSchema`, `MemorialSchema`, `ProfileUpdateSchema`. Error formatting uses `src/lib/errors.ts` and `src/utils/friendlyErrors.ts`.

## Firestore Access Matrix (`firestore.rules`)
Every collection outside this table is denied by default (`match /{document=**} { allow read, write: if false; }`):

| Collection | Read | Create | Update / Delete | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `users` | Owner or Admin | Owner (`isValidProfile`) | Update: Owner (`isValidProfileUpdate`); Delete: Admin | Forces `role == 'user'`, blocks self-updating `role`/`points` |
| `dogs` | Public | Admin | Admin | Queried by `src/services/DogService.ts` |
| `cats` | Public | Admin | Admin | Legacy companion rule in `firestore.rules` |
| `vets` | Public | Admin | Admin | Merged with local clinics in `src/services/VetService.ts` |
| `memorials` | Public | Public (`isValidMemorial`) | Admin | Must start with `status == 'Pending'` |
| `reports` | Public | Public (`isValidReport`) | Admin | Must start with `status == 'Open'`; type in `Lost`/`Found`/`Injured` |
| `adoptions` | Owner or Admin | Public | Admin | Queried by `src/services/AdoptionService.ts` |
| `volunteers` | Admin | Public | Admin | Submitted via `src/services/VolunteerService.ts` |
| `donations` | Admin | Public | Admin | Donation records |
| `notifications` | Public | Admin | Admin | Public announcements |
| `site_config` | Public | Admin | Admin | Dynamic site settings |
| `admin_audit_logs` | Admin | Admin | Admin | Written via `AuditService.logAdminAction` (`src/services/AuditService.ts`) |
| `audit_logs` | Admin | Admin | Admin | Reserved admin audit log path |

## Storage Rules (`storage.rules`) & HTTP Security (`src/middleware.ts`, `next.config.ts`)
- **Storage**: `avatars/{userId}/*`, `memorial-images/*`, `report-images/*` enforce `image/*` MIME type and `< 5MB`. `cat-images/*`, `dog-images/*`, `vet-images/*` allow public read and admin-only write.
- **CSP & Headers**: `src/middleware.ts` generates per-request `x-nonce` and enforces strict `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and HSTS (`next.config.ts` sets matching headers and `images.remotePatterns`). External form submissions go to `https://api.web3forms.com` via `src/lib/web3forms.ts`; CAPTCHA uses `src/components/shared/Captcha.tsx`.
