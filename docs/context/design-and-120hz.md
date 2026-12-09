<!-- context-layer: 3 | verified: 2026-12-09 -->
# Design Identity, Branding & 120Hz+ Performance Reference

## Visual Tokens & Brand Assets
- **Palette & Fonts (`src/app/globals.css`, `tailwind.config.ts`)**: Warm stone backgrounds (`--background: 45 20% 96%` light, `20 14.3% 4.1%` dark), amber-orange brand primary (`--primary: 32 95% 44%`), and `IBM Plex Sans` (`--font-ibm-plex-sans`).
- **Dual-Theme Bengali Watermark Logo**: Rendered exclusively via `src/components/shared/KuttawaalaLogo.tsx`, which swaps `public/assets/kuttawaala-watermark-dark.png` (light mode) and `public/assets/kuttawaala-watermark-light.png` (dark mode) using CSS (`block dark:hidden` / `hidden dark:block`) to prevent FOUC. Full-res print assets (`*-full.png`) exist alongside them in `public/assets/`.

## Community Messaging & Adoption UX Guardrails
- **Platform Identity**: Kuttawaala is an open community support platform connecting independent rescuers, fosters, and adopters — never present it as a 500-dog shelter or restore "500+ rescued" claims.
- **Hero Visual (`src/components/home/Hero.tsx`)**: Displays `public/assets/hero-newborn-puppy.jpg` cleanly without corner text overlays, paired with the `Community Support Platform` badge.
- **Featured Dogs (`src/components/home/FeaturedDogs.tsx`, `src/components/shared/PetCard.tsx`)**: All featured mock dogs currently display `Adopted 🎉` badges and route users wishing to adopt or rehome ("give for adoption") to Kuttawaala's Facebook Community Group and Official Page (`src/components/adopt/AdoptPageContent.tsx`, `src/app/adopt/[id]/page.tsx`).

## 120Hz+ Engineering Checklist (8.33ms Frame Budget)
1. **Touch & Root Scrolling (`src/app/globals.css`)**:
   - `touch-action: manipulation` on `button`, `a`, `input`, `select`, `textarea`, `[role="button"]` eliminates mobile 300ms tap delay.
   - `overscroll-behavior-y: none` prevents rubber-band jitter against fixed navigation bars; `text-rendering: optimizeLegibility` + font smoothing sharpens high-DPI displays.
2. **Off-Screen DOM Containment (`src/app/globals.css`, `src/app/page.tsx`)**:
   - `.cv-auto` (`content-visibility: auto; contain-intrinsic-size: auto 600px`) wraps offscreen home sections (`FeaturedDogs`, `PromoPetBhai`, `SuccessStories`, Transformations, Mission, CTA, `Footer`).
   - `.cv-card` (`contain-intrinsic-size: auto 280px`) is applied to grid cards (`src/components/shared/PetCard.tsx`, `src/components/vet/VetCard.tsx`).
3. **GPU Layer Promotion & Blur Budget**:
   - `.hardware-accelerated` / `.gpu-accelerated` (`translateZ(0)`, `backface-visibility: hidden`, `will-change: transform, opacity`) promotes fixed overlays (`Header.tsx`, `MobileBottomNav.tsx`, `EmergencyFAB.tsx`, `PetBhaiBanner.tsx`).
   - `src/components/ui/button.tsx` excludes `glass-btn` (`backdrop-filter`) on standard buttons to protect mobile GPU fill-rate, scoping transitions to `[transform,opacity,background-color,border-color,box-shadow]` (150ms).
4. **Zero CSS vs. Framer Motion Contention**:
   - Card components use `transition-[border-color,box-shadow]` instead of `transition-all` so CSS never fights Framer Motion `y`/`scale` transforms. Standard cubic-bezier is `[0.16, 1, 0.3, 1]`; route transitions in `src/components/layout/PageTransition.tsx` run at `160ms`.
5. **RAF-Throttled Interactions & Native 3D Sync**:
   - `src/components/shared/BeforeAfterSlider.tsx` caches `getBoundingClientRect()` on pointer down, uses `{ passive: true }` listeners, and updates inside `requestAnimationFrame`.
   - `src/components/layout/Header.tsx` uses a directional scroll threshold (`diff > 12` / `< -8`) inside `requestAnimationFrame`.
   - `src/app/resources/[slug]/ResourceDetailClient.tsx` throttles reading progress inside `requestAnimationFrame` with `{ passive: true }`.
   - `src/components/3d/RainbowBridgeCanvas.tsx` runs uncapped delta-time (`deltaSeconds * 30`) so lanterns/stars render natively at 60Hz/120Hz/144Hz.
