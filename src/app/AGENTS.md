<!-- context-layer: 2 | verified: 2026-12-09 -->
# Scoped Context: App Router, Layouts & Middleware (`src/app/`)

Deep reference: `docs/context/architecture.md`.

## Route Inventory
- **Public**: `/` (`src/app/page.tsx`), `/adopt` (`src/app/adopt`), `/adopt/[id]` (`src/app/adopt/[id]`, ISR `revalidate = 60`), `/adoption-form` (`src/app/adoption-form`), `/community` (`src/app/community`), `/dashboard` (`src/app/dashboard`), `/donate` (`src/app/donate`), `/faq` (`src/app/faq`), `/find-vet` (`src/app/find-vet`), `/login` (`src/app/login`), `/memorial` (`src/app/memorial`), `/profile` (`src/app/profile`), `/quiz` (`src/app/quiz`), `/report` (`src/app/report`), `/resources/[slug]` (`src/app/resources/[slug]`, SSG), `/signup` (`src/app/signup`), `/volunteer` (`src/app/volunteer`).
- **Admin** (`src/app/admin/layout.tsx`): `/admin` overview + `applications`, `dogs`, `donations`, `memorials`, `reports`, `settings`, `users`, `vets`, `volunteers`.
- **Metadata & Error**: `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/adopt/[id]/opengraph-image.tsx`, `src/app/error.tsx`, `src/app/global-error.tsx`, `src/app/not-found.tsx`.

## Providers, Auth Guard & CSP
- `src/app/layout.tsx` nests `ThemeProvider → AuthProvider → FavoritesProvider → LanguageProvider → RemoteConfigProvider` and wraps pages in `PageTransition` (160ms `[0.16, 1, 0.3, 1]`).
- Admin access is gated in `src/app/admin/layout.tsx` (`userData?.role === "admin" || user.email === "kuttawaala@gmail.com"`).
- `src/middleware.ts` injects per-request CSP (`x-nonce`), `X-Frame-Options: DENY`, HSTS, and `Permissions-Policy`. Next.js 16 logs a deprecation notice for `middleware.ts`, so keep matchers clean and preserve CSP allowlists (`next.config.ts` mirrors security headers).
- New routes or third-party domains must update `src/app/AGENTS.md`, `src/app/sitemap.ts` (if public), and `docs/context/architecture.md`.
