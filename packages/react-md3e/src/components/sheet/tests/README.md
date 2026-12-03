# Sheet motion and native-slot regressions

`sheet-contracts.browser.spec.ts` consumes the built public package and extracted CSS. The fixture
keeps ordinary autofocus and includes default/forwarding roots, auto-height and fixed-height bottom
panels, and both physical side anchors. Run after the package build:

```sh
npm exec -- playwright test --config packages/react-md3e/src/components/sheet/tests/playwright.contracts.config.ts
```

SHS-001 protects native intermediate attachment and the outward size envelope during entry, exit,
reduced motion and interruption. SHS-002 preserves IconButton composition when replacing its native
close root, including glyph/hit geometry, ref cleanup, type, keyboard and event cancellation.

SHS-003 protects actual travel during autofocus. A positioning viewport with `overflow: hidden`
remains programmatically scrollable: focusing a control in a positively translated sheet can scroll
that viewport by the same distance, cancelling the animation's visible movement. Independent before-fix
records showed correct interpolated offsets/transforms but matching viewport scrollTop (bottom) or
scrollLeft (right). Prior max/clamp and fixed-height controls reproduced the problem; left entry did
not because negative overflow could not be scrolled into view.

The positioning viewport now uses `overflow: clip`; the content region retains its own scrolling.
This preserves clipping without focus-driven viewport scrolling, as specified in
[CSS Overflow 3 §3.1](https://www.w3.org/TR/2025/WD-css-overflow-3-20251007/#valdef-overflow-clip)
(Working Draft, 7 October 2025, accessed 2026-12-03). The spring, clamped transform, keyboard inset,
focus management and swipe primitive remain unchanged.

The motion oracle requires physical poses inside 5%..95% of the journey in at least three different
5% travel bins, plus zero viewport scrolling within the existing 0.5px measurement tolerance. This
rejects endpoint jitter; merely counting distinct floating-point coordinates or checking a running
CSS animation cannot demonstrate visible interpolation. Shared spatial assertions still enforce all
native bounds and recording completeness/cadence. Screenshots are evidence, never approved baselines.

The file uses default ordering to build its Vite fixture once per worker without making failures
skip later scenarios. The main browser configuration follows Playwright's
[single-worker CI recommendation](https://playwright.dev/docs/ci#workers): the existing eight
bundler/shard jobs remain parallel, while each runner measures motion without competing browser tests.
Local runs retain two workers; use `CI=1` or `--workers=1` to reproduce the CI scheduling policy.
Native PNG captures, spatial bounds, interior-travel checks and the strict 50ms cadence limit remain.
