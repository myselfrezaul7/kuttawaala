---
name: sync-context-docs
description: >-
  Keeps Kuttawaala's 5-layer progressive-disclosure context architecture in sync
  with code changes. Use after adding or removing routes, services, Firestore
  collections, public environment variables, or core architectural patterns.
---

# Sync 5-Layer Context Documentation

See `docs/context/README.md` for layer ownership, line budgets, and cross-agent shims.

## Steps
1. **Run Drift Verification**:
   - Execute `npm run verify:context` (runs `scripts/verify-context.mjs`).
2. **Update Only the Owning Layer**:
   - Route or `NEXT_PUBLIC_*` env var change → update `src/app/AGENTS.md` and `docs/context/architecture.md`.
   - Service or `firestore.rules` / `storage.rules` change → update `src/services/AGENTS.md` and `docs/context/security-and-firebase.md`.
   - UI / 120Hz / branding change → update `src/components/AGENTS.md` and `docs/context/design-and-120hz.md`.
   - Dataset / image fallback change → update `src/data/AGENTS.md` and `docs/context/domain-data.md`.
   - Keep `CLAUDE.md`, `.cursor/rules/kuttawaala-core.mdc`, and `.github/copilot-instructions.md` as thin pointers — never copy facts into them.
3. **Respect Line Budgets & Freshness Tags**:
   - Preserve budgets (`AGENTS.md` ≤ 95 lines, shims ≤ 20, scoped `AGENTS.md` ≤ 65, Layer 3 ≤ 170).
   - Update `<!-- context-layer: X | verified: YYYY-MM-DD -->` on modified files.
4. **Re-Verify**:
   - Run `npm run verify:context` until all 6 checks pass cleanly.
