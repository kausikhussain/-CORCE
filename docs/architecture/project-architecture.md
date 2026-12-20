# Project Architecture — ÉCORCE Parfums

Technical overview of the single-page React + Vite application structure, state flow, animation pipeline, and currency architecture.

---

## 1. Runtime Entry & Section Composition

[`index.html`](../../index.html) loads Google Fonts (`Caveat`, `Poppins`) and mounts [`src/main.jsx`](../../src/main.jsx) into `#root`, importing global design tokens from [`src/index.css`](../../src/index.css) and rendering [`src/App.jsx`](../../src/App.jsx):

```text
App.jsx (useLenis() smooth scroll bridge)
├── Loader.jsx           # Entrance splash (bypassed under prefers-reduced-motion)
├── Hero.jsx             # Radial/arch carousel, dynamic scent themes & GSAP bottle flight
│   └── Navbar.jsx       # Smooth anchor links, live cart count badge & mobile menu
├── BestSellers.jsx      # 4-card catalogue grid; landing target for hero bottle flight
├── MoodSelector.jsx     # 7-persona keyboard-accessible accordion mapped to the 4 extraits
├── Reviews.jsx          # Concept olfactive impressions (sample placeholder profiles)
├── PromoOffers.jsx      # Interactive promo code & shipping-tier triggers
├── Footer.jsx           # Anchor navigation, demo newsletter UI & non-navigating social buttons
└── CartDrawer.jsx       # Slide-over shopping bag, coupon input & simulated checkout UI
```

---

## 2. State & Data Flow

| Module | Responsibility | Key Exports |
| :--- | :--- | :--- |
| [`src/data/pricing.js`](../../src/data/pricing.js) | Single source of truth for INR formatting (`Intl.NumberFormat('en-IN')`), SKU prices, shipping threshold (`₹5,000`), standard shipping fee (`₹450`), and demo promo rules (`ECORCE20`, `FRUITIVO20`). | `formatINR`, `PRODUCT_PRICES_INR`, `SHIPPING_CONFIG`, `PROMO_CONFIG`, `getProductPriceINR` |
| [`src/data/perfumes.js`](../../src/data/perfumes.js) | Metadata, color atmosphere tokens (`bgColor`, `circleColor`, `accent`), scent notes, descriptions, and public asset paths for the 4 signature fragrances. | `perfumes` |
| [`src/store/useCartStore.js`](../../src/store/useCartStore.js) | Zustand store persisted to `localStorage` (`ecorce-bag-storage`) with pure `calculateCartTotals()` math so Node unit tests exercise the exact production formula. | `useCartStore`, `calculateCartTotals` |

All price displays across `BestSellers`, `MoodSelector`, `PromoOffers`, and `CartDrawer` read through `formatINR()` — zero hardcoded currency symbols or USD formatting remain anywhere in `src/`.

---

## 3. Motion & Lifecycle Architecture

- **Lenis + GSAP Ticker (`src/lib/useLenis.js`)**: Connects Lenis smooth wheel scrolling (`lerp: 0.085`) to `ScrollTrigger.update` through a named `tick` callback so unmount cleanup reliably removes the listener and calls `lenis.destroy()`. Disabled under `prefers-reduced-motion: reduce`.
- **Hero Bottle-Flight Scrub (`src/components/Hero.jsx`)**: Uses `gsap.matchMedia()` (`(min-width: 861px) and (prefers-reduced-motion: no-preference)`) to interpolate the active hero bottle down into its matching `.bs-card-img` pedestal (`end: 'top 42%'`, `scrub: true`, `invalidateOnRefresh: true`). Compensates idle CSS `translateY` (`DOMMatrixReadOnly.m42`) so handoff stays flush regardless of float phase, and recalculates on `refreshInit`.
- **Section Reveals (`src/lib/useReveal.js`)**: One-shot `gsap.context()` scroll triggers (`once: true`, `clearProps: 'transform,opacity'`) that automatically skip motion when reduced motion is enabled.
- **Theme Transitions (`src/components/Hero.jsx`)**: Framer Motion smoothly animates background palettes, circular accents, and crossfading arch scenes between the four fragrances.

---

## 4. Build, Tooling & Deployment

- **Bundler (`vite.config.js`)**: Vite `7.3.6` with Rollup `manualChunks` separating `vendor` (React, ReactDOM, Zustand, `canvas-confetti`), `gsap` (`gsap`, `lenis`), and `motion` (`framer-motion`). Output directory: `dist/`.
- **Linting (`eslint.config.js`)**: Flat ESLint 9 config covering `src/**/*.{js,jsx}` and `tests/**/*.mjs` (`docs` and `dist` ignored).
- **Testing (`tests/pricing.test.mjs`)**: Built-in Node test runner (`node --test`) verifying Indian rupee formatting, catalogue price integrity, shipping thresholds, and `ECORCE20` discount rounding.
- **Hosting**: Deployed on Vercel (`https://ecorce-parfums-tawny.vercel.app`) connected directly to `kausikhussain/-CORCE` (`main` branch).
