<!-- context-layer: 1 | verified: 2026-12-11 -->
# Kuttawaala — Turn-1 Agent Context

Open community platform (`https://www.kuttawaala.com`) supporting dog rescuers, fosters, and adopters across Bangladesh — **not a direct shelter**.

- Active adoptions & rehoming route to the 17K+ Facebook Group (`https://www.facebook.com/groups/721498465956239/`) and Official Page (`https://www.facebook.com/kuttawaalaa/`). Never claim "500+ dogs rescued".
- **Stack**: Next.js 16 (App Router, Turbopack), React 19, TypeScript (`strict`), Tailwind CSS 3 + Radix UI, Framer Motion 12, Three.js, Leaflet, Firebase (Auth, Firestore, Storage, Remote Config), `@ducanh2912/next-pwa`.

## Verification Commands (PowerShell-safe: use `;`, not `&&`)
- `npm run dev` — Local Next.js dev server
- `npx tsc --noEmit` — Strict TypeScript check
- `npm run build` — Production build + static/ISR route verification
- `npm run lint` — ESLint (`next/core-web-vitals`, `next/typescript`)
- `npm run verify:context` — Check 5-layer context budgets, links & code-to-docs drift

## Non-Negotiable Invariants
1. **Design & Logo**: Warm stone/amber palette (`--primary: 32 95% 44%`), IBM Plex Sans (`--font-ibm-plex-sans`), full light/dark support, dual-theme Bengali watermark logo via `src/components/shared/KuttawaalaLogo.tsx`.
2. **Data Integrity (Vets)**: Zero fake or sequential placeholder phone numbers. Only verified numbers or official DLS national vet helpline `16358` (`usesHelpline: true`).
3. **Security & Validation**: User mutations must pass `rateLimiter` (`src/lib/rate-limit.ts`), `sanitizeInput`/`isSafeUrl` + Zod (`src/lib/validation.ts`), and admin mutations must call `AuditService.logAdminAction` (`src/services/AuditService.ts`). Never weaken `firestore.rules`, `storage.rules`, or `next.config.ts` CSP headers.
4. **120Hz+ Performance**: Never pair `transition-all` with Framer Motion transforms; keep `glass-btn` off standard buttons (`src/components/ui/button.tsx`); use `.cv-auto`/`.cv-card` + `.hardware-accelerated`; RAF-throttle scroll/drag handlers; keep native display-synced Three.js (`deltaSeconds * 30`).
5. **Dependencies & Hygiene**: Do not install new npm packages without explicit approval. Never read or copy secrets from `.env.local`.
6. **Anti-Staleness**: After changing routes, services, collections, UI patterns, or env vars, update only the affected context layer and run `npm run verify:context`.
7. **Deployment Reporting**: Always state explicitly at task end whether changes were committed and pushed (with commit SHA).

## Progressive-Disclosure Routing Table (Load On Demand)
| Area / Task | Layer 2 (Scoped) | Layer 3 (Deep Reference) |
| :--- | :--- | :--- |
| App routes, Edge headers, layouts, SEO, env vars | `src/app/AGENTS.md` | `docs/context/architecture.md` |
| UI components, themes, logo, 120Hz perf, 3D | `src/components/AGENTS.md` | `docs/context/design-and-120hz.md` |
| Firebase, Firestore/Storage rules, auth, CSP | `src/services/AGENTS.md` | `docs/context/security-and-firebase.md` |
| Vet directory (64 districts), dogs, resources | `src/data/AGENTS.md` | `docs/context/domain-data.md` |
| 5-layer architecture & drift guard internals | — | `docs/context/README.md`, `scripts/verify-context.mjs` |

## Layer 4 Procedural Skills (`.agent/skills/`)
- Adding/verifying veterinary clinics → `.agent/skills/add-or-verify-vet/SKILL.md`
- Building/updating 120Hz-optimized UI → `.agent/skills/ship-ui-120hz/SKILL.md`
- Syncing docs after structural changes → `.agent/skills/sync-context-docs/SKILL.md`
