# Release Checklist — ÉCORCE Parfums (`kausikhussain/-CORCE`)

Pre-publication verification performed against `e:\Perfume\perfume-source` before pushing to `https://github.com/kausikhussain/-CORCE.git`.

---

## 1. Repository & Identity Verification
- [x] Target remote verified as public standalone repository (`kausikhussain/-CORCE`, `fork: false`, `size: 0`, default branch `main`).
- [x] `origin` remote updated to `https://github.com/kausikhussain/-CORCE.git`.
- [x] Local repository Git identity configured (`user.name = Kausik`, `user.email = kausik1027@gmail.com`).
- [x] Verified `kausik1027@gmail.com` resolves directly to GitHub user `kausikhussain` (`id: 192858854`).
- [x] Existing `.git` history preserved (`acda7f7` by `alagappan567` untouched; all new commits authored by `Kausik <kausik1027@gmail.com>` with zero bot/AI co-author trailers).

## 2. Repository Hygiene & Secrets Check
- [x] `.gitignore` excludes `node_modules/`, `dist/`, `build/`, `coverage/`, `.env`, `.env.*` (`!.env.example`), `.playwright-qa/`, logs, and editor temp files.
- [x] Scanned codebase for `import.meta.env`, `process.env`, API keys, tokens, and credentials — zero secrets or unused `.env` configs exist.
- [x] Removed ~26 MB of unreferenced raw photo dumps (`public/perfume/`, `public/perfume bg/`, `public/ui layout/`, orphan banner & 6 unused portraits).
- [x] Only active runtime assets (`21` files in `public/`) and real browser screenshots (`9` `.webp` captures in `docs/screenshots/`) are tracked.

## 3. Build, Lint & Unit Tests
- [x] `npm run lint` (`eslint .`) passes with **0 errors, 0 warnings**.
- [x] `npm run test` (`node --test tests/pricing.test.mjs`) passes **8 / 8 tests** across INR formatting (`en-IN`), catalogue price mapping, shipping thresholds, and `ECORCE20` discount calculation.
- [x] `npm run build` (`vite build`) succeeds cleanly with multi-chunk optimization (`dist/` ignored cleanly).

## 4. Browser Functional & Visual Verification (`http://localhost:5173`)
- [x] Dev server boots cleanly in Vite (`http://localhost:5173/`).
- [x] All `13` rendered `<img>` elements load with `naturalWidth > 0` (`0` broken images).
- [x] Zero console errors and zero uncaught page errors across desktop (`1440×900`) and mobile (`390×844`).
- [x] Zero `$` / USD prices detected anywhere in the rendered DOM.
- [x] Hero carousel pill & arrow transitions verified across Ruby Passion, Oud Wood, Lavender Blossom, and Blue Wave.
- [x] GSAP `ScrollTrigger` bottle flight lands centered on Card #1 in `#best-sellers`.
- [x] Shopping bag (`CartDrawer`) adds items, calculates INR subtotals & `ECORCE20` 20% discount, persists across `page.reload()` via `localStorage`, and renders honest demo checkout state.
- [x] Mood Finder accordion works via mouse & keyboard (`Enter`/`Space`) with direct bag addition.
- [x] Navbar `#footer` scroll anchor fixed; mobile burger menu toggles properly with **0 px horizontal overflow** at `390×844`.

## 5. Honest Documentation & Claims Audit
- [x] All screenshots in `docs/screenshots/` captured live from `localhost:5173` and visually inspected.
- [x] Unverified production, clinical review (`4.9 / 5`, `2,400+ verified reviews`), and real checkout email/reservation claims replaced or clearly labeled as conceptual demos.
- [x] [`README.md`](../../README.md), [`docs/reports/project-audit.md`](../reports/project-audit.md), and [`docs/assets/asset-credits.md`](../assets/asset-credits.md) reviewed and synchronized with actual code.
