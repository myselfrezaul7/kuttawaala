---
name: ship-ui-120hz
description: >-
  Implements and validates sleek, 120Hz+ high-refresh-rate UI components and
  pages in Kuttawaala. Use when creating or modifying React components, layouts,
  animations, CSS utilities, or 3D canvases under src/.
---

# Ship 120Hz+ Optimized UI

Read `src/components/AGENTS.md` and `docs/context/design-and-120hz.md` for full design tokens and compositor details.

## Checklist
1. **Theme & Brand Consistency**:
   - Preserve light and dark mode contrast (`--primary: 32 95% 44%`, stone surfaces, IBM Plex Sans).
   - Render brand marks via `src/components/shared/KuttawaalaLogo.tsx` (never static inverted text).
2. **Eliminate Transform Contention & Blur Overhead**:
   - Never apply `transition-all` to Framer Motion components; scope CSS transitions to `[border-color,box-shadow]` or `[transform,opacity,...]`.
   - Keep `glass-btn` (`backdrop-filter`) off standard buttons (`src/components/ui/button.tsx`); reserve blur for fixed floating overlays.
   - Use `.cv-auto` on below-the-fold sections, `.cv-card` on repeated grid cards, and `.hardware-accelerated` on fixed UI chrome (`src/app/globals.css`).
3. **Throttled Events & Native Refresh Sync**:
   - Wrap scroll/pointer handlers in `requestAnimationFrame` with `{ passive: true }` listeners (see `src/components/shared/BeforeAfterSlider.tsx` and `src/components/layout/Header.tsx`).
   - Use standard `[0.16, 1, 0.3, 1]` easing and uncapped delta-time in Three.js loops (`src/components/3d/RainbowBridgeCanvas.tsx`).
4. **Verification**:
   - Run `npx tsc --noEmit`, `npm run build`, and `npm run verify:context`.
