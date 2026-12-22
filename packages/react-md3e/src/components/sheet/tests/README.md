# Sheet motion and native slot regressions

Follow [UI Invariant Discovery](../../../../../../docs/testing/ui-quality.md) before running these checks.
From the repository root, build the package and run the focused Chromium suite:

```sh
npm run build
npm exec -- playwright test --config packages/react-md3e/src/components/sheet/tests/playwright.contracts.config.ts
```

[The suite](sheet-contracts.browser.spec.ts) builds the [Vite fixture](sheet-contracts.fixture.tsx)
once per worker using public package imports and extracted CSS. It covers automatic and fixed heights,
both side anchors, and default and replacement roots. The [focused configuration](playwright.contracts.config.ts)
uses one worker and no retries. The [main browser suite](../../../../../../playwright.config.ts) uses two workers
locally and one per CI shard. Use `--workers=1` to match CI scheduling.

## Requirements

| ID        | Expected behavior                                                                                                                      |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `SHS-001` | Sheets stay attached to their edge and within the allowed bounds during entry, exit, reduced motion, and interruption.                 |
| `SHS-002` | Replacing the close button root preserves IconButton geometry, hit area, type, keyboard behavior, event cancellation, and ref cleanup. |
| `SHS-003` | Autofocus does not scroll the positioning viewport or cancel visible travel.                                                           |
| `SHS-004` | After an accepted swipe, the sheet moves from the release position to the screen edge without jumping back.                            |
| `SHS-005` | Keyboard focus scrolls the content, not the positioning viewport, on bottom, start, and end sheets.                                    |
| `SHS-006` | Reversing a swipe keeps the panel against its edge during the drag and after release, including with reduced motion.                   |

## Why the checks measure the panel

With `overflow: hidden`, autofocus can scroll a viewport programmatically. During entry, that scroll can
cancel a positive translation. Before the fix, the transform changed, but `scrollTop` on bottom sheets
and `scrollLeft` on right sheets moved by the same distance. Both constrained and fixed heights reproduced
the problem. Left entry produced negative overflow that the viewport could not scroll into view.

The positioning viewport uses `overflow: clip`. Only the content region scrolls.
See [CSS Overflow 3, section 3.1](https://www.w3.org/TR/2025/WD-css-overflow-3-20251007/#valdef-overflow-clip),
Working Draft of 2025-10-07, accessed 2026-12-03.

Where a test requires visible travel, it samples positions strictly between 5% and 95% of the journey.
They must occupy at least three distinct 5% intervals. This excludes subpixel movement near an endpoint.
The checks allow 0.5 CSS px of measurement error and at most 50 ms between frames.
Inspect the native PNG captures as evidence, not as approved baselines.
See [Playwright's CI worker guidance](https://playwright.dev/docs/ci#workers).
