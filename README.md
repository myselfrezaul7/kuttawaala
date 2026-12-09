# Kuttawaala (`কুত্তাওয়ালা`)

Bangladesh's open community platform supporting street-dog rescuers, fosters, and adopters with verified veterinary directories, rescue reporting, educational resources, and community connections ([kuttawaala.com](https://www.kuttawaala.com)).

## Quick Start

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Configure public Firebase, reCAPTCHA, and Web3Forms variables in `.env.local` (see `docs/context/architecture.md` for variable names).

## Common Scripts

- `npm run dev` — Start the Next.js development server
- `npx tsc --noEmit` — Run strict TypeScript typechecking
- `npm run build` — Build optimized production bundle
- `npm run lint` — Run ESLint
- `npm run verify:context` — Validate the 5-layer AI context architecture & check for doc drift
- `npm run prepare:hooks` — Enable `.githooks/pre-commit` context guard locally

## AI Coding Agents & Documentation Architecture

This repository uses a **5-layer progressive-disclosure context architecture** so AI coding agents (Antigravity, Claude Code, Codex, Cursor, GitHub Copilot) understand Kuttawaala immediately on Turn 1 with minimal token usage:

- Start at [`AGENTS.md`](./AGENTS.md) for identity, commands, non-negotiable invariants, and the on-demand routing table.
- Read [`docs/context/README.md`](./docs/context/README.md) for details on how the 5 layers, cross-agent shims, skills, and automated anti-staleness checks work.
