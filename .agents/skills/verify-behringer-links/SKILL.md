---
name: verify-behringer-links
description: >-
  Verifies all official behringer.com product URLs across index.html, i18n.js,
  and app.js for HTTP 200 status, exact product page title match, and absence of
  legacy 404 URL formats. Use whenever adding, changing, or auditing hardware links.
---

# Verify Behringer Links

All official Behringer product pages use the format:
`https://www.behringer.com/en/products/<code>`

Legacy formats (`/product.html?modelCode=...`, `/product?modelCode=...`, `/brand/behringer/p/...`) return `HTTP 404`.

## Steps

1. Run the verification script from the repository root:
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\.agents\skills\verify-behringer-links\scripts\check-links.ps1
   ```
2. Inspect every printed line:
   - Confirm status is `200`.
   - Confirm the live `<title>` actually matches the product name (e.g., `0704-AAI` is `RD-6-RD`, **not** `RD-78`; `RD-78` is `0704-AAR`).
   - Confirm `LEGACY_FORMAT=0` and `BAD=0`.
3. If any link fails or mismatches, look up the current `07xx-***` / `06xx-***` / `08xx-***` SKU code via web search, update **all** occurrences in `index.html`, `i18n.js` (`ru` and `en`), and `app.js`, and re-run the script until `BAD=0`.
