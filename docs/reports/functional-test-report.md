# ÉCORCE Parfums — Functional, Accessibility & Unit Test Report

**Verified URL:** `http://localhost:5173/`  
**Test Execution Date:** 20 December 2026

---

## 1. Automated Unit Tests (`npm run test`)

Executed `node --test tests/pricing.test.mjs` — **8 / 8 tests passed across 3 suites (`0` failed, `0` skipped, duration `116.8ms`):**

| Suite & Case | Verified Behavior | Result |
| :--- | :--- | :---: |
| **INR Currency Formatter (1/2)** | `formatINR(0)` → `₹0`, `formatINR(999)` → `₹999`, `formatINR(1499)` → `₹1,499`, `formatINR(5999)` → `₹5,999`, `formatINR(12500)` → `₹12,500`, `formatINR(125000)` → `₹1,25,000` (Indian lakh grouping, zero decimal places) | PASS |
| **INR Currency Formatter (2/2)** | Rounds float inputs (`5999.6` → `₹6,000`) and guards negative/NaN/undefined values safely to `₹0` | PASS |
| **Catalogue Integrity (1/2)** | Confirms all `4` fragrances in `src/data/perfumes.js` match `PRODUCT_PRICES_INR`, `getProductPriceINR()`, prefix with `₹`, and contain zero `$` symbols | PASS |
| **Catalogue Integrity (2/2)** | Unknown SKU ID falls back safely to default catalogue rupee price | PASS |
| **Cart Math — Empty Bag** | Empty bag yields `subtotal: 0`, `discountAmount: 0`, `shipping: 0`, `total: 0`, `totalCount: 0` | PASS |
| **Cart Math — Free Shipping Tier** | `1 × ₹5,999` meets `₹5,000` threshold (`isFreeShipping: true`, `shipping: 0`, `total: 5999`) | PASS |
| **Cart Math — Below Threshold** | `1 × ₹2,500` stays below `₹5,000` (`remainingForFreeShipping: 2500`, `shipping: 450`, `total: 2950`) | PASS |
| **Cart Math — `ECORCE20` Discount** | `1 × Ruby Passion (₹5,999) + 2 × Oud Wood (₹6,999)` = `subtotal: 19997`, `discountAmount: 3999` (20% rounded integer), `shipping: 0`, `total: 15998` | PASS |

---

## 2. Static Linting (`npm run lint`)

Executed `eslint .` against [`eslint.config.js`](../../eslint.config.js):
- **Result:** **0 errors, 0 warnings** across all JSX components, stores, utilities, and `tests/pricing.test.mjs`.

---

## 3. End-to-End Browser QA Matrix (`qa_full_matrix.py`)

Verified live in headless Chromium against the running dev server (`http://localhost:5173/`):

| Workflow Checked | Concrete Steps & Assertions Verified | Status |
| :--- | :--- | :---: |
| **Zero USD Policy** | Scanned visible `document.body.innerText` via regex `/\$\d+/g` — `0` dollar strings detected anywhere | PASS |
| **Hero Carousel & Keyboard** | Clicked tabs `Oud`, `Lavender`, `Blue Wave` and pressed `ArrowRight` key on `#home`; confirmed eyebrow updates dynamically (`N° 02`, `N° 03`, `N° 04`, `N° 01`) | PASS |
| **Bottle Flight & Reverse Scroll** | Scrolled from hero to `#best-sellers` confirming Card #1 (`ruby-passion`) bottle lands visibly (`opacity >= 0.99`), then scrolled back to `y = 0` confirming hero bottle restores cleanly (`opacity >= 0.99`) | PASS |
| **Best Sellers Add & Bag Math** | Clicked Card #1 *Add to Bag* (`₹5,999`), clicked `+` (`₹11,998`), clicked `-` (`₹5,999`), added Card #2 *Oud Wood* (`+ ₹6,999`), applied invalid promo (`BADCODE` → error message shown), applied `ECORCE20` → verified `Demo Total ₹10,398` (`-₹2,600` discount + free shipping unlocked) | PASS |
| **LocalStorage Bag Persistence** | Reloaded page (`page.reload()`) with 2 items in bag; confirmed `.nav-cart-badge` rendered `2` immediately from `ecorce-bag-storage` | PASS |
| **Drawer Escape & Demo Checkout** | Pressed `Escape` to dismiss drawer cleanly; reopened via navbar cart icon; clicked `Simulate Order`; verified honest UI confirmation `"Demo Checkout Simulated"` + `#DEMO-EC-...` reference | PASS |
| **Mood Finder Pairing** | Clicked `The Magnetic` tab (`aria-selected="true"`); confirmed pairing pill displays `Oud Wood · ₹6,999` and direct `Add Pairing to Bag →` button is interactive | PASS |
| **Newsletter Demo Form** | Entered email in footer form and submitted; button transitioned cleanly to `Subscribed (Demo) ✓` with input reset | PASS |
| **Mobile Menu (`320px–768px`)** | Tested `.navbar-burger` click across `320×568`, `375×812`, `390×844`, `768×1024`; `.navbar-links.is-open` became visible with `0` horizontal overflow | PASS |
| **Reduced Motion Mode** | Emulated `prefers-reduced-motion: reduce`; verified splash `.loader` count is `0` immediately on load and `.mood-option` cards render at full `opacity: 1` without stagger delay | PASS |
| **Console & Image Health** | Checked across all 7 breakpoints (`320` to `1920`) — `0` console errors, `0` uncaught page errors, `0` broken images | PASS |
