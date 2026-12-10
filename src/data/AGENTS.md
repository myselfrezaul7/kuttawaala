<!-- context-layer: 2 | verified: 2026-12-10 -->
# Scoped Context: Domain Datasets, Translations & Assets (`src/data/`)

Deep reference: `docs/context/domain-data.md`.

## Files
- `src/data/vets.ts` — Nationwide Bangladesh vet directory (64 districts, 8 divisions, clinic types, emergency flags, division helpers)
- `src/data/bd-vets.ts` — Re-export / nationwide helper module referencing `src/data/vets.ts`
- `src/data/vetsData.json` — Raw clinic JSON snapshot used for data reference/seeding
- `src/data/dogs.ts` — Featured rescue dog profiles + `getAgeCategory` helper
- `src/data/quiz.ts` — Lifestyle dog-match quiz questions & scoring logic
- `src/data/resources.ts` — Markdown care guides (`/resources/[slug]`)
- `src/data/adSlots.ts` — Typed sponsor/ad slot configs (`available` vs `active`) & contact helpers
- Related helpers: `src/i18n/translations.ts` (`en`/`bn`), `src/utils/imageFallback.ts`

## Domain Truthfulness Rules
1. **Vets**: Never invent or use sequential placeholder phone numbers. Use verified clinic numbers or official DLS national helpline `16358` with `usesHelpline: true`.
2. **Adoptions**: All featured dogs in `src/data/dogs.ts` are currently `tag: 'Adopted'` and `status: 'Adopted'`; active adoption/rehoming flows route users to Facebook community channels.
3. **Images & Transformation**: Resolve image URLs through `resolveDogImage` / `resolveMemorialImage` (`src/utils/imageFallback.ts`). The homepage transformation pair uses `public/images/transformation-before.jpg` and `public/images/transformation-after.jpg` (adopter: Rupa / রুপা).
