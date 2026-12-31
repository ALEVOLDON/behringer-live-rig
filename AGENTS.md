# AGENTS.md — BEHRINGER LIVE // RIG 26

This file is the canonical project memory and rule set for AI agents working in this repository.

## Project Overview

- **Type:** Static bilingual (`RU / EN`) editorial landing page for an all-Behringer DAWless live electronic music setup.
- **Location:** `C:\Users\alevo\Desktop\behringer-live-rig` (branch `main`, no build step, no package manager).
- **Stack:** Vanilla HTML5, CSS3, ES6+ JavaScript, Web Audio API (16-step groove preview), Google Fonts (`Unbounded`, `Inter`, `JetBrains Mono`).
- **Assets:** `assets/hero-rig.jpg`, `assets/macro-patch.jpg`, `assets/club-stage.jpg` (16:9 dark editorial hardware photography).

## File Map

| File | Responsibility |
| :--- | :--- |
| `index.html` | Semantic markup, nav + mobile drawer (`#mobileNav`), Hero, Gear filter bar, Macro band, Routing SVG & tabs (`#routing`), 4 setup configs (`#configs`), Web Audio sequencer (`#groove`), Stage/caveats (`#stage`), native `<dialog id="gearDialog">`. |
| `styles.css` | Industrial dark theme tokens (`#0B0C0E`, `#111317`, `#FF5E1A`, `#22D37F`), responsive layout (`960px`, `860px`, `760px`, `520px`), scroll-driven `view()` animations with `prefers-reduced-motion` guards. |
| `i18n.js` | Complete `window.I18N` dictionary (`ru` and `en`) for `text`, `html`, `attrs`, `metaTitle`, `metaDesc`, and `gear` descriptions. |
| `app.js` | `GEAR_BASE` catalog, filtering, card rendering (`<article>` with separate detail button & external link), `<dialog>` logic + `closedby` fallback, accessible tabs, mobile menu, `localStorage` (`blive_lang`), Web Audio sequencer. |
| `.agents/skills/` | Project runbooks: `verify-behringer-links` and `manage-rig-content`. |
| `.agents/hooks.json` | Lifecycle hooks (`SessionStart` live repo context, `PostToolUse` JS syntax guard). |

## Core Project Rules

1. **Zero-Build Static Simplicity**
   - Keep the site working both over HTTP (`python -m http.server 4173`) and directly via `file://`.
   - Do not introduce bundlers, frameworks, or npm dependencies unless explicitly requested.

2. **Bilingual Parity (`RU` + `EN`)**
   - Any text change or new UI section **must** update `index.html` (default Russian markup) **and** both `window.I18N.ru` and `window.I18N.en` in `i18n.js`.
   - Keep `data-i18n` for plain text (`textContent`) and `data-i18n-html` only for static trusted markup containing `<strong>` or verified `<a>` links.
   - Keep `GEAR_BASE` IDs in `app.js` aligned with `I18N.{ru,en}.gear` keys.
   - Language switcher (`RU / EN`) must stay visible on both desktop and mobile viewports and persist in `localStorage` under `blive_lang`.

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
   - Keep `<dialog id="gearDialog" closedby="any">` free of redundant `role="dialog"` / `aria-modal`. Keep the `pointerdown`/`pointerup` light-dismiss fallback for Safari.
   - Keep `[role="tabpanel"]` free of background/padding (put styling on `.panel-inner`) so `hidden="until-found"` works cleanly.
   - **Grid overflow guard:** `.tabpanels-stack` must stay `grid-template-columns: minmax(0, 1fr);` and `[role="tabpanel"]`, `.panel-inner`, `.diagram-wrap` must stay `min-width: 0; max-width: 100%;` so the `720px` routing SVG scrolls internally without overflowing a `390px` viewport.
   - Keep `prefers-reduced-motion` respected; do not add auto-playing audio.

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
   - Before committing, run syntax checks (`node --check i18n.js`, `node --check app.js`) and link verification when URLs changed.

## Quick Verification Commands

```powershell
# JS syntax
node --check i18n.js; node --check app.js

# Verify all Behringer URLs (HTTP 200 + real <title>)
powershell -NoProfile -ExecutionPolicy Bypass -File .\.agents\skills\verify-behringer-links\scripts\check-links.ps1

# Local preview server
python -m http.server 4173 --directory .
```
