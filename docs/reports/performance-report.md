# ÉCORCE Parfums — Performance & Lifecycle Engineering Report

**Measured Environment:** Vite `7.3.6` (`npm run build` + `http://localhost:5173` in headless Chromium `1440×900`)  
**Measurement Date:** 20 December 2026

---

## 1. Production Bundle Analysis (`vite build`)

`npm run build` completed cleanly in **`1.53s`** across `470` transformed modules with Rollup manual vendor chunk splitting configured in [`vite.config.js`](../../vite.config.js):

| Build Artifact | Uncompressed Size | Gzip Transfer Size | Contents / Purpose |
| :--- | :---: | :---: | :--- |
| `dist/index.html` | `1.06 kB` | `0.52 kB` | Entry shell & Google Font preconnects |
| `dist/assets/index-m-gdMe7m.css` | `37.81 kB` | `8.08 kB` | Compiled design tokens & modular section CSS |
| `dist/assets/vendor-m2evRkKC.js` | `14.93 kB` | `5.87 kB` | React, ReactDOM, Zustand, `canvas-confetti` |
| `dist/assets/gsap-8KQzZXap.js` | `88.49 kB` | `32.64 kB` | GSAP `3.15.0` + `ScrollTrigger` + Lenis `1.3.25` |
| `dist/assets/motion-B6hyVLyJ.js` | `134.87 kB` | `44.64 kB` | Framer Motion `12.42.2` |
| `dist/assets/index-CQaBGYEQ.js` | `272.28 kB` | `90.50 kB` | Application components, state & React runtime |

*(Zero oversized single-bundle warning triggered on JS chunks after configuring vendor/motion/gsap chunk splitting.)*

---

## 2. Live Page Load Timings (`1440 × 900`)

Measured directly from Navigation Timing & Paint Timing APIs inside headless Chromium (`task-1873`, `http://localhost:5173/`):

| Metric | Measured Result |
| :--- | :---: |
| **DOMContentLoaded (`domContentLoadedEventEnd`)** | **374 ms** |
| **Full Window Load (`loadEventEnd`)** | **376 ms** |
| **First Contentful Paint (`first-contentful-paint`)** | **500 ms** |
| **Images Verified in DOM** | **14 / 14 (`0` broken)** |
| **Console / Uncaught Page Errors** | **0** |

---

## 3. Runtime & Animation Lifecycle Improvements Applied

1. **Fixed `gsap.ticker` Memory Leak (`src/lib/useLenis.js`):**  
   Previously, `gsap.ticker.add((time) => lenis.raf(...))` registered an anonymous arrow function while cleanup attempted `gsap.ticker.remove(lenis.raf)`, leaving stale callbacks active on unmount. Replaced with a shared `tick` reference so `gsap.ticker.remove(tick)` and `lenis.destroy()` tear down cleanly.
2. **Scoped `ScrollTrigger` & Resize Safety (`src/components/Hero.jsx`):**  
   Wrapped the desktop bottle-flight animation in `gsap.matchMedia()` (`(min-width: 861px) and (prefers-reduced-motion: no-preference)`) with `invalidateOnRefresh: true` and `ScrollTrigger.addEventListener('refreshInit', ...)` so window resizes never leave stale fly transforms, and `return` cleanup cleanly reverts styles.
3. **One-Shot Scroll Reveals (`src/lib/useReveal.js`):**  
   Added `once: true` and `clearProps: 'transform,opacity'` inside `gsap.context()` so revealed elements release `will-change`/inline transform overhead once visible.
4. **Full `prefers-reduced-motion` Support (`index.css`, `Loader.jsx`, `useLenis.js`, `useReveal.js`, `Hero.jsx`, `MoodSelector.jsx`, `CartDrawer.jsx`):**  
   Under `prefers-reduced-motion: reduce`, smooth-wheel hijacking is disabled, splash loader (`Loader.jsx`) initializes straight to `'done'`, scroll-scrub bottle flight is bypassed, confetti is skipped on checkout, and Mood/Review cards appear at full opacity immediately.
5. **Layout Containment & Asset Decoding:**  
   Added `overflow-x: clip` on `html`, `body`, and `.hero` (preventing horizontal scrollbars without breaking `ScrollTrigger` sticky behavior), and `decoding="async"` on bottle & portrait `<img>` elements.
6. **Removed Unused Heavy Media Dumps:**  
   Cleared ~26 MB of unreferenced UUID image dumps from `public/` (`public/perfume/`, `public/perfume bg/`, `public/ui layout/`, and orphaned portraits) so static deployments stay lean.

---

## 4. Remaining Optimization Opportunity

- Large PNG product cutouts in `public/images/perfume/` (`2.1 MB–2.8 MB` each, `8` files total) remain untouched raw assets per preservation rule #8. Converting owner-approved replacement artwork to compressed WebP/AVIF with `width`/`height` attributes will cut static media payload substantially in production.
