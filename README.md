<div align="center">

# BEHRINGER LIVE // RIG 26

**100% Behringer DAWless live electronic music setup — interactive landing page & hardware guide**

[**English**](./README.md) · [Русский](./README.ru.md)

[![CI](https://github.com/ALEVOLDON/behringer-live-rig/actions/workflows/ci.yml/badge.svg)](https://github.com/ALEVOLDON/behringer-live-rig/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-ff5e1a.svg)](./LICENSE)
[![Zero Build](https://img.shields.io/badge/Build-Zero%20Dependencies-22d37f.svg)](#local-preview)
[![Languages](https://img.shields.io/badge/Languages-RU%20%2F%20EN-f3f4f6.svg)](#features)
[![Web Audio](https://img.shields.io/badge/Audio-Web%20Audio%20API-ff5e1a.svg)](#features)

<br>

![BEHRINGER LIVE // RIG 26 — Dark hardware live setup](./assets/og-preview.jpg)

</div>

---

A bilingual (`RU / EN`), mobile-friendly editorial landing page designed around an **all-Behringer DAWless live rig** — scaling cleanly from a quiet desktop headphone jam setup to a 4U festival flight case.

Built with **zero frameworks and zero build steps**: pure HTML5, CSS3, vanilla ES6+, Web Audio API, and **22 live-verified official `behringer.com` product URLs**.

## Live Demo

- **GitHub Pages:** [https://alevoldon.github.io/behringer-live-rig/](https://alevoldon.github.io/behringer-live-rig/)

## Features

- **Full Bilingual UI (`RU / EN`):** Instant language switcher persisted in `localStorage` (`blive_lang`), translating navigation, hero, gear cards, modal detail sheets, routing SVG title, XR18 channel map, FX cards, all four setup tiers, sequencer labels, caveats, and SEO metadata.
- **Core Club Rig 3D Carousel (`7` units):** Horizontal scroll-snap carousel with native CSS scroll-driven 3D perspective/depth effects, arrow controls, slide counter (`01 / 07`), clickable dot indicators, mouse drag support, role filters, direct official links, and native `<dialog closedby="any">` inspection sheets.
- **Interactive Signal Routing (`#routing`):** Three accessible tabs with `hidden="until-found"` support:
  - `CLOCK / MIDI` — horizontal SVG diagram on desktop/tablet (`> 760px`) and a crisp vertical HTML/CSS flow tree on mobile (`<= 760px`) from `BCR32` master clock to `RD-9`, `Edge`, `Pro-800` / `DeepMind 12D`, `TD-3-MO` / `Grind`, and `Spice`.
  - `AUDIO → XR18` — channel-by-channel mixer map with an isolated kick on `CH 01`.
  - `SIDECHAIN & FX` — practical compressor ducking, hall wash, and `132 BPM` dotted-eighth delay settings.
- **Lightweight 3D Graphics & GSAP Motion (`motion.js`):** Zero-dependency Canvas 3D perspective wave grid + orbital rings in the Hero (reacts to mouse & sequencer, static frame under `prefers-reduced-motion: reduce`), plus **GSAP 3 + ScrollTrigger** choreography (Hero intro timeline, top scroll-progress bar, staggered section reveals, parallax photo bands, magnetic CTA hover, desktop 3D card tilt, and smooth `<dialog>` transitions).
- **16-Step Live Groove Preview (`#groove`):** Built-in Web Audio API sketch (Play/Stop, BPM `118–142`, resonant acid cutoff sweep, per-track mute, editable step buttons).
- **Responsive Mobile Layout (`360px`–`390px+`):** Hamburger navigation drawer, vertical MIDI tree (no awkward SVG swiping), `44px` sequencer touch targets, `touch-action: pan-x pan-y` horizontal scrollers, and zero page overflow.
- **Social Preview & Favicon:** Custom `1200×630` Open Graph / Twitter Card banner (`assets/og-preview.jpg`) and inline SVG favicon.
- **About Section (`#about`):** Compact project overview with GitHub repository/release links, stack & MIT metadata, and independent fan-project disclaimer.
- **Agent-Ready Repository:** Ships with `AGENTS.md` persistent memory, `.agents/skills/` runbooks, and `.agents/hooks.json` lifecycle hooks.

## Four Setup Builds

| Tier | Venue / Use Case | Core Hardware |
| :--- | :--- | :--- |
| **01 // HOME** | Desktop jams, headphones, DAW capture | [RD-6](https://www.behringer.com/en/products/0704-AAI), [Crave](https://www.behringer.com/en/products/0718-AAJ), [JT-4000M Micro](https://www.behringer.com/en/products/0722-ACI) / [Pro-VS Mini](https://www.behringer.com/en/products/0722-ABF), optional [Edge](https://www.behringer.com/en/products/0718-ABM), [UMC404HD](https://www.behringer.com/en/products/0805-AAT) |
| **02 // BACKPACK** | Bars, streams, carry-on sets | [RD-9](https://www.behringer.com/en/products/0704-AAB) ([RD-6](https://www.behringer.com/en/products/0704-AAI) / [RD-8](https://www.behringer.com/en/products/0704-AAO)), [Edge](https://www.behringer.com/en/products/0718-ABM), [Grind](https://www.behringer.com/en/products/0718-ACI), [TD-3-MO](https://www.behringer.com/en/products/0718-ABX), [FLOW 8](https://www.behringer.com/en/products/0603-AEW) *(alt: [Xenyx 1202SFX](https://www.behringer.com/en/products/0601-AHS) + [FX2000](https://www.behringer.com/en/products/0828-AAG))* |
| **03 // CLUB (CORE)** | Clubs up to 800–1000 cap | [BCR32](https://www.behringer.com/en/products/0715-AAW), [RD-9](https://www.behringer.com/en/products/0704-AAB), [Edge](https://www.behringer.com/en/products/0718-ABM), [Spice](https://www.behringer.com/en/products/0718-ACD), [TD-3-MO](https://www.behringer.com/en/products/0718-ABX) / [Grind](https://www.behringer.com/en/products/0718-ACI), [Pro-800](https://www.behringer.com/en/products/0718-ABF) / [DeepMind 12D](https://www.behringer.com/en/products/0718-AAA), [XR18](https://www.behringer.com/en/products/0605-AAD) |
| **04 // FESTIVAL** | Touring 4U flight case, main stage | [WING Rack](https://www.behringer.com/en/products/0604-AAE), [BCR32](https://www.behringer.com/en/products/0715-AAW), [RD-9](https://www.behringer.com/en/products/0704-AAB), [LM Drum](https://www.behringer.com/en/products/0704-AAC), [RD-78](https://www.behringer.com/en/products/0704-AAR), [Edge](https://www.behringer.com/en/products/0718-ABM), [Spice](https://www.behringer.com/en/products/0718-ACD), [Wave](https://www.behringer.com/en/products/0722-ABD), [DeepMind 12D](https://www.behringer.com/en/products/0718-AAA) |

## Local Preview

Open `index.html` directly in your browser, or serve it locally:

```powershell
python -m http.server 4173 --directory .
```

Then visit `http://127.0.0.1:4173/`.

## Tests & Verification

Requires **Node.js 22+** (uses the built-in `node:test` runner, zero npm dependencies):

```powershell
# Syntax checks
node --check i18n.js
node --check app.js
node --check motion.js

# 17 smoke tests (i18n parity, local assets, Behringer URL format, OG tags, carousel, GSAP, mobile & a11y guards)
node --test tests/smoke.test.mjs

# Live check of all 22 official Behringer URLs (HTTP 200 + exact page title)
powershell -NoProfile -ExecutionPolicy Bypass -File .\.agents\skills\verify-behringer-links\scripts\check-links.ps1
```

## Project Structure

```text
.
├── index.html          # Semantic markup, routing SVG, 4 configs, native dialog
├── styles.css          # Dark industrial design system & mobile-first safeguards
├── i18n.js             # Complete RU / EN dictionary
├── app.js              # Catalog, filters, tabs, dialog, Web Audio sequencer
├── motion.js           # Lightweight 3D Hero wave canvas & desktop card tilt FX
├── assets/             # Editorial 16:9 hardware photos + 1200×630 og-preview.jpg
├── tests/
│   └── smoke.test.mjs  # Zero-dependency Node.js smoke tests
├── .github/workflows/
│   └── ci.yml          # GitHub Actions syntax & smoke tests
├── .agents/            # Antigravity project skills & lifecycle hooks
├── AGENTS.md           # Persistent agent memory & engineering rules
├── README.md           # English documentation
├── README.ru.md        # Russian documentation
└── LICENSE             # MIT License
```

## Honest Notes

- **FX2000** does **not** sync delay times to MIDI Clock — save delay presets in milliseconds for fixed BPMs, or rely on the onboard DSP FX inside `XR18` / `WING Rack`.
- Behringer currently offers no Octatrack/Digitakt-class live stem sampler/looper with timestretching; use long hall/delay sends on `XR18` / `WING Rack` to bridge pattern changes.

## License

MIT License — see [LICENSE](./LICENSE).
