<!-- context-layer: 3 | verified: 2026-12-11 -->
# Architecture & Runtime Reference

## Framework, Hosting & PWA
- **Framework**: Next.js 16 (`next.config.ts`) with App Router, Turbopack (`turbopack: {}`), React 19, and strict TypeScript (`tsconfig.json`).
- **PWA**: Wrapped with `@ducanh2912/next-pwa` (`dest: "public"`, disabled in `development`, `skipWaiting: true`) + `public/manifest.json`.
- **Hosting Configs**: `vercel.json` (`framework: nextjs`) and `firebase.json` (Firestore rules, Storage rules, Remote Config template in `remote_config.json`, hosting `public: "out"`).
- **Fonts**: `IBM_Plex_Sans` loaded via `next/font/google` in `src/app/layout.tsx` (`--font-ibm-plex-sans`, weights 400–700).

## Provider Hierarchy (`src/app/layout.tsx`)
Outer-to-inner wrap inside `<body>`:
`ThemeProvider` (`next-themes`, `attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`) → `AuthProvider` (`src/contexts/AuthContext.tsx`) → `FavoritesProvider` (`src/contexts/FavoritesContext.tsx`) → `LanguageProvider` (`src/contexts/LanguageContext.tsx`, `en` / `bn`) → `RemoteConfigProvider` (`src/contexts/RemoteConfigContext.tsx`) → `Header` + `<main><PageTransition>{children}</PageTransition></main>` + `Footer` + `PetBhaiBanner` + `PWAInstallPrompt` + `EmergencyFAB` + `Toaster`.

## Route & Rendering Map (`src/app/`)
- **Landing & Adoption**: `/` (`src/app/page.tsx`), `/adopt` (`src/app/adopt/page.tsx`), `/adopt/[id]` (`src/app/adopt/[id]/page.tsx`, SSG + ISR `revalidate = 86400` + `src/app/adopt/[id]/opengraph-image.tsx`), `/adoption-form` (`src/app/adoption-form/page.tsx`, printable adoption agreement).
- **Community & Care**: `/find-vet` (`src/app/find-vet/page.tsx`), `/community` (`src/app/community/page.tsx`), `/report` (`src/app/report/page.tsx`), `/memorial` (`src/app/memorial/page.tsx`), `/resources/[slug]` (`src/app/resources/[slug]/page.tsx`, SSG via `generateStaticParams`; `emergency-vet-list` redirects to `/find-vet`), `/quiz` (`src/app/quiz/page.tsx`), `/faq` (`src/app/faq/page.tsx`), `/volunteer` (`src/app/volunteer/page.tsx`), `/donate` (`src/app/donate/page.tsx`).
- **Account & Admin**: `/login`, `/signup`, `/dashboard`, `/profile`, and `/admin/*` (`src/app/admin/layout.tsx`, `applications`, `dogs`, `donations`, `memorials`, `reports`, `settings`, `users`, `vets`, `volunteers`).
- **SEO & Fallbacks**: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/error.tsx`, `src/app/global-error.tsx`, `src/app/not-found.tsx`.

## Public Environment Variables (Names Only — Never Commit Secrets)
All client env vars live in `.env.local` (gitignored by `.gitignore`):
- Firebase (`src/utils/firebase.ts`, `scripts/seed-dogs.ts`, `scripts/seed-vets.ts`):
  - `NEXT_PUBLIC_FIREBASE_API_KEY`
  - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
  - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
  - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
  - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
  - `NEXT_PUBLIC_FIREBASE_APP_ID`
  - `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`
- reCAPTCHA (`src/components/shared/Captcha.tsx`, `src/app/login/page.tsx`, `src/components/report/ReportForm.tsx`): `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`
- Web3Forms (`src/lib/web3forms.ts`): `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
