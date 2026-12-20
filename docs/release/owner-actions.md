# Owner Actions & External Production Dependencies — ÉCORCE Parfums

This repository runs locally as an interactive luxury storefront concept with zero hardcoded API keys or backend secrets. Before launching **ÉCORCE Parfums** as a live commercial storefront, the project owner must configure or supply the following external dependencies:

---

## 1. Visual Assets & Brand Artwork Replacements

- **Replace Legacy Bottle Label Raster Artwork (`public/images/perfume/*.png`):**  
  The inherited product bottle PNGs (`ruby-passion-bottle.png`, `oud-wood-bottle.png`, `lavender-blossom-bottle.png`, `blue-wave-bottle.png`) and botanical scene PNGs (`*-bg.png`) visually print the legacy label text **"Fruitivo."** (along with `"EAU DE PAREUM"` spelling on Ruby Passion and Lavender Blossom artwork). Replace these with photography or studio renders bearing **ÉCORCE Parfums** branding.
- **Replace Inherited Promotional & Editorial Stock Photography (`public/banner/`, `public/people/`, `public/reviews/`):**  
  Several inherited images depict external commercial fragrances (e.g., *Elie Saab*, *Sauvage*, *Versace* / third-party flacons) and lack documented stock-license receipts ([`docs/assets/asset-credits.md`](../assets/asset-credits.md)). Substitute with licensed studio photography or original campaign stills before public commercial deployment.

---

## 2. Commercial Pricing, GST & Logistics Configuration

- **Confirm Official INR SKU Pricing (`src/data/pricing.js`):**  
  Current product values (`₹5,999`, `₹6,999`, `₹5,499`, `₹6,499`), the `₹5,000` free-shipping threshold, `₹450` standard shipping estimate, and sample promo codes (`ECORCE20`, `FRUITIVO20`) are configurable placeholder demonstration values. Update `PRODUCT_PRICES_INR`, `SHIPPING_CONFIG`, and `PROMO_CONFIG` in `src/data/pricing.js` with merchant-approved figures, add multi-volume SKUs (`30ml`, `50ml`, `100ml`) only once commercial records exist, and supply applicable GST / HSN tax configuration.
- **Carrier & Pin-Code Delivery Serviceability:**  
  Configure a real Indian logistics provider (e.g., Delhivery, Blue Dart, Shiprocket) via server-side API endpoints if pin-code ETAs and dynamic courier charges are required.

---

## 3. Payment Gateway, Order Backend & Customer Data

- **Live Payment Integration (Not Connected):**  
  `CartDrawer.jsx` currently executes a client-side checkout UI preview generating sample reference `#DEMO-EC-...`. For commercial transactions, integrate a live payment gateway (such as **Razorpay** or **Stripe**) with server-side webhook signature verification (`HMAC-SHA256`) and order reconciliation. Never place merchant secret keys inside `VITE_` client environment variables.
- **Order Persistence, Inventory & Transactional Email:**  
  Implement backend endpoints for order creation, SKU stock validation, GST invoicing, and real transactional email confirmations (the footer newsletter form is currently a local UI preview with no email transmission).

---

## 4. Genuine Reviews & Legal Compliance Pages

- **Approved Customer Reviews (`src/components/Reviews.jsx`):**  
  Current quote cards (`Ethan R.`, `Maya L.`, `Priya K.`, `Jordan B.`) are labelled cleanly as illustrative concept personas (`Sample Persona · Demo`). Replace them with genuine, consented buyer testimonials—or remove/hide the section—for commercial release.
- **Legal Disclosures & Policies (`src/components/Footer.jsx`):**  
  Wire real routes/documents for Shipping Policy, Returns & Refunds Policy, Privacy Policy, Terms of Service, and verifiable business registered address/contact details once incorporated.

---

## 5. GitHub Repository & Deployment

- **GitHub Repository:** Published to `https://github.com/kausikhussain/-CORCE` (`main` branch).
- **Live Hosting / Deployment:** Static Vite build outputs to `dist/` with no required environment variables. Authenticate your hosting CLI (`vercel login` or connect the repository in Vercel/Netlify/GitHub Pages) to deploy `main` to production.
