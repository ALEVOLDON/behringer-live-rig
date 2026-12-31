# AGENTS.md — BEHRINGER LIVE // RIG 26

This file is the canonical project memory and rule set for AI agents working in this repository.

## Project Overview

- **Type:** Static bilingual (`RU / EN`) editorial landing page for an all-Behringer DAWless live electronic music setup.
- **Location:** `C:\Users\alevo\Desktop\behringer-live-rig` (branch `main`, GitHub: `ALEVOLDON/behringer-live-rig`, GitHub Pages: `https://alevoldon.github.io/behringer-live-rig/`).
- **Stack:** Vanilla HTML5, CSS3, ES6+ JavaScript, Web Audio API (16-step groove preview), Canvas 3D Hero wave, GSAP `3.12.7` + `ScrollTrigger` (via jsDelivr CDN), Google Fonts (`Unbounded`, `Inter`, `JetBrains Mono`). Zero build step, zero npm dependencies.
- **Assets:** `assets/hero-rig.jpg`, `assets/macro-patch.jpg`, `assets/club-stage.jpg` (16:9 dark editorial hardware photography), `assets/og-preview.jpg` (`1200×630` Open Graph / Twitter Card preview).

## File Map

| File | Responsibility |
| :--- | :--- |
| `index.html` | Semantic markup (`<body id="top">`), Open Graph / Twitter Card + inline SVG favicon, nav + mobile drawer (`#mobileNav`) + `#scrollProgress` + `#fxToggle`, Hero, 3D Gear Carousel (`#core`), Macro band, Routing SVG & mobile vertical tree (`#routing`), 4 setup configs (`#configs`), Web Audio sequencer (`#groove`), Stage/caveats (`#stage`), About (`#about`), native `<dialog id="gearDialog">`. |
| `styles.css` | Industrial dark theme tokens (`#0B0C0E`, `#111317`, `#FF5E1A`, `#22D37F`), responsive layout (`960px`, `860px`, `760px`, `520px`, `400px`), scroll-snap 3D carousel (`carousel-card-3d`), vertical mobile MIDI tree, `@starting-style` `<dialog>` transitions, `prefers-reduced-motion` guards. |
| `i18n.js` | Complete `window.I18N` dictionary (`ru` and `en`) for `text`, `html`, `attrs`, `metaTitle`, `metaDesc`, and `gear` descriptions. |
| `app.js` | `GEAR_BASE` catalog, filtering, 3D carousel navigation/dots/drag (desktop starts centered on `02 RD-9`, mobile on `01 BCR32`), `<dialog>` + `closedby` fallback, accessible tabs, mobile menu, `localStorage` (`blive_lang`), Web Audio sequencer, reliable `#top` smooth scroll. |
| `motion.js` | 3D Canvas Hero wave + orbital rings (always renders crisp static frame under reduced motion, live animation when FX active), desktop 3D card tilt + glare, always-on `#scrollProgress` (clean handoff to GSAP), GSAP 3 + `ScrollTrigger` choreography, `#fxToggle` (`localStorage` key `blive_fx`). |
| `tests/smoke.test.mjs` | Zero-dependency Node.js (`node:test`) smoke suite (`17` tests: files, local refs, i18n parity, `GEAR_BASE` sync, Behringer `/en/products/` URLs, OG tags, 3D carousel, GSAP, mobile/touch guards, `#top`, `#about`). |
| `.github/workflows/ci.yml` | GitHub Actions CI on Node 22: `node --check` (`i18n.js`, `app.js`, `motion.js`) + `node --test tests/smoke.test.mjs`. |
| `.agents/skills/` | Project runbooks: `verify-behringer-links` and `manage-rig-content`. |
| `.agents/hooks.json` | Lifecycle hooks (`SessionStart` live repo context, `PostToolUse` JS syntax guard). |

## Core Project Rules

1. **Zero-Build Static Simplicity**
   - Keep the site working over HTTP (`python -m http.server 4173`), GitHub Pages, and directly via `file://`.
   - Do not introduce bundlers, frameworks, or npm dependencies unless explicitly requested.
   - When updating `styles.css`, `i18n.js`, `app.js`, or `motion.js`, bump the `?v=` cache-busting query string consistently in `index.html`.

2. **Bilingual Parity (`RU` + `EN`)**
   - Any text change or new UI section **must** update `index.html` (default Russian markup) **and** both `window.I18N.ru` and `window.I18N.en` in `i18n.js` (including `attrs` for `aria-label` / `title`).
   - Keep `data-i18n` for plain text (`textContent`) and `data-i18n-html` only for static trusted markup containing `<strong>` or verified `<a>` links.
   - Keep `GEAR_BASE` IDs in `app.js` aligned with `I18N.{ru,en}.gear` keys.
   - Language switcher (`RU / EN`) and `FX` toggle must stay visible on both desktop and mobile (`360px+`) without header wrapping or overflow.

3. **Official Behringer URLs (Critical Memory)**
   - Behringer uses **`https://www.behringer.com/en/products/<code>`**.
   - **Legacy formats return HTTP 404:** never use `/product.html?modelCode=...`, `/product?modelCode=...`, or `/brand/behringer/p/...`.
   - Known gotchas:
     - `0704-AAI` is **`RD-6-RD`**, NOT `RD-78`.
     - `RD-78` is `0704-AAR`; `RD-8 MKII` is `0704-AAO`.
     - `Xenyx 1202SFX` is `0601-AHS`.
   - Always verify every new or changed URL with `.agents/skills/verify-behringer-links/scripts/check-links.ps1` (checks `HTTP 200` and actual `<title>`).

4. **HTML Semantics, Accessibility & Mobile Safety**
   - Never nest `<a>` inside `<button>` — gear cards use `<article class="gear-card">` with separate `Разбор →` / `Details →` button and external Behringer link(s).
   - Keep `id="top"` on `<body>` (never on sticky `<header>`).
   - Keep `<dialog id="gearDialog" closedby="any">` free of redundant `role="dialog"` / `aria-modal`, and preserve the `pointerdown`/`pointerup` light-dismiss fallback for Safari.
   - Keep `[role="tabpanel"]` free of background/padding (put styling on `.panel-inner`) so `hidden="until-found"` works cleanly.
   - **Mobile safeguards (`360×800` & `390×844`):**
     - `.tabpanels-stack` must stay `grid-template-columns: minmax(0, 1fr);` with `min-width: 0; max-width: 100%;` on panels.
     - Keep `.routing-mobile-tree` visible on `<= 760px` (hiding `.diagram-wrap`) and `touch-action: pan-x pan-y; overscroll-behavior-x: contain;` on horizontal scrollers.
     - Respect `prefers-reduced-motion` by default (explicit opt-in via `#fxToggle`); never auto-play audio.

5. **Domain Accuracy**
   - Do not claim **Virtualizer 3D FX2000** syncs to MIDI Clock (it does not; delay times must be saved in ms presets).
   - Acknowledge the single-brand limitation transparently (no Octatrack/Digitakt-class live stem sampler/looper with timestretch).
   - Current 4 setup tiers in `#configs`:
     1. `01 // ДОМ` (`HOME`): `RD-6`, `Crave`, `JT-4000M Micro` / `Pro-VS Mini`, optional `Edge`, `UMC404HD`.
     2. `02 // РЮКЗАК` (`BACKPACK`): `RD-9` (`RD-6`/`RD-8`), `Edge`, `Grind`, `TD-3-MO`, `FLOW 8` (alt: `Xenyx 1202SFX` + `FX2000`).
     3. `03 // КЛУБ (БАЗА)` (`CLUB`): `BCR32`, `RD-9`, `Edge`, `Spice`, `TD-3-MO`/`Grind`, `Pro-800`/`DeepMind 12D`, `X Air XR18`.
     4. `04 // ФЕСТИВАЛЬ` (`FESTIVAL`): `WING Rack`, `BCR32`, `RD-9`, `LM Drum`, `RD-78`, `Edge`, `Spice`, `Wave`, `DeepMind 12D`.

6. **Communication & Git Conventions**
   - Respond to the user in **Russian** unless asked otherwise.
   - Write code, identifiers, technical comments, and **Conventional Commit** messages in **English**.
   - Before committing, run `node --check` on all JS files, `node --test tests/smoke.test.mjs`, and `check-links.ps1` when URLs changed.

## Quick Verification Commands

```powershell
# JS syntax
node --check i18n.js; node --check app.js; node --check motion.js

# Smoke tests (17 tests, zero npm deps)
node --test tests/smoke.test.mjs

# Verify all 22 Behringer URLs (HTTP 200 + real <title>)
powershell -NoProfile -ExecutionPolicy Bypass -File .\.agents\skills\verify-behringer-links\scripts\check-links.ps1

# Local preview server
python -m http.server 4173 --directory .
```
