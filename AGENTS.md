# Folios repo

Each folio is a self-contained folder (its own `folio.css`, `folio.js`, fonts, paper, edition). Nothing is shared at runtime between folios, so repo-wide defaults are conventions here, not linked assets.

## Mobile reading pass

Every folio in this repo must ship the mobile reading pass, which makes the page read as one newspaper column on a phone:

- On `max-width:900px`, the paper pane is hidden; `body.xray` opens it full-screen ("Original"), and citations open it at the cited statement.
- Type is sized for reading, statements are upright with long formulas fitted to the column, and `#spine` carries prev/next buttons.
- All mobile rules live inside `@media (max-width:900px)`. Desktop is the design of record: never change desktop rules while applying the pass.

`_engine/mobile.css` and `_engine/mobile.js.md` hold the canonical implementation, mobile-only. When creating or updating a folio:

1. Merge `_engine/mobile.css` into the folio's `folio.css` and make the JS edits listed in `_engine/mobile.js.md`, keeping any folio-specific content edits.
2. After improving the pass in a folio, sync the improvement back into `_engine/` so the next folio inherits it.

Verify at phone width before committing: headless chromium (`~/.cache/ms-playwright/chromium-1234/chrome-linux64/chrome --headless=new --no-sandbox --dump-dom`) with the page in a 390px iframe, since headless enforces a ~490px minimum window width.
