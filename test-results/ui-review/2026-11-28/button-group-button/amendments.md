# Inventory amendments (initial remains immutable)

- **2026-11-29T18:30:23.307Z, before component UI observation:** the inventory header contains the
  mechanically sampled discovery clock18:29:02Z. Actual file write mtime is
  **2026-11-29T18:30:17.691Z** (Node `statSync(...).mtime.toISOString()`). Shell stat used local
  timezone despite its literal Z format; it is not used as UTC evidence. First UI check is mechanically
  recorded separately as **2026-11-29T18:33:13.708Z**. This correction changes no expected behavior.
- **2026-11-29T18:34:25.858Z, discovered after observation, BGB-02:** initial main-run assertion expected
  child `onClick(event.preventDefault())` to veto group selection. That assertion failed in all three
  engines and is preserved in `audit-results.json`. Public group docs promise cancellation from
  **root onChange**, not any child onClick. Accessible official Base UI
  `https://base-ui.com/react/utils/merge-props` (1.9.0 page, web accessed2026-11-29) explicitly separates
  `preventBaseUIHandler()` from native `preventDefault()`. Therefore child prevention only has a
  required native default-action effect here. Corrected contract: child onClick.preventDefault must
  suppress native submit/reset; selection need not be vetoed through that callback. Root onChange
  false/new preventDefault remains the explicit veto. Rerun those discriminating controls; do not
  report the preserved wrong-oracle failure as a component defect.

The second timestamp was mechanically sampled with Node `Date.toISOString()` immediately before this
source-review amendment was saved and before its dedicated rerun. No numeric threshold was changed.
