<!-- context-layer: 2 | verified: 2026-12-09 -->
# Scoped Context: UI Components, Design & 120Hz+ (`src/components/`)

Deep reference: `docs/context/design-and-120hz.md`.

## Design Identity & Dual-Theme Logo
- **Theme Tokens**: Defined in `src/app/globals.css` and `tailwind.config.ts` (`--primary: 32 95% 44%`, warm stone surfaces, IBM Plex Sans via `--font-ibm-plex-sans`). Support both light and dark modes.
- **Logo**: Always render `src/components/shared/KuttawaalaLogo.tsx`. It swaps `public/assets/kuttawaala-watermark-dark.png` (`block dark:hidden`) and `public/assets/kuttawaala-watermark-light.png` (`hidden dark:block`) with zero FOUC.

## 120Hz+ Rendering Rules (8.33ms Frame Budget)
1. **No transform contention**: Never use `transition-all` on Framer Motion animated containers (`src/components/shared/PetCard.tsx`, `src/components/vet/VetCard.tsx`); transition only `[border-color,box-shadow]`.
2. **GPU fill-rate**: Keep `glass-btn` (`backdrop-filter`) off standard buttons in `src/components/ui/button.tsx`; reserve blur for fixed overlays (`Header.tsx`, `MobileBottomNav.tsx`, `PetBhaiBanner.tsx`).
3. **Containment & promotion**: Add `.cv-auto` to below-the-fold sections, `.cv-card` to grid cards, and `.hardware-accelerated` to fixed elements.
4. **Throttled handlers**: Scroll and drag handlers (`BeforeAfterSlider.tsx`, `Header.tsx`, `ResourceDetailClient.tsx`) must use `{ passive: true }` + `requestAnimationFrame`.
5. **Motion & 3D**: Standard easing is `[0.16, 1, 0.3, 1]`. `src/components/3d/RainbowBridgeCanvas.tsx` runs native display-synced delta-time (`deltaSeconds * 30`); never re-cap to 30fps. (`src/components/3d/HeroDogCanvas.tsx` is unused—`Hero.tsx` shows a clean static puppy photo with no corner text overlay.)
