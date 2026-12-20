# ÉCORCE Parfums — Pre-Upgrade Audit & Refinement Blueprint

**Codebase Audited:** `e:\Perfume\perfume-source` (`vite` 7.3.6 / `react` 19.2.7)  
**Audit Date:** 20 December 2026  
**Methodology:** Inspected live dev server (`http://localhost:5173`), captured desktop (`1440×900`), tablet (`768×1024`), and mobile (`320×568`, `390×844`) baseline screenshots prior to edits, and audited all 27 files in `src/`.

---

## 1. What Is Already Visually Excellent

- **Hero Arch Framing & Colour Atmosphere (`Hero.jsx`, `Hero.css`):** The arched portrait mask (`border-radius: 600px 600px 44px 44px`) paired with twin soft circular backdrop layers (`hero-circle--left`, `hero-circle--right`) and four distinct fragrance atmospheres (`#6E0F1C` Ruby, `#2E1C12` Oud, `#756BC4` Lavender, `#123F5E` Blue Wave) establishes a memorable, proprietary editorial signature.
- **Kinetic Transition Identity:** Smooth Framer Motion background crossfades, sliding scene imagery (`sceneVariants`), and GSAP `ScrollTrigger` bottle-to-card flight create a cohesive physical continuity between sections.
- **Interactive Mood Accordion (`MoodSelector.jsx`, `MoodSelector.css`):** The 7-panel flex-accordion with crisp editorial imagery and direct pairing actions (`Shop This Scent →`) is engaging and tactile.
- **Centralized INR Architecture (`src/data/pricing.js`, `src/store/useCartStore.js`):** Clean separation of `en-IN` rupee formatting (`₹5,999`, `₹6,999`, `₹5,499`, `₹6,499`), coupon calculations, and persistent Zustand state (`localStorage`).

---

## 2. What Must Remain Unchanged

- **Brand & Domain Identity:** **ÉCORCE Parfums** (`ÉCORCE.` wordmark with leaf accent), *Haute Parfumerie Botanique* tone, and strictly non-deceptive concept/demo labelling.
- **Four Fragrance Catalogue:** Exact four products (`ruby-passion`, `oud-wood`, `lavender-blossom`, `blue-wave`), existing prices (`₹5,999`, `₹6,999`, `₹5,499`, `₹6,499`), `50ml` format, and product notes (`src/data/perfumes.js`).
- **Page Sequence & Stack:** `Loader → Hero → BestSellers → MoodSelector → Reviews → PromoOffers → Footer + CartDrawer` built on React 19 + Vite 7 + GSAP + Lenis + Framer Motion + Zustand + CSS.
- **Existing Photography & Geometry:** All active PNG/JPG product bottles, botanical backdrops, mood portraits, and concept review portraits remain intact without artificial replacements.

---

## 3. What Needs Subtle Refinement

- **Palette Discipline Across Accents:** Replace stark off-brand neon greens (`#4caf50` kickers/focus rings and `#ff5722` orange cart badge) inside non-leaf UI controls with cohesive gilt gold (`#D9A441` / `#E0A951`), warm alabaster (`#FAF7F2`), and deep oxblood/burgundy tokens while keeping crisp green solely on botanical leaf SVGs.
- **Typography Hierarchy & Contrast (`index.css`, all components):** Refine letter spacing, `line-height`, `tabular-nums` alignment on all INR figures, subtle `Caveat` display sizing (`clamp()`), tracked micro-labels (`0.14em–0.18em`), and balanced weights so headings and captions look art-directed without introducing unrelated fonts.
- **Hero Text & Product Storytelling (`Hero.jsx`, `Hero.css`):** Currently the Hero renders identical placeholder paragraph copy across all four scents while leaving `current.name`, `current.volume`, `current.notes`, and `current.description` in `src/data/perfumes.js` unused in the Hero. Surfacing each scent's real `name`, `description`, and note pyramid dynamically gives every fragrance distinct identity and transitions.
- **Best Sellers Card Elegance (`BestSellers.css`, `BestSellers.jsx`):** Upgrade stark `#fff` rounded rectangles with warm alabaster surfaces (`#FCF9F4`), delicate hairline framing, top index label (`N° 01` – `N° 04`), subtle fragrance-tinted top aura/hover elevation, and active-scent parity indicator.
- **Hero Arch Framing (`Hero.css`):** Add an architectural hairline inner frame / pedestal rim glow around `.hero-visual-mask` so the arch base integrates smoothly into the colored backdrop rather than ending abruptly.

---

## 4. What Looks Unfinished or Basic

- **Hero Top-Right Pill Placement:** `.hero-pills` sits (`top: 0; right: 48px`) cramped only ~10px beneath the floating cart button inside `.hero-main`, creating an unbalanced upper-right stack. Giving `.hero-main` clean separation and refining pill height/padding creates breathing room.
- **Promo Cards Text Clash (`05_promo_desktop.png`):** In `PromoOffers.jsx`, light typography sits directly over embedded text/bottles in the background photography (`BLUE WAVE EAU DE PARFUM` and `Fruitivo.`). Strengthening directional dark gradient scrims and anchoring content geometry resolves legibility completely.
- **Self-Linking Best Sellers Action:** `"Explore All 4 Scents →"` currently links to `#best-sellers` (its own section), performing no action. Converting it to scroll to `#mood-selector` (`Discover Mood Pairings →`) or interact meaningfully removes a dead affordance.
- **Dark-on-Dark Wave Contrast (`MoodSelector.css`):** `#1a1a1a` wave SVG over `#0f0f0f` (`BestSellers`) is nearly invisible; adding refined section separation and depth improves visual transition clarity.
- **Cart Drawer Controls (`CartDrawer.css`, `CartDrawer.jsx`):** Needs `role="dialog"`, `aria-modal="true"`, Escape key handler, focus safety, warm alabaster surfaces instead of stark flat `#ffffff`, hairline dividers, and tabular price columns.

---

## 5. What Needs Better Assets (Verified Gaps)

- **Inherited Label Mismatch:** Raster bottle images in `public/images/perfume/*.png` still display the legacy label wordmark `"Fruitivo."` (`RUBY PASSION EAU DE PAREUM` typo printed on raster PNG artwork for Ruby Passion & Lavender Blossom), and `public/banner/` contains embedded background copy. Since Rule 8 forbids replacing good images without justification or fabricating unapproved assets, existing cutouts are enhanced cleanly via architectural studio lighting, layered drop-shadows, and scrim composition, while raster label replacement is formally logged in [`docs/release/owner-actions.md`](../release/owner-actions.md).

---

## 6. What Needs Animation & Lifecycle Refinement

- **CRITICAL BUG — `useLenis.js` Ticker Memory Leak:** `gsap.ticker.add((time) => lenis.raf(time * 1000))` adds an inline wrapper, while cleanup invokes `gsap.ticker.remove(lenis.raf)`—which fails to detach the wrapper function on unmount. Refactor to a named callback reference and guard `prefers-reduced-motion`.
- **Bottle-Flight ScrollTrigger Synchronization (`Hero.jsx`):**
  1. In baseline capture `02_bestsellers_desktop.png`, scrolling cleanly to the Best Sellers section leaves the flying bottle hovering mid-air directly over `"50 ml flacon previews"` because `end: 'top 140px'` finishes too late after the card is already centered in view. Updating the ScrollTrigger end point (`end: 'top 42%'` relative to viewport) ensures the bottle lands flush inside Card #1 right as the Best Sellers grid enters view.
  2. `.hero-bottle-img` executes an infinite CSS `@keyframes bottle-float` (`translateY(0 → -16px)`) while `Hero.jsx` reads `srcRect = getBoundingClientRect()`, causing phase-dependent vertical offset at landing! Separating float animation (`animation: none` during active flight or computing resting rect around `.hero-bottle-fly`) and refreshing on window `resize` eliminates positional jump.
  3. On mobile (`<= 860px`) or when `prefers-reduced-motion: reduce` is active, bottle flight should gracefully bypass scrub offsets so cards always display their bottles crisp and aligned.
- **Reduced-Motion Support:** Respect `prefers-reduced-motion: reduce` in `index.css`, `Loader.jsx`, `useReveal.js`, `useLenis.js`, `Hero.jsx`, and `MoodSelector.jsx` so animations settle smoothly without vestibular motion.

---

## 7. What Needs Responsive Improvements

- **Tested Breakpoint Target Matrix:** `320×568`, `375×812`, `390×844`, `768×1024`, `1024×768`, `1440×900`, `1920×1080`.
- **320×568 Mobile Clipping (`07_mobile_320.png`):** Secondary CTA (`Find Your Scent`) gets pushed below the bottom fold at `320×568`; pill tabs need sleek mobile sizing; mobile navbar burger (`Navbar.jsx`) sits visually offset between logo and cart rather than cleanly docked with the cart action or balanced grid.
- **Hero Mobile Crop (`08_mobile_390.png`):** Bottom half of the arch & bottle cuts off too low; refining responsive spacing (`padding-top`, compact counter, arch aspect cap) reveals the full flacon cleanly on `375×812`, `390×844`, and `768×1024`.
- **Reviews & Mood Accordion Mobile Rhythm:** Refine tablet 2-column / mobile 1-column card padding and accordion touch spacing so expanded mood info (`Pairing` + `Shop This Scent`) fits cleanly without crowding on `320px–390px`.

---

## 8. What Requires Production-Level Engineering

- **Focus & ARIA Hygiene:** Add `:focus-visible` gilt-gold focus rings across all interactive buttons/links/inputs, Escape-key dismissal + `aria-modal="true"` on `CartDrawer`, proper `aria-pressed` states on Hero scent pills and arrows, and `aria-expanded` on mobile burger menu & Mood cards.
- **Image Loading Reliability:** Add explicit `decoding="async"` / `loading="eager"` on active Hero visual (`loading="lazy"` below-fold where safe—excluding the 4 Best Sellers bottles needed synchronously for GSAP rect measurement).
- **External Owner Dependencies (Non-Fabricated):** Payment gateway keys, real SKU inventory/pricing sign-off, commercial photography replacement (`"Fruitivo."` raster labels), and real newsletter/order APIs remain clearly scoped in [`docs/release/owner-actions.md`](../release/owner-actions.md).
