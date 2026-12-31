---
name: manage-rig-content
description: >-
  Runbook for adding or editing Behringer hardware items, setup tiers, routing
  entries, or UI copy while preserving RU/EN parity, accessibility, official link
  integrity, and mobile layout safety. Use when updating gear cards, configs, or copy.
---

# Manage Rig Content

Follow this checklist whenever modifying gear items, setup configurations, routing details, or landing-page text.

## Adding or Editing a Core Gear Card

1. Add or update the entry in `GEAR_BASE` inside `app.js` (`id`, `index`, `role`, `model`, `tags`, `links` using verified `https://www.behringer.com/en/products/<code>` URLs).
2. Add or update matching localized fields (`roleLabel`, `short`, `summary`, `tip`, `alt`) in **both** `window.I18N.ru.gear` and `window.I18N.en.gear` inside `i18n.js`.
3. Update the filter chip counts (`<span class="chip-count">`) in `index.html` if the total count or category counts change.
4. Keep `<article class="gear-card">` semantic: never nest `<a>` inside `<button>`.

## Adding or Editing a Setup Configuration (`#configs`)

1. Update `#configs` in `index.html` (tab button + `[role="tabpanel"]` wrapping `.panel-inner.config-card`).
   - Do **not** place padding/backgrounds directly on `[role="tabpanel"]` (breaks `hidden="until-found"`).
   - Keep `hidden="until-found"` on inactive panels and `aria-selected="true"` + `tabindex="0"` on the active tab.
2. Add matching keys in both `I18N.ru` and `I18N.en` (`text` and `html` sections).
3. Update the section title count if the number of tiers changes (e.g., "Четыре сборки" / "Four builds").
4. Link every specific hardware model to its verified official page on `behringer.com/en/products/<code>`.

## Verification Before Committing

1. Run JS syntax checks:
   ```powershell
   node --check i18n.js; node --check app.js
   ```
2. If any URL changed, run the `verify-behringer-links` script:
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\.agents\skills\verify-behringer-links\scripts\check-links.ps1
   ```
3. Visually verify in a browser at both desktop (`~1440x900`) and mobile (`390x844`):
   - Switch `RU -> EN -> RU` and confirm no leftover untranslated strings.
   - Check zero horizontal page overflow on mobile (especially `#routing` SVG inside `.diagram-wrap`).
4. Commit with a concise English Conventional Commit message.
