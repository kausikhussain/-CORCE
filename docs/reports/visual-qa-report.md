# ÉCORCE Parfums — Visual Quality Assurance Report

**Target Application:** `http://localhost:5173/` (`e:\Perfume\perfume-source`)  
**Verification Method:** Playwright headless Chromium (`chromium-1228`) screenshots inspected directly before edits (`baseline/`) and across iterative refinement passes (`step1_qa/` and `step2_qa/`), plus synchronized `docs/screenshots/*.webp` documentation captures.

---

## 1. Before-and-After Visual Improvements

| Area | Baseline Defect Observed | Upgrade Executed & Verified |
| :--- | :--- | :--- |
| **Hero Composition & Fragrance Identity** | Static description across all 4 scents; unframed `.hero-pills` sitting awkwardly below the cart icon; abrupt arch bottom edge. | Added dark translucent dial tray for `.hero-pills`, high-contrast eyebrow pill (`N° 01 ✦ RUBY PASSION · 50ML`), fragrance-specific description (`perfumes.js`), note pills (`RED ROSE · POMEGRANATE · MUSK`), architectural arch inset frame (`hero-visual-mask::after`), plinth contact shadow, and alabaster double-ring badges. |
| **Bottle-Flight Continuity** | Baseline capture `02_bestsellers_desktop.png` showed Ruby Passion hovering mid-air directly over `"50 ml flacon previews"` because ScrollTrigger `end: 'top 140px'` finished too late; idle CSS `bottle-float` caused phase-dependent start drift. | Updated ScrollTrigger `end: 'top 42%'` (`Hero.jsx`) with matrix transform compensation (`ty`) during flight measurement, `.is-flying` animation pause so handoff to Card #1 is pixel-flush (`opacity: 1`), `ScrollTrigger.refreshInit` recalculation, and `gsap.matchMedia()` desktop gating. |
| **Best Sellers Product Cards** | Stark flat `#fff` cards with `#a0a0a0` labels, `"Explore All 4 Scents →"` linking back to `#best-sellers`, no visual tie to each perfume's color mood. | Upgraded to warm alabaster gradient cards (`#ffffff → #faf6f0`), indexed `N° 01 · 50ML EAU DE PARFUM`, `Caveat` display product names, hairline dividers, tabular INR figures, subtle fragrance-tinted `.bs-card-aura` glow on hover, and rewired `"Discover Mood Pairings →"` to `#mood-selector`. |
| **Mood Finder Accordion** | Joined sharp rectangular strip (`border: 2px solid #292929`), off-brand green `#4caf50` kicker, tiny mobile collapsed panels without visible titles. | Restyled as spaced `18px` rounded editorial portrait blades (`8px` gap) with gilt gold active border (`rgba(217,164,65,0.72)`), bottom dark scrim, miniature bottle pairing pill (`Ruby Passion · ₹5,999` / `Oud Wood · ₹6,999`), and readable horizontal icon + title bars when collapsed on mobile (`<= 760px`). |
| **Promotional Cards (`PromoOffers`)** | Baseline capture `05_promo_desktop.png` showed light heading copy colliding directly with embedded photography text (`BLUE WAVE` and `Fruitivo.`). | Strengthened directional dark scrim (`linear-gradient(102deg, rgba(12,10,10,0.94) 0%, rgba(12,10,10,0.82) 48%, rgba(12,10,10,0.28) 100%)`), set warm alabaster section ground (`#fcfaf6`), gold-framed icon badge, and flexible mobile height (`min-height: 270px`). |
| **Impressions (`Reviews`)** | Green `#4caf50` kicker, tight `10px` top card body padding, harsh image cut at bottom edge. | Shifted kicker & stat frame to gilt gold (`#d9a441`), added portrait bottom gradient fade (`review-photo-wrapper::after`), balanced `20px 22px 26px` body padding, and verified uniform card alignment (`top: 437px, height: 464px` across all 4 cards). |
| **Shopping Bag (`CartDrawer`)** | Stark `#fff` drawer with plain `#ddd` controls and orange `#ff5722` navbar badge clashing on Lavender/Blue backgrounds. | Warm alabaster `#fcfaf6` panel with `#f6f1e8` shipping banner, gold-to-forest progress bar, rounded quantity pills, tabular rupee columns, and high-contrast gilt gold navbar badge (`#d9a441` with `#141210` numeral) readable across all 4 hero hues. |
| **Footer & Navigation** | Baseline mobile navbar burger floated unevenly between logo and cart button; `#4caf50` focus border in burgundy footer. | Grouped `[Cart Bag + Burger]` right-aligned cleanly inside `.navbar-icons` (`Navbar.jsx`), animated burger-to-`×` toggle, dark frosted mobile menu drawer with gilt gold active highlight, and burgundy linear-gradient footer depth with gold focus ring. |

---

## 2. Multi-Breakpoint Visual Verification (`qa_full_matrix.py`)

Inspected across all 7 required breakpoints with `0` broken images and `0` horizontal overflow:

| Breakpoint Label | Viewport | Horizontal Overflow | Broken Images | Mobile Menu Verification |
| :--- | :---: | :---: | :---: | :---: |
| `mob_320` | `320 × 568` | `false` (`0px`) | `0` | Opens cleanly; both CTAs & `01 / 04` pager visible inside first viewport |
| `mob_375` | `375 × 812` | `false` (`0px`) | `0` | Opens cleanly; arch bottle top centered below pager |
| `mob_390` | `390 × 844` | `false` (`0px`) | `0` | Opens cleanly; hamburger transitions to `×` with dark blur tray |
| `tab_768` | `768 × 1024` | `false` (`0px`) | `0` | Opens cleanly; 2-col Best Sellers / Reviews balanced |
| `desk_1024` | `1024 × 768` | `false` (`0px`) | `0` | Desktop nav inline; pills clear navbar cleanly |
| `desk_1440` | `1440 × 900` | `false` (`0px`) | `0` | Reference layout, 4-col Best Sellers & Reviews evenly aligned |
| `desk_1920` | `1920 × 1080` | `false` (`0px`) | `0` | Max-width `1400px` centered proportions & ambient circles preserved |

---

## 3. Remaining Visual Limitations

1. **Legacy Raster Label on Bottle PNGs (`public/images/perfume/`):** Product PNG artwork embeds `"Fruitivo."` (and `"EAU DE PAREUM"` spelling on Ruby/Lavender rasters) inside baked photographic pixels, which cannot be altered cleanly via CSS without degrading glass transparency/refraction (documented for replacement in [`docs/release/owner-actions.md`](../release/owner-actions.md)).
2. **External Commercial Bottle Logos in Mood Portraits (`public/people/`):** Some inherited portrait scenes show third-party branded flacons. Replaced photography is recommended prior to commercial deployment.
3. **Hero Arch Crop on Shortest Mobile Screen (`320 × 568`):** To keep headline, description, note chips, both CTA buttons, and `< 01 / 04 >` controls above the fold at `568px` height, the botanical arch begins immediately below the pager (full bottle revealed on slight scroll).
