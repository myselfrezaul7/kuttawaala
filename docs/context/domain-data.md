<!-- context-layer: 3 | verified: 2026-12-10 -->
# Domain Data, Veterinary Directory & Asset Fallbacks Reference

## Nationwide Veterinary Directory (8 Divisions, 64 Districts)
- **Primary Dataset (`src/data/vets.ts`)**: Exports `BANGLADESH_DIVISIONS`, `BangladeshDivision`, `VetClinicType` (`'Private' | 'Government' | 'University' | 'NGO'`), `MOCK_VET_CLINICS`, `normalizeDistrictName`, `getClinicDivision`, `getClinicType`, and `isClinicEmergency24h`. `src/data/bd-vets.ts` serves as a re-export bridge, and `src/data/vetsData.json` stores raw source data.
- **Verification & Helpline Rules**:
  - Every clinic MUST use either a verified real phone number or Bangladesh's official Department of Livestock Services (DLS) national helpline `16358` with `usesHelpline: true`.
  - Fabricated or sequential placeholder numbers (`01855-123456`, `01733-445566`, `01711-000000`, etc.) are strictly forbidden. `src/services/VetService.ts` actively rejects `FAKE_LEGACY_PHONES` when merging Firestore `vets` documents with local verified clinics (keeping verified local metadata and preserving unique district + name normalization).
- **UI & Smart Priority (`src/components/vet/VetFinder.tsx`, `src/components/vet/VetCard.tsx`)**:
  - Supports searching by name/area/district/division/phone/services, division pills with counts, scoped district filtering, category pills (`24/7 Emergency`, `Private`, `University & NGO`, `Government`), service filters, and sort options.
  - Default `recommended` sorting boosts 24/7 emergency centers, University Teaching Hospitals (e.g., CVASU, SAU, BAU), NGOs, and verified private companion-animal clinics ahead of generic `16358` helpline district offices.

## Featured Dogs & Rescue Assets
- **Dataset (`src/data/dogs.ts`)**: Exports featured profiles (`Mimi`, `Billu`, `Motu`, `Mishti`, `Bagha`, `Tuni`) and `getAgeCategory(age)` (`'Puppy' | 'Adult' | 'Senior'`). All featured dogs currently use `tag: 'Adopted'` and `status: 'Adopted'`. `src/services/DogService.ts` falls back to `src/data/dogs.ts` when Firestore returns no `Available` entries.
- **Before/After Transformation (`src/app/page.tsx`)**: Paired images of a native Bangladeshi Desi dog (`public/images/transformation-before.jpg` and `public/images/transformation-after.jpg`) paired with adopter **Rupa (রুপা)**.
- **Image Fallbacks (`src/utils/imageFallback.ts`)**: `resolveDogImage` and `resolveMemorialImage` map broken/legacy `/assets/cat*`, `/assets/dog1*`, or invalid paths to verified `DEFAULT_DOG_IMAGES` (`/assets/dog_success_1.png`–`4.png`) and `DEFAULT_MEMORIAL_IMAGES` (`/assets/dog_memorial_1.png`–`3.png`).

## Quiz, Resources, Translations & Seed Scripts
- **Care Guides (`src/data/resources.ts`)**: Static Markdown guides rendered at `src/app/resources/[slug]/page.tsx`.
- **Lifestyle Quiz (`src/data/quiz.ts`)**: Powers `/quiz` dog-breed/lifestyle matching.
- **Bilingual Copy (`src/i18n/translations.ts`)**: Houses `'en'` and `'bn'` UI dictionaries consumed by `LanguageContext`.
- **Seed Scripts**: `scripts/seed-dogs.ts` and `scripts/seed-vets.ts` seed Firestore using Firebase client config env vars. (`src/utils/seed-data.ts` holds in-app seeding helpers.)
- **Sponsor & Ad Slots (`src/data/adSlots.ts`)**: Defines `AD_SLOTS` (`"home-featured"`, `"find-vet"`) and `AD_CONTACT` (`kuttawaala@gmail.com`, Facebook Page) consumed by `src/components/shared/SponsorAdBanner.tsx` and `src/components/shared/SponsorAdModal.tsx` (flip `status: "active"` + safe `sponsorUrl` to switch a placeholder into a live sponsor card).
