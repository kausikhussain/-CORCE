# Project Audit — ÉCORCE Parfums (Concept Storefront)

**Audited Codebase:** `e:\Perfume\perfume-source`  
**Audit Date:** 20 December 2026  
**Target Repository:** `https://github.com/kausikhussain/-CORCE`

---

## 1. Actual Project Architecture

This application is a single-page React storefront built with Vite (plain JavaScript + CSS + Zustand, rather than Next.js / Tailwind / TypeScript). Everything renders client-side inside `#root` from [`src/main.jsx`](../../src/main.jsx) and [`src/App.jsx`](../../src/App.jsx):

```text
perfume-source/
├── docs/
│   ├── ASSET_CREDITS.md          # Asset provenance, fonts & licensing status
│   └── screenshots/              # Verified 1440x900 desktop & 390x844 mobile .webp captures
├── public/
│   ├── banner/                   # 2 promotional card backdrops
│   ├── images/perfume/           # 4 bottle cutouts + 4 botanical scene backdrops
│   ├── people/                   # 7 editorial mood portraits
│   └── reviews/                  # 4 sample persona portraits
├── scripts/
│   └── check-attribution.ps1     # Local Git identity & fork eligibility pre-flight script
├── src/
│   ├── components/
│   │   ├── BestSellers.jsx/.css  # 4-card fragrance catalogue with INR prices & Add-to-Bag
│   │   ├── CartDrawer.jsx/.css   # Slide-over shopping bag, promo input, simulated checkout
│   │   ├── Footer.jsx/.css       # Anchor navigation, demo newsletter form & social controls
│   │   ├── Hero.jsx/.css         # 4-scent carousel, animated backdrop & GSAP bottle fly-to-card
│   │   ├── Loader.jsx/.css       # 400ms/750ms entrance overlay
│   │   ├── MoodSelector.jsx/.css # 7-panel accordion matching moods to the 4 fragrances
│   │   ├── Navbar.jsx/.css       # Header navigation links & live bag counter button
│   │   ├── PromoOffers.jsx/.css  # Interactive discount & shipping-tier cards
│   │   ├── Reviews.jsx/.css      # Concept olfactive impressions (sample showcase copy)
│   │   └── SocialIcons.jsx       # Demo social icon buttons
│   ├── data/
│   │   ├── perfumes.js           # 4 fragrance concepts & palette configurations
│   │   └── pricing.js            # Centralized INR formatter (en-IN) & configurable prices
│   ├── lib/
│   │   ├── useLenis.js           # Lenis smooth scroll synced to GSAP ticker
│   │   └── useReveal.js          # Reusable GSAP ScrollTrigger section entrance hook
│   ├── store/
│   │   └── useCartStore.js       # Zustand shopping bag store + localStorage persistence
│   ├── App.jsx                   # Section composition
│   ├── index.css                 # Base styles, CSS variables & responsive overflow clip
│   └── main.jsx                  # React 19 mount entry
├── tests/
│   └── pricing.test.mjs          # Node built-in unit tests for INR formatting & cart math
├── eslint.config.js              # ESLint 9 flat config for React & Node tests
├── index.html                    # Entry document & Google Fonts (Caveat + Poppins)
├── package.json                  # Scripts & runtime/dev dependency manifest
├── package-lock.json             # Exact resolved dependency lockfile
├── PROJECT_AUDIT.md              # This technical audit report
├── README.md                     # Portfolio showcase documentation
├── RELEASE_CHECKLIST.md          # Pre-push verification checklist
└── vite.config.js                # Vite build config with vendor manualChunks
```

---

## 2. Technologies & Exact Installed Versions

Verified against [`package.json`](../../package.json) and [`package-lock.json`](../../package-lock.json):

| Package | Role | Declared | Installed Version |
| :--- | :--- | :--- | :--- |
| `react` | UI runtime | `^19.1.1` | `19.2.7` |
| `react-dom` | DOM renderer | `^19.1.1` | `19.2.7` |
| `vite` | Dev server & Rollup bundler | `^7.1.7` | `7.3.6` |
| `@vitejs/plugin-react` | React Fast Refresh & JSX transform | `^5.0.4` | `5.2.0` |
| `gsap` | ScrollTrigger bottle flight & reveal animations | `^3.13.0` | `3.15.0` |
| `lenis` | Momentum smooth scroll synced to GSAP ticker | `^1.3.25` | `1.3.25` |
| `framer-motion` | Hero scene crossfade & color transitions | `^12.23.24` | `12.42.2` |
| `zustand` | Reactive shopping bag state (`persist` to `localStorage`) | `^5.0.16` | `5.0.16` |
| `canvas-confetti` | Demo checkout celebratory confetti | `^1.9.4` | `1.9.4` |
| `react-icons` | Font Awesome UI icons in Mood Selector | `^5.7.0` | `5.7.0` |
| `eslint` (+ plugins) | Static linting (ESLint 9 flat config) | `^9.36.0` | `9.39.4` |

---

## 3. Main Components & Functional vs. Simulated Features

### Genuinely Functional UI Features
- **Hero Carousel (`Hero.jsx`)**: Switching via pills (`Ruby`, `Oud`, `Lavender`, `Blue Wave`) or arrow buttons animates background color, dual ambient circles, scene image crossfade, and active bottle opacity.
- **Scroll-Scrub Bottle Animation (`Hero.jsx`)**: GSAP `ScrollTrigger` animates the active hero bottle down into its matching card slot in `BestSellers` as the user scrolls (`start: 'top top'`, `endTrigger: card`, `end: 'top 140px'`).
- **Centralized INR Pricing Engine (`data/pricing.js`)**: Integer rupee values formatted strictly via `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })` across cards, mood badges, promo tiles, and cart calculations.
- **Interactive Shopping Bag (`CartDrawer.jsx` + `store/useCartStore.js`)**: Add/remove items, increment/decrement quantities, live subtotal, dynamic shipping threshold bar (`₹5,000`), promotional discount engine (`ECORCE20` / `FRUITIVO20` = 20% off), and persistent `localStorage` state (`ecorce-bag-storage`).
- **Fragrance Mood Finder (`MoodSelector.jsx`)**: Keyboard-accessible 7-panel accordion mapping each persona directly to one of the four perfume concepts with one-click bag addition.
- **Responsive Navigation (`Navbar.jsx`)**: Anchor scrolling to `#home`, `#best-sellers`, `#mood-selector`, `#reviews`, and `#footer`, mobile drawer menu toggle, and live cart badge counter.

### Simulated / Concept-Only Features (No Backend)
- **Checkout (`CartDrawer.jsx`)**: Runs a client-side `setTimeout` (`900ms`), clears the bag, triggers `canvas-confetti`, and displays a client-generated demonstration reference (`#DEMO-EC-XXXXXX`). No payment gateway, real order reservation, tax filing, or email dispatch exists.
- **Olfactive Impressions (`Reviews.jsx`)**: Editorial concept profiles using sample placeholder quotes; explicitly labeled as concept demo copy rather than real buyer reviews.
- **Newsletter Form (`Footer.jsx`) & Social Buttons (`SocialIcons.jsx`)**: Client-side UI confirmation preview only; no form submission endpoint or external social profile links are wired.

---

## 4. Build, Lint & Test Commands

| Command | Script | Outcome Verified |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Serves development build at `http://localhost:5173` |
| `npm run lint` | `eslint .` | Passes with 0 errors, 0 warnings |
| `npm run test` | `node --test tests/pricing.test.mjs` | Runs 8 unit tests (INR formatting, catalogue mapping, cart & discount math) |
| `npm run build` | `vite build` | Produces optimized multi-chunk production bundle in `dist/` |
| `npm run preview` | `vite preview` | Serves production `dist/` bundle locally |

---

## 5. Issues Identified & Addressed During Release Audit

1. **Missing ESLint Configuration**: `package.json` declared ESLint 9 dev dependencies without an `eslint.config.js`; added [`eslint.config.js`](../../eslint.config.js) and fixed the `heroRef.current` cleanup warning in [`Hero.jsx`](../../src/components/Hero.jsx).
2. **Broken `#footer` Navigation Target & Dead Links**: Added missing `id="footer"` to [`Footer.jsx`](../../src/components/Footer.jsx) so navbar `Newsletter` link scrolls cleanly, replaced dead `#contact` anchors, and converted `href="#"` social links into clean non-navigating demo buttons.
3. **Public-Facing Claims Cleanup**: Removed unsupported claims (`4.9 / 5.0` rating, `2,400+ verified reviews`, `Verified Buyer ✓`, real order/email confirmation, Grasse/New Delhi production claims) from UI copy and `README.md`, clearly marking checkout, impressions, and pricing as demonstration concept features.
4. **Unused Media Dumps & Stale Body Padding**: Removed ~26 MB of unreferenced UUID dumps (`public/perfume/`, `public/perfume bg/`, `public/ui layout/`, orphan banner & 6 unused portraits) and removed leftover `padding-bottom: 46px` from [`index.css`](../../src/index.css) after the bottom marquee was retired.
5. **Mobile Overflow Fix**: Added `overflow-x: clip` on `html`, `body`, and `.hero` plus mobile `Hero.css` pill sizing so `Blue Wave` no longer wraps awkwardly and mobile layouts fit cleanly at `390×844`.
6. **Environment Variables**: Verified zero `import.meta.env` / `process.env` references in the source; no `.env.example` is required until backend integrations are introduced.

---

## 6. External Integrations & Outstanding Requirements

- **Current External Requests**: Only Google Fonts CSS (`fonts.googleapis.com` for `Caveat` and `Poppins` in `index.html`). No backend API, payment processor, database, analytics, or CMS is integrated.
- **Historical Authorship Note**: Existing commit `acda7f7` (`first phase`, 27 Sep 2026) in preserved `.git` history carries author `alagappan567 <karthikakashsv@gmail.com>`. All subsequent commits (Nov & Dec 2026) are authored by `kausikhussain` / `Kausik <kausik1027@gmail.com>`.
- **Outstanding Production Requirements**:
  1. Replace unverified stock imagery and legacy `"Fruitivo."` raster bottle label artwork in `public/` with licensed ÉCORCE photography/3D renders.
  2. Integrate a real payment gateway (e.g. Razorpay/Stripe) and backend order API if moving from portfolio concept to commercial retail.
  3. Supply merchant-approved GST, shipping rates, and commercial INR SKU pricing in `src/data/pricing.js`.
