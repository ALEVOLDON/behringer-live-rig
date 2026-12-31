# BEHRINGER LIVE // RIG 26

Bilingual (`RU / EN`), mobile-friendly editorial landing page showcasing a **100% Behringer DAWless live electronic music setup** — from a quiet desktop home jam rig to a 4U festival flight case.

**Zero build step:** pure HTML, CSS, vanilla ES6+, Web Audio API, and verified official `behringer.com` product links.

## Features

- **Bilingual UI (`RU / EN`):** Instant language switcher persisted in `localStorage` (`blive_lang`), translating navigation, hero, gear cards, modal details, SVG diagram title, channel strip, FX cards, all four setup builds, sequencer labels, caveats, and metadata.
- **Core Rig Catalog (`7` units):** Role filters (`Rhythm`, `Bass / Acid`, `Chords & Pads`, `Brain & Mixer`), semantic `<article>` cards with direct official product links, and native `<dialog closedby="any">` detail sheets.
- **Interactive Routing (`#routing`):** Three accessible tabs (`CLOCK / MIDI` SVG diagram, `AUDIO → XR18` channel strip map, and `SIDECHAIN & FX` settings).
- **Four Setup Builds (`#configs`):**
  1. **01 // HOME:** `RD-6`, `Crave`, `JT-4000M Micro` / `Pro-VS Mini`, optional `Edge`, `UMC404HD`.
  2. **02 // BACKPACK:** `RD-9` (`RD-6` / `RD-8`), `Edge`, `Grind`, `TD-3-MO`, `FLOW 8` (alt: `Xenyx 1202SFX` + `FX2000`).
  3. **03 // CLUB (CORE):** `BCR32`, `RD-9`, `Edge`, `Spice`, `TD-3-MO` / `Grind`, `Pro-800` / `DeepMind 12D`, `X Air XR18`.
  4. **04 // FESTIVAL:** `WING Rack`, `BCR32`, `RD-9`, `LM Drum`, `RD-78`, `Edge`, `Spice`, `Wave`, `DeepMind 12D`.
- **Live Groove Preview (`#groove`):** 16-step Web Audio API sequencer (Play/Stop, BPM `118–142`, acid filter cutoff, per-track mute, editable steps).
- **Responsive Mobile Layout:** Hamburger navigation drawer, touch-friendly swipe hints for the SVG routing diagram and 16-step grid, and zero horizontal page overflow at `390px`.
- **Agent-Ready Workspace:** Includes `AGENTS.md`, project skills under `.agents/skills/`, and lifecycle hooks under `.agents/hooks.json`.

## Local Preview

Open `index.html` directly in a browser, or run a local server:

```powershell
python -m http.server 4173 --directory .
```

Then visit `http://127.0.0.1:4173/`.

## Tests & Verification

Requires **Node.js 22+** (uses the built-in `node:test` runner, zero npm dependencies):

```powershell
# Syntax check
node --check i18n.js
node --check app.js

# Smoke tests (i18n parity, local assets, Behringer URL format, a11y & CSS guards)
node --test tests/smoke.test.mjs

# Live check of all 22 Behringer product URLs (HTTP 200 + real <title>)
powershell -NoProfile -ExecutionPolicy Bypass -File .\.agents\skills\verify-behringer-links\scripts\check-links.ps1
```

## Project Structure

```text
.
├── index.html          # Semantic markup, routing SVG, configs, dialog
├── styles.css          # Dark industrial design system & responsive layout
├── i18n.js             # Complete RU / EN dictionary
├── app.js              # Catalog, filters, tabs, dialog, Web Audio sequencer
├── assets/             # 16:9 dark editorial hardware photography
├── tests/
│   └── smoke.test.mjs  # Zero-dependency Node.js smoke tests
├── .github/workflows/
│   └── ci.yml          # GitHub Actions syntax & smoke test check
├── .agents/            # Antigravity skills & lifecycle hooks
├── AGENTS.md           # Persistent agent memory and project rules
└── LICENSE             # MIT License
```

## Honest Notes

- The **FX2000** does not sync delay times to MIDI Clock — save delay presets in milliseconds for fixed BPMs, or use onboard DSP FX on `XR18` / `WING Rack`.
- Behringer currently has no Octatrack/Digitakt-class live stem sampler/looper with timestretching; use long reverb/delay sends on `XR18` / `WING Rack` to bridge pattern changes.

## License

MIT License — see [LICENSE](./LICENSE).
