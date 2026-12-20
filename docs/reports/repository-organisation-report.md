# Repository Organisation Report — ÉCORCE Parfums

**Repository:** `https://github.com/kausikhussain/-CORCE` (`main`)  
**Date:** 21 December 2026  
**Scope:** Structural cleanup, documentation organisation, screenshot sorting, and relative-link reconciliation — zero visual, functional, pricing, or runtime asset changes to the website.

---

## 1. Clean Root Directory

Root now retains strictly essential project-level files and directories:

- `README.md`, `.gitignore` (updated to ignore `.vercel/`), `package.json`, `package-lock.json`, `index.html`, `vite.config.js`, `eslint.config.js`
- `public/` (21 active runtime assets — untouched)
- `src/` (application code & styles — untouched)
- `scripts/` (`check-attribution.ps1`)
- `tests/` (`pricing.test.mjs`)
- `docs/` (`architecture/`, `assets/`, `release/`, `reports/`, `screenshots/`)

No empty placeholder directories (`fonts/`, `icons/`, `media/`, `.github/workflows/`), unverified `LICENSE`, or unneeded `.env.example` files were invented.

---

## 2. File Movements Executed (`git mv`)

| Previous Path | New Path |
| :--- | :--- |
| `PROJECT_AUDIT.md` | `docs/reports/project-audit.md` |
| `ECORCE_UPGRADE_AUDIT.md` | `docs/reports/upgrade-audit.md` |
| `ECORCE_VISUAL_QA_REPORT.md` | `docs/reports/visual-qa-report.md` |
| `ECORCE_FUNCTIONAL_TEST_REPORT.md` | `docs/reports/functional-test-report.md` |
| `ECORCE_PERFORMANCE_REPORT.md` | `docs/reports/performance-report.md` |
| `OWNER_ACTIONS.md` | `docs/release/owner-actions.md` |
| `RELEASE_CHECKLIST.md` | `docs/release/release-checklist.md` |
| `docs/ASSET_CREDITS.md` | `docs/assets/asset-credits.md` |
| `docs/screenshots/*.webp` (8 desktop) | `docs/screenshots/desktop/*.webp` |
| `docs/screenshots/mobile-experience.webp` | `docs/screenshots/mobile/mobile-experience.webp` |

---

## 3. New Documentation Added

- [`docs/architecture/project-architecture.md`](../architecture/project-architecture.md) — Accurate component tree, state/data flow, motion lifecycle, and deployment overview.
- [`docs/assets/asset-manifest.md`](../assets/asset-manifest.md) — Verified inventory of all 21 `public/` runtime assets and 9 documentation screenshots.
- `docs/reports/repository-organisation-report.md` — This organisation record.

---

## 4. Reference & Link Updates

- Updated [`README.md`](../../README.md) with new `docs/screenshots/desktop/` and `docs/screenshots/mobile/` paths, updated project structure tree, live Vercel deployment link, and compact **Documentation** navigation table.
- Fixed relative paths in all moved reports (`asset-credits.md`, `owner-actions.md`, `release-checklist.md`, `functional-test-report.md`, `performance-report.md`, `project-audit.md`, `upgrade-audit.md`, `visual-qa-report.md`).
- Programmatically verified every local Markdown link and HTML image `src` path resolves to an existing file on disk.

---

## 5. Files Removed

None — every pre-existing source file, active `public/` image (`21/21` verified referenced), test, script, and report was preserved. (Unused raw image dumps were already removed prior to initial publication.)

---

## 6. Preservation & Verification Summary

- **Application Code (`src/`, `public/`, `index.html`, `package.json`, `vite.config.js`):** 0 changes — all four fragrances (*Ruby Passion*, *Oud Wood*, *Lavender Blossom*, *Blue Wave*), INR pricing (`₹5,999`, `₹6,999`, `₹5,499`, `₹6,499`), animations, and shopping bag behavior remain untouched.
- **Checks Executed After Reorganisation:** `npm run lint`, `npm run test`, `npm run build`, automated Markdown link check, and live Playwright smoke verification against `vite preview` (results recorded directly in final push summary).
- **Git History:** Preserved intact with non-forced commit/push under `Kausik <kausik1027@gmail.com>`.
