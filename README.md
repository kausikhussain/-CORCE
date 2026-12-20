<div align="center">

# ÉCORCE PARFUMS

**Haute Parfumerie Botanique**  
*Where Botanical Heritage Meets Modern Perfumery.*

A scroll-driven luxury botanical fragrance e-commerce showcase featuring interactive hero bottle transitions, an India-first INR pricing engine, a mood-based scent finder, and a persistent shopping bag demonstration.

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
    src="docs/screenshots/hero-showcase.webp"
    alt="ÉCORCE Parfums luxury fragrance homepage"
    width="100%"
  />
</p>

---

## 01. Project Overview

**ÉCORCE Parfums** is an editorial digital storefront concept built with **React 19**, **Vite**, **GSAP ScrollTrigger**, **Framer Motion**, **Lenis**, and **Zustand**.

Key design and engineering characteristics implemented in this repository:
- **Editorial Visual Direction:** Full-viewport arched scent backdrops paired with handwritten display typography (`Caveat`), crisp geometric body copy (`Poppins`), and dynamic color theming per fragrance.
- **Four Signature Fragrance Concepts:** *Ruby Passion*, *Oud Wood*, *Lavender Blossom*, and *Blue Wave*, each configured cleanly in centralized data modules.
- **Scroll-Driven Choreography:** Using GSAP `ScrollTrigger` paired with Lenis smooth scroll, the active bottle smoothly interpolates from the Hero showcase directly into its catalog card aperture inside **Best Sellers**.
- **India-First INR Architecture:** Every price, threshold progress bar, coupon deduction, and bag total is driven by a centralized Indian Rupee (`₹`) formatter (`Intl.NumberFormat("en-IN")`).
- **Interactive Shopping Experience:** A persistent slide-over shopping bag handles item additions, quantity updates, sample promo code validation, shipping threshold previews, and a client-side checkout simulation.

---

## 02. Signature Fragrance Collection

All catalogue prices below are centrally managed in [`src/data/pricing.js`](src/data/pricing.js) as configurable demonstration values for this concept storefront (`50 ml` Eau de Parfum format previews):

| Fragrance | Identity | Concept Scent Notes | Price (INR) |
| :--- | :--- | :--- | ---: |
| **Ruby Passion** | Velvet Romance | Red Rose · Pomegranate · Musk | **₹5,999** |
| **Oud Wood** | Resinous Depth | Oud · Sandalwood · Amber | **₹6,999** |
| **Lavender Blossom** | Calming Sillage | Lavender · Eucalyptus · White Petals | **₹5,499** |
| **Blue Wave** | Aquatic Marine | Sea Breeze · Bergamot · Blue Musk | **₹6,499** |

---

## 03. Core Features

### Functional Client-Side Features
- **Interactive Hero Carousel (`Hero.jsx`):** Switch scents via pill buttons or arrow navigation with synchronized background palettes, circular accents, and crossfading scenes.
- **Scroll-Scrub Bottle Transition (`Hero.jsx`):** Physically transitions the selected hero bottle downward into Card 1 of `#best-sellers` using scroll progress measurements.
- **Best Sellers Catalogue (`BestSellers.jsx`):** 4-column responsive product grid displaying INR prices, olfactive notes, and reactive *Add to Bag* controls with instant feedback (`Added ✓`).
- **Fragrance Mood Finder (`MoodSelector.jsx`):** Keyboard-accessible 7-panel horizontal/vertical accordion mapping mood archetypes (*The Romantic*, *The Magnetic*, *The Icon*, etc.) to matching scents with direct bag addition.
- **INR Shopping Bag (`CartDrawer.jsx` + `useCartStore.js`):** Slide-over bag with quantity adjustment, item removal, live shipping threshold progress bar (`₹5,000`), promo code support (`ECORCE20`), and automatic `localStorage` persistence (`ecorce-bag-storage`).
- **Responsive Navigation (`Navbar.jsx`):** Smooth anchor scrolling (`#home`, `#best-sellers`, `#mood-selector`, `#reviews`, `#footer`), live cart count badge, and mobile hamburger menu.

### Simulated / Concept Demonstrations
- **Demo Checkout Flow (`CartDrawer.jsx`):** Clicking *Simulate Order* runs a client-side loading timer, emits celebratory confetti via `canvas-confetti`, clears the bag, and renders a local demonstration reference (`#DEMO-EC-XXXXXX`) without processing any real payment or creating a backend order.
- **Curated Olfactive Impressions (`Reviews.jsx`):** Illustrative sample scent impressions labeled explicitly as placeholder concept profiles rather than verified retail buyer reviews.
- **Journal Newsletter Form (`Footer.jsx`):** Demonstrates email input validation and instant confirmation state without transmitting data to a mailing service.

---

## 04. Visual Showcase

Real screenshots captured directly from the running application (`1440×900` desktop and `390×844` mobile viewports):

### Interactive Hero Themes Across All Four Scents
| Ruby Passion (`#6E0F1C`) | Oud Wood (`#2E1C12`) |
| :---: | :---: |
| ![Ruby Passion](docs/screenshots/hero-showcase.webp) | ![Oud Wood](docs/screenshots/oud-wood.webp) |
| **Lavender Blossom (`#756BC4`)** | **Blue Wave (`#123F5E`)** |
| ![Lavender Blossom](docs/screenshots/lavender-blossom.webp) | ![Blue Wave](docs/screenshots/blue-wave.webp) |

### Catalogue, Discovery, Editorial Profiles & Bag
| Best Sellers Grid (INR) | Fragrance Mood Finder |
| :---: | :---: |
| ![Best Sellers](docs/screenshots/best-sellers.webp) | ![Mood Finder](docs/screenshots/mood-finder.webp) |
| **Olfactive Impressions (Concept Demo)** | **Interactive INR Shopping Bag** |
| ![Editorial Experience](docs/screenshots/editorial-experience.webp) | ![Shopping Bag](docs/screenshots/shopping-bag.webp) |

### Responsive Mobile Experience (`390 × 844`)
<p align="center">
  <img src="docs/screenshots/mobile-experience.webp" alt="ÉCORCE Parfums mobile responsive view" width="320" />
</p>

---

## 05. Technology Stack

Exact package versions verified in [`package.json`](package.json) and [`package-lock.json`](package-lock.json):

| Layer | Technology | Installed Version | Purpose |
| :--- | :--- | :--- | :--- |
| **UI Framework** | React & React DOM | `19.2.7` | Component architecture & concurrent UI rendering |
| **Build Tool** | Vite & `@vitejs/plugin-react` | `7.3.6` / `5.2.0` | Fast HMR dev server & chunk-split Rollup bundling |
| **Scroll Choreography** | GSAP + ScrollTrigger | `3.15.0` | Scroll-scrub hero-to-card bottle flight & reveals |
| **Smooth Scroll** | Lenis | `1.3.25` | Smooth scroll inertia synced to GSAP ticker |
| **Transitions** | Framer Motion | `12.42.2` | Hero scene crossfades & dynamic theme color morphs |
| **State Management** | Zustand (`persist`) | `5.0.16` | Persistent shopping bag state & live calculations |
| **Micro-Interactions** | `canvas-confetti` / `react-icons` | `1.9.4` / `5.7.0` | Demo checkout confetti & Mood Finder iconography |
| **Quality Tooling** | ESLint 9 + Node `test` runner | `9.39.4` / Node 22 | Linting & native INR calculation unit tests |

---

## 06. Project Architecture

```text
-CORCE/
├── docs/
│   ├── ASSET_CREDITS.md           # Typography, icons, media licensing & replacement notes
│   └── screenshots/               # Desktop (1440×900) & Mobile (390×844) .webp captures
├── public/
│   ├── banner/                    # Promotional card background imagery (2 PNGs)
│   ├── images/perfume/            # Bottle cutouts & ambient botanical scenes (8 PNGs)
│   ├── people/                    # Mood Finder accordion portraits (7 JPGs)
│   └── reviews/                   # Concept profile portraits (4 JPGs)
├── scripts/
│   └── check-attribution.ps1      # Pre-flight Windows Git identity & fork verification script
├── src/
│   ├── components/
│   │   ├── BestSellers.jsx / .css # Catalogue grid wired to Zustand INR bag
│   │   ├── CartDrawer.jsx / .css  # Slide-over shopping bag drawer & demo checkout
│   │   ├── Footer.jsx / .css      # Footer navigation links & demo newsletter form
│   │   ├── Hero.jsx / .css        # Scent carousel, arch stage & GSAP bottle scrub
│   │   ├── Loader.jsx / .css      # Brief entrance splash overlay
│   │   ├── MoodSelector.jsx / .css# Keyboard-accessible 7-card mood matcher
│   │   ├── Navbar.jsx / .css      # Top bar, smooth anchor links & live bag badge
│   │   ├── PromoOffers.jsx / .css # Promo & shipping-tier triggers
│   │   ├── Reviews.jsx / .css     # Concept scent profiles & demo metrics
│   │   └── SocialIcons.jsx        # Non-navigating demo social controls
│   ├── data/
│   │   ├── perfumes.js            # Four concept fragrance metadata & palette themes
│   │   └── pricing.js             # Centralized INR formatter & configurable demo prices
│   ├── lib/
│   │   ├── useLenis.js            # Lenis + GSAP ticker bridge
│   │   └── useReveal.js           # Section scroll-reveal animation hook
│   ├── store/
│   │   └── useCartStore.js        # Persisted Zustand bag store & pure total calculator
│   ├── App.jsx                    # Application section layout
│   ├── index.css                  # Typography tokens, reset & responsive overflow clip
│   └── main.jsx                   # React DOM entry point
├── tests/
│   └── pricing.test.mjs           # Unit tests for formatINR & cart calculations
├── eslint.config.js               # Flat ESLint 9 configuration
├── index.html                     # HTML entry document with Google Fonts links
├── package.json                   # Project scripts & verified dependencies
├── package-lock.json              # Locked dependency tree
├── PROJECT_AUDIT.md               # Honest technical audit & known limitations
├── RELEASE_CHECKLIST.md           # Pre-release verification log
└── vite.config.js                 # Vite bundling config with vendor chunk splitting
```

---

## 07. Installation & Local Development

### Prerequisites
- **Node.js** `v18.0+` (verified on Node `v22`)
- **npm** `v9+`

```bash
git clone https://github.com/kausikhussain/-CORCE.git

cd -CORCE

npm install

npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** to run the local boutique experience.

---

## 08. Production Build & Verification

Supported project scripts defined in [`package.json`](package.json):

```bash
# Run ESLint across source and test files
npm run lint

# Run INR currency & shopping bag unit tests
npm run test

# Compile optimized production bundle into dist/
npm run build

# Serve the compiled production build locally
npm run preview
```

> **Environment Configuration:** Inspecting the codebase confirms **zero** `import.meta.env` or `process.env` environment variables are currently consumed. Therefore, no `.env` file or secret key configuration is required to run locally or build. If future payment or analytics providers are connected, keep secret keys strictly server-side outside the `VITE_` client prefix.

---

## 09. Pricing & Currency (INR)

All monetary displays are centralized inside [`src/data/pricing.js`](src/data/pricing.js) and formatted with the Indian English locale:

```javascript
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
```

- Handles Indian grouping rules (`₹999`, `₹5,999`, `₹12,500`, `₹1,25,000`).
- Zero foreign currency symbols (`$`, `€`, `£`) are rendered anywhere in the interface.
- Product prices, sample promo rules (`ECORCE20` = 20% off), and shipping thresholds (`₹5,000` tier, `₹450` standard estimate) are centrally configurable constants intended strictly as UI demonstration figures—not verified commercial retail pricing or tax calculations.

---

## 10. Assets & Credits

Third-party fonts (`Caveat`, `Poppins` via Google Fonts under SIL OFL), icon libraries (`react-icons`), and inherited image assets in `public/` are documented completely in [`docs/ASSET_CREDITS.md`](docs/ASSET_CREDITS.md). Note that inherited photography includes unverified stock images depicting external perfume bottles and legacy `"Fruitivo."` raster bottle label artwork; commercial deployment requires replacing these media files with licensed brand assets.

---

## 11. Commerce & Integration Status

| Capability | Current Status | Implementation Notes |
| :--- | :--- | :--- |
| **Shopping Bag & Totals** | Functional (Client) | Powered by Zustand + `calculateCartTotals`, persisted across reloads in `localStorage` |
| **Coupon Validation** | Demo Configuration | Validates demo codes (`ECORCE20`, `FRUITIVO20`) client-side against `PROMO_CONFIG` |
| **Shipping Calculation** | Demo Threshold Logic | Simulates free shipping above `₹5,000` and `₹450` below threshold—no carrier API |
| **Checkout & Payment** | **Simulated UI Only** | Displays a simulated confirmation timer and demo reference (`#DEMO-EC-...`); **no real payment gateway** |
| **Inventory & Order DB** | Not Connected | Static 4-product array; no backend API, database, inventory lock, or customer auth |
| **Email / Order Dispatch** | Not Connected | Checkout confirmation and newsletter subscription are local UI previews only |

---

## 12. Independent Project Disclaimer

> **ÉCORCE Parfums is an independent digital concept project. Any third-party trademarks, images or other intellectual property remain the property of their respective owners.**

No affiliation with any commercial fragrance house is claimed, and no real manufacturing, laboratory distillation, payment processing, or shipping fulfilment takes place through this demonstration application.

---

<p align="center">
  Additional Release Docs: <a href="PROJECT_AUDIT.md">Project Audit</a> · <a href="RELEASE_CHECKLIST.md">Release Checklist</a> · <a href="docs/ASSET_CREDITS.md">Asset Credits</a>
</p>
