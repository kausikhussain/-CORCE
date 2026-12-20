<div align="center">

# ÉCORCE PARFUMS

**Haute Parfumerie Botanique**  
*Where Botanical Heritage Meets Modern Perfumery.*

A scroll-driven luxury botanical fragrance e-commerce showcase featuring interactive hero bottle transitions, an India-first INR pricing engine, a mood-based scent finder, and a persistent shopping bag demonstration.

**[Live Demo → ecorce-parfums-tawny.vercel.app](https://ecorce-parfums-tawny.vercel.app)**

<p align="center">
  <img src="https://img.shields.io/badge/React-19.2.7-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19.2.7" />
  <img src="https://img.shields.io/badge/Vite-7.3.6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7.3.6" />
  <img src="https://img.shields.io/badge/GSAP-3.15.0-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP 3.15.0" />
  <img src="https://img.shields.io/badge/Framer_Motion-12.42.2-FF0055?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion 12.42.2" />
  <img src="https://img.shields.io/badge/Zustand-5.0.16-764ABC?style=for-the-badge" alt="Zustand 5.0.16" />
  <img src="https://img.shields.io/badge/Lenis-1.3.25-111111?style=for-the-badge" alt="Lenis 1.3.25" />
  <img src="https://img.shields.io/badge/Currency-INR_(%E2%82%B9)-D9A441?style=for-the-badge" alt="Currency INR" />
</p>

</div>

---

<p align="center">
  <img
    src="docs/screenshots/desktop/hero-showcase.webp"
    alt="ÉCORCE Parfums luxury fragrance homepage"
    width="100%"
  />
</p>

---

## Project Overview

**ÉCORCE Parfums** is an editorial digital storefront concept built with **React 19**, **Vite 7**, **GSAP ScrollTrigger**, **Framer Motion**, **Lenis**, and **Zustand**.

- **Editorial Art Direction:** Arched botanical scene backdrops paired with `Caveat` display typography, `Poppins` body copy, gilt-gold accents, and fragrance-specific color palettes.
- **Scroll-Driven Continuity:** GSAP `ScrollTrigger` synced with Lenis smooth scroll interpolates the active hero bottle down onto its matching **Best Sellers** card pedestal on desktop, with graceful reduced-motion handling.
- **India-First INR Architecture:** Every price, discount deduction, shipping threshold, and bag total is driven by a centralized `Intl.NumberFormat('en-IN')` pricing utility.
- **Persistent Bag Experience:** A slide-over Zustand shopping bag persisted in `localStorage` with quantity controls, sample coupon evaluation, and a clearly labeled client-side checkout simulation.

---

## Signature Fragrance Collection

All values below are centrally managed in [`src/data/pricing.js`](src/data/pricing.js) as configurable demonstration figures (`50 ml` Eau de Parfum format previews):

| Fragrance | Identity | Concept Scent Notes | Price (INR) |
| :--- | :--- | :--- | ---: |
| **Ruby Passion** | Velvet Romance | Red Rose · Pomegranate · Musk | **₹5,999** |
| **Oud Wood** | Resinous Depth | Oud · Sandalwood · Amber | **₹6,999** |
| **Lavender Blossom** | Calming Sillage | Lavender · Eucalyptus · White Petals | **₹5,499** |
| **Blue Wave** | Aquatic Marine | Sea Breeze · Bergamot · Blue Musk | **₹6,499** |

---

## Core Features

### Functional Client-Side Features
- **Hero Carousel (`Hero.jsx`):** Switch between the four fragrances via tabs, arrow buttons, or keyboard Left/Right keys with dynamic themes, eyebrow labels, descriptions, and note chips.
- **Bottle-Flight Scroll Scrub (`Hero.jsx`):** `gsap.matchMedia()`-scoped scroll transition that lands the hero bottle flush on Card 1 in `#best-sellers` and restores smoothly on reverse scroll.
- **Best Sellers Catalogue (`BestSellers.jsx`):** Responsive 4-card grid with `N° 01–04` indexing, tabular INR pricing, subtle scent-tinted hover aura, and instant *Add to Bag* feedback.
- **Fragrance Mood Finder (`MoodSelector.jsx`):** Keyboard-accessible 7-persona accordion pairing each mood with its matching fragrance concept and miniature bottle add-to-bag pill.
- **INR Shopping Bag (`CartDrawer.jsx` + `useCartStore.js`):** Slide-over drawer (`Escape` dismissal, `role="dialog"`) with quantity +/- controls, shipping threshold bar (`₹5,000`), promo code support (`ECORCE20`), and `localStorage` persistence.
- **Responsive Navigation (`Navbar.jsx`):** Smooth anchor scrolling, live gilt-gold bag badge, animated mobile hamburger menu, and zero horizontal overflow across `320px–1920px`.

### Simulated / Concept Demonstrations
- **Demo Checkout (`CartDrawer.jsx`):** Emits celebratory confetti and displays a sample reference (`#DEMO-EC-XXXXXX`) locally — no real payment or order creation occurs.
- **Olfactive Impressions (`Reviews.jsx`):** Illustrative sample persona cards labeled explicitly as concept demo copy rather than verified buyer reviews.
- **Newsletter Form (`Footer.jsx`):** Validates email input and toggles local confirmation state without transmitting data.

---

## Visual Showcase

### Desktop (`1440 × 900`)
| Ruby Passion (`#6E0F1C`) | Oud Wood (`#2E1C12`) |
| :---: | :---: |
| ![Ruby Passion](docs/screenshots/desktop/hero-showcase.webp) | ![Oud Wood](docs/screenshots/desktop/oud-wood.webp) |
| **Lavender Blossom (`#756BC4`)** | **Blue Wave (`#123F5E`)** |
| ![Lavender Blossom](docs/screenshots/desktop/lavender-blossom.webp) | ![Blue Wave](docs/screenshots/desktop/blue-wave.webp) |
| **Best Sellers Grid (INR)** | **Fragrance Mood Finder** |
| ![Best Sellers](docs/screenshots/desktop/best-sellers.webp) | ![Mood Finder](docs/screenshots/desktop/mood-finder.webp) |
| **Olfactive Impressions (Demo)** | **Interactive INR Shopping Bag** |
| ![Editorial Experience](docs/screenshots/desktop/editorial-experience.webp) | ![Shopping Bag](docs/screenshots/desktop/shopping-bag.webp) |

### Mobile (`390 × 844`)
<p align="center">
  <img src="docs/screenshots/mobile/mobile-experience.webp" alt="ÉCORCE Parfums mobile responsive view" width="320" />
</p>

---

## Technology Stack

Verified against [`package.json`](package.json) and [`package-lock.json`](package-lock.json):

| Layer | Technology | Installed Version |
| :--- | :--- | :--- |
| **UI Runtime** | React & React DOM | `19.2.7` |
| **Bundler & Dev Server** | Vite & `@vitejs/plugin-react` | `7.3.6` / `5.2.0` |
| **Scroll Choreography** | GSAP + ScrollTrigger | `3.15.0` |
| **Smooth Scroll** | Lenis | `1.3.25` |
| **Transitions** | Framer Motion | `12.42.2` |
| **State Management** | Zustand (`persist`) | `5.0.16` |
| **Icons & Effects** | `react-icons` / `canvas-confetti` | `5.7.0` / `1.9.4` |
| **Quality Tooling** | ESLint 9 / Node `test` runner | `9.39.4` / Node `v22` |

---

## Installation & Local Development

Requires **Node.js `v18.0+`** and **npm `v9+`**.

```bash
git clone https://github.com/kausikhussain/-CORCE.git
cd -CORCE
npm install
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** locally. Zero environment variables or `.env` files are required to run or build this project.

## Build & Verification Commands

```bash
npm run lint      # ESLint across src/ and tests/
npm run test      # 8 INR formatting & cart calculation unit tests
npm run build     # Optimized multi-chunk production bundle (dist/)
npm run preview   # Serve compiled production build locally
```

---

## Project Structure

```text
-CORCE/
├── README.md                  # Primary project overview
├── .gitignore                 # Excludes node_modules, dist, .env*, .vercel
├── package.json               # Scripts & dependency manifest
├── package-lock.json          # Locked dependency tree
├── index.html                 # HTML entry & Google Fonts preconnects
├── vite.config.js             # Vite build & vendor manualChunks config
├── eslint.config.js           # Flat ESLint 9 configuration
├── public/                    # Active static imagery (21 referenced files)
│   ├── banner/
│   ├── images/perfume/
│   ├── people/
│   └── reviews/
├── src/                       # Application source code
│   ├── components/            # Section UI components & stylesheets
│   ├── data/                  # perfumes.js & centralized INR pricing.js
│   ├── lib/                   # useLenis.js & useReveal.js hooks
│   ├── store/                 # Zustand persisted cart store
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── scripts/
│   └── check-attribution.ps1  # Pre-flight Git identity & fork check
├── tests/
│   └── pricing.test.mjs       # Node unit tests for INR & cart logic
└── docs/
    ├── architecture/          # System & motion architecture notes
    ├── assets/                # Asset manifest & third-party credits
    ├── release/               # Release checklist & owner actions
    ├── reports/               # Audits, QA, test & performance reports
    └── screenshots/
        ├── desktop/           # 1440×900 showcase captures
        └── mobile/            # 390×844 mobile capture
```

---

## Documentation

| Document | Description |
| :--- | :--- |
| [Project Architecture](docs/architecture/project-architecture.md) | Component structure, data flow & motion pipeline |
| [Project Audit](docs/reports/project-audit.md) | Technical repository assessment |
| [Upgrade Audit](docs/reports/upgrade-audit.md) | Visual & engineering refinement blueprint |
| [Visual QA Report](docs/reports/visual-qa-report.md) | Before/after review & 7-breakpoint matrix |
| [Functional Test Report](docs/reports/functional-test-report.md) | Unit tests, lint & end-to-end verification |
| [Performance Report](docs/reports/performance-report.md) | Bundle metrics, timings & lifecycle fixes |
| [Repository Organisation](docs/reports/repository-organisation-report.md) | Cleanup & folder structure record |
| [Asset Manifest](docs/assets/asset-manifest.md) | Active runtime & screenshot file inventory |
| [Asset Credits](docs/assets/asset-credits.md) | Fonts, icons & third-party media provenance |
| [Release Checklist](docs/release/release-checklist.md) | Pre-release verification log |
| [Owner Actions](docs/release/owner-actions.md) | External production prerequisites |

---

## Asset Credits & Limitations

- Fonts (`Caveat`, `Poppins` via Google Fonts under SIL OFL), icon libraries (`react-icons`), and inherited image files are catalogued in [Asset Credits](docs/assets/asset-credits.md) and [Asset Manifest](docs/assets/asset-manifest.md).
- Inherited product raster PNGs still contain legacy `"Fruitivo."` bottle labels, and commercial stock licensing receipts are unverified; replace all inherited media before any commercial retail launch (see [Owner Actions](docs/release/owner-actions.md)).
- Cart totals, coupon evaluation (`ECORCE20`), shipping thresholds (`₹5,000`), newsletter feedback, and checkout confirmation are frontend demonstrations with no live payment processor, order database, GST filing, or email backend.

---

## Independent Project Disclaimer

> **ÉCORCE Parfums is an independent digital concept project. Any third-party trademarks, images or other intellectual property remain the property of their respective owners.**
