---
name: add-or-verify-vet
description: >-
  Guides adding, updating, or auditing veterinary clinics in Kuttawaala's
  Bangladesh directory. Use whenever modifying vet data, district coverage,
  or clinic contact information in src/data/vets.ts or VetService.ts.
---

# Add or Verify a Veterinary Clinic

Read `src/data/AGENTS.md` and `docs/context/domain-data.md` before starting if not already loaded.

## Steps
1. **Verify Contact Data**:
   - Confirm a real, verified clinic phone number or Bangladesh DLS national veterinary helpline `16358` (with `usesHelpline: true`).
   - Never use sequential or placeholder numbers (check against `FAKE_LEGACY_PHONES` in `src/services/VetService.ts`).
2. **Check Uniqueness & Metadata (`src/data/vets.ts`)**:
   - Assign a unique numeric `id` (verify no collision in `MOCK_VET_CLINICS`).
   - Normalize `district` with `normalizeDistrictName`, provide valid `BangladeshDivision` (`BANGLADESH_DIVISIONS`), and assign accurate `VetClinicType` (`Private`, `Government`, `University`, or `NGO`).
   - Set `emergency24h: true` only when the clinic genuinely operates 24/7.
3. **Avoid Fabricated Ratings**:
   - Only set `rating` and `reviewCount` if verified from Google Maps; omit them to display `"Verified Listing"` cleanly in `src/components/vet/VetCard.tsx`.
4. **Validate**:
   - Run `npx tsc --noEmit` and `npm run verify:context` before committing.
