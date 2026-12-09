<!-- context-layer: 3 | verified: 2026-12-09 -->
# Kuttawaala 5-Layer Progressive-Disclosure Context System

This repository maintains a minimal-token, anti-staleness context system so any AI coding agent understands Kuttawaala on Turn 1 without bloating its context window.

## The 5 Layers

| Layer | Purpose | Loaded When | Canonical Files |
| :--- | :--- | :--- | :--- |
| **1. Root Entrypoint & Shims** | Identity, commands, core invariants, routing table | Always (Turn 1) | `AGENTS.md` (SSOT), `CLAUDE.md`, `.cursor/rules/kuttawaala-core.mdc`, `.github/copilot-instructions.md` |
| **2. Scoped Subtree Context** | Directory-specific rules & file inventories | When working in subtree | `src/app/AGENTS.md`, `src/components/AGENTS.md`, `src/services/AGENTS.md`, `src/data/AGENTS.md` (+ Cursor globs in `.cursor/rules/`) |
| **3. Deep Reference Docs** | Architecture, Firebase/CSP, 120Hz, domain data | On demand via routing table | `docs/context/architecture.md`, `docs/context/security-and-firebase.md`, `docs/context/design-and-120hz.md`, `docs/context/domain-data.md` |
| **4. Procedural Skills** | Repeatable multi-step workflows | When running matching task | `.agent/skills/add-or-verify-vet/SKILL.md`, `.agent/skills/ship-ui-120hz/SKILL.md`, `.agent/skills/sync-context-docs/SKILL.md` |
| **5. Anti-Staleness Guard** | Automated drift, budget, and dead-link checks | Pre-commit & `npm run verify:context` | `scripts/verify-context.mjs`, `.githooks/pre-commit` |

## Cross-Agent Compatibility Matrix
- **Antigravity**: Reads `AGENTS.md` at root + ancestor scoped `AGENTS.md` files on demand, and auto-discovers `.agent/skills/*/SKILL.md` (names + descriptions only until triggered) and `.agent/rules/workflow-standards.md`. No root `GEMINI.md` exists, preventing duplicate Turn-1 injection.
- **Claude Code**: Reads `CLAUDE.md`, which imports `AGENTS.md` via `@AGENTS.md`, then reads Layer 2/3/4 files on demand.
- **OpenAI Codex**: Natively reads `AGENTS.md` at root and scoped `AGENTS.md` files in subdirectories.
- **Cursor**: Loads `.cursor/rules/kuttawaala-core.mdc` (`alwaysApply: true`) pointing to `AGENTS.md`, plus path-scoped globs (`.cursor/rules/ui-120hz.mdc`, `.cursor/rules/firebase-services.mdc`, `.cursor/rules/domain-data.mdc`) pointing to Layer 2.
- **GitHub Copilot**: Reads `.github/copilot-instructions.md`, which points to `AGENTS.md` and on-demand docs.

## Maintenance Rules
1. **Single Source of Truth**: Add detailed rules to the single owning layer (never copy-paste invariants into shims or across layers).
2. **Line Budgets**: Keep `AGENTS.md` ≤ 95 lines (~500 tokens), shims ≤ 20 lines, scoped `AGENTS.md` ≤ 65 lines, and Layer 3 docs ≤ 170 lines.
3. **Verification**: Run `npm run verify:context` after structural changes; run `npm run prepare:hooks` once per clone to enable `.githooks/pre-commit`.
