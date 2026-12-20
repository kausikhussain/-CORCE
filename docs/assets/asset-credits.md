# Asset & Media Credits — ÉCORCE Parfums (Concept Showcase)

This document records every visual, typographic, and photographic asset bundled inside the `perfume-source` repository and clarifies licensing status prior to any real-world publication or commercial deployment.

---

## 1. Typography

| Typeface | Role | Source | License |
| :--- | :--- | :--- | :--- |
| **Caveat** (`500`, `600`, `700`) | Display & section headings (`h1`–`h4`) | Google Fonts ([`index.html`](../../index.html)) | SIL Open Font License (OFL 1.1) |
| **Poppins** (`400`, `500`, `600`, `700`) | Body text, buttons, navigation & INR pricing | Google Fonts ([`index.html`](../../index.html)) | SIL Open Font License (OFL 1.1) |

---

## 2. Icons & Vector Graphics

| Asset | Source | License |
| :--- | :--- | :--- |
| Mood category icons (`FaHeart`, `FaFire`, `FaGem`, `FaLeaf`, `FaCompass`, `FaCrown`, `FaBolt`) | [`react-icons`](https://react-icons.github.io/react-icons/) (Font Awesome Free icons) | CC BY 4.0 (icons) / MIT (`react-icons`) |
| Leaf accent glyphs, bag icon, star ratings, decorative wave SVG borders | Custom inline SVG paths within React components | Project source |

---

## 3. Product & Editorial Photography (`public/`)

| Directory | Files Retained | Usage | Provenance & Rights Notice |
| :--- | :--- | :--- | :--- |
| `public/images/perfume/` | 8 PNGs (`ruby-passion-*`, `oud-wood-*`, `lavender-blossom-*`, `blue-wave-*`) | Hero carousel scenes, GSAP scroll-scrub flying bottle, Best Sellers cards, favicon, cart thumbnails | Inherited from the initial repository snapshot (`acda7f7`). Note: bottle raster artwork displays the legacy concept wordmark (`Fruitivo.`). License origin is unverified. |
| `public/banner/` | 2 PNGs (`9d2935b8...png`, `3452da4c...png`) | Promo offer card backdrops in `PromoOffers.jsx` | Inherited from the initial repository snapshot (`acda7f7`). License origin is unverified. |
| `public/people/` | 7 JPGs (`1b05...`, `a127...`, `a83c...`, `af67...`, `c6d0...`, `ed7c...`, `f4e9...`) | Interactive Mood Finder accordion panels in `MoodSelector.jsx` | Inherited editorial portrait photos (`acda7f7`). Several depict third-party perfume bottles/trademarks. License origin is unverified; replace with licensed editorial photography before any commercial launch. |
| `public/reviews/` | 4 JPGs (`20dc...`, `4695...`, `661c...`, `c093...`) | Concept profile portraits in `Reviews.jsx` | Inherited portrait photos (`acda7f7`) used strictly as sample editorial placeholders. |

> **Repository Cleanup Note:** Unused reference photo dumps (`public/perfume/`, `public/perfume bg/`, `public/ui layout/`, one orphaned banner, and six unused portraits) that were not referenced in `src/` or `index.html` were removed prior to GitHub publication so only active runtime assets remain.

---

## 4. Application Screenshots (`docs/screenshots/`)

All screenshots inside [`docs/screenshots/`](../screenshots/) (`desktop/` and `mobile/`) are original browser captures rendered locally from `http://localhost:5173/` (`1440×900` desktop and `390×844` mobile viewports) via Playwright Chromium and converted to `.webp` solely for repository documentation.

---

## 5. Third-Party Trademark & Redistribution Notice

ÉCORCE Parfums is an independent digital concept and portfolio storefront project. Any third-party bottle imagery, editorial photography, product names, or trademarks visible in inherited media remain the property of their respective owners. Before deploying this codebase for commercial retail, replace all unverified assets in `public/` with properly licensed photography and original artwork.
