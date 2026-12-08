# Accordion verification — 2026-12-08

Later user feedback corrected the adjacent-surface/hover oracle and added deeper animation
integration coverage. See [the follow-up verification](accordion-feedback-verification.md);
the original results below are retained as historical scope, not reused for those new criteria.

Scope: Accordion, AccordionSummary, AccordionDetails and AccordionActions. Original request:
add a styled expansion-panel family beyond Collapsible, using the supplied M3E example and a
Material UI-compatible composition/API. See [design/API](../components/accordion.md),
[initial implementation inventory and amendments](accordion-invariants.md) and the independent
QA inventory/report under `test-results/ui-review/accordion-independent/`.

## Executed checks

Commands use the pinned Node.js 26.13.1 runtime through `/opt/homebrew/bin/asdf exec`.

| Check                   | Result | Evidence                                                                                                                                        |
| ----------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Package build           | PASS   | `npm run build`; extracted layered CSS, declarations, native/bundler graphs                                                                     |
| Production Next fixture | PASS   | `npm run build:fixture`; request-time streaming route `/accordions`                                                                             |
| Built Storybook         | PASS   | `npm run build:storybook`; five Accordion stories                                                                                               |
| Type consumers          | PASS   | `npm run typecheck`; library, fixture, tooling, NodeNext and Bundler, skipLibCheck false                                                        |
| Lint                    | PASS   | `npm run lint`, exit 0 without warnings                                                                                                         |
| Formatting              | PASS   | `npm run format:check`; all files passed, final notes also formatted                                                                            |
| Full unit suite         | PASS   | `npm run test:unit`: 738 passed, zero failures/skips                                                                                            |
| HTTP/RSC integration    | PASS   | `npm run test:http`: 16 passed                                                                                                                  |
| Scoped Chromium suite   | PASS   | `npx playwright test --config packages/react-md3e/src/components/accordion/tests/playwright.accordion.config.ts`: 11 passed, zero retries/skips |
| Package validation      | PASS   | `npm run check:package`; 3075 packed files, tests excluded, native ESM imports/client boundaries preserved                                      |
| Native slot contracts   | PASS   | 90 slot contracts, including explicit MUI native-root metadata for all four new parts                                                           |
| Customization drift     | PASS   | `npm run check:customization`; 90 components                                                                                                    |
| UI contract policy      | PASS   | `npm run check:ui-contract`; registry links, no hidden failures or focused/skipped checks                                                       |

The browser suite covers controlled accept/reject and single-open consumer coordination, true
event-first synthetic callbacks/counts, Enter/Space/focus, disabled/prevented clicks, retained input
state, unmount and lazy mounting, custom IDs/headings/refs/classes/tokens, actual server streaming
and automatic family CSS, normal/reduced motion, RTL/large text, Dialog/Popover integration and axe.
No screenshot baselines were added or approved.

## Anomalies and corrections

- Narrow action controls originally shrank below their nowrap labels. Actual image review exposed
  this despite a passing page-overflow check. ACC-013 failed before correction; both implementer
  and independent QA retained native geometry/images. Actions now preserve intrinsic controls,
  wrap between them and locally scroll oversized controls with safe alignment. Independent
  keyboard, pointer and LTR/RTL scroll verification checks reachability, not only endpoint widths.
- Fixture h1/h3 skipped-heading order was fixed by adding a real h2; axe remains fully enabled.
- The fixture's layered padding reset lost to shared unlayered application CSS. An explicit
  unlayered fixture reset and wrapping h1 fix the 320px/200% overflow without removing the separate
  160px action-row regression.
- Two test-oracle errors were corrected with original failures retained: hidden content needs a
  native labeled locator for focus assertions; automatic CSS needs consumed-token/native-style
  checks, not an assumption that every semantic root class must itself appear as a CSS selector.
- The initial global native-slot run lacked the new family's explicit `nativeProps: "mui"`
  inventory metadata. Correcting that metadata preserves the generic catalog's stricter contract;
  all 90 native-slot checks and the full 738-test suite subsequently passed.

Initial failures, native images, motion recordings, traces and independent re-verification stay in
`test-results/ui-review/accordion-implementation/` and `test-results/ui-review/accordion-independent/`.
They are diagnostics, not approved image baselines. The dated initial inventories are preserved.

## Independent QA and limits

Independent verification used Chromium 156.0.8078.4 / Playwright 1.64.1 on macOS arm64.
All nine primary and five supplemental diagnostic groups passed after fixes. The independent
reviewer stopped the QA services and reported no unresolved component findings.

The independently derived QA inventory covers all six discovery bases and all seven invariant
categories before implementation observations. Its report supplies per-invariant and full UI
checklist results, including viewed normal/intermediate/reduced/forced-color images, real-clock
paired spatial recordings, 320px/200% typography, emulated touch and constrained/nested integration.
Normal opening/closing and true pointer interruption were sampled without changing animation CSS;
positive spring overshoot is allowed while attachment, containment and sibling non-overlap hold.

| UI checklist category  | Result | Executed scope and limits                                                               |
| ---------------------- | ------ | --------------------------------------------------------------------------------------- |
| Functional correctness | PASS   | Controlled/default state, events, lifecycle, native slots/refs                          |
| Behavioral correctness | PASS   | Cancellation, disabled input, retention, true interruption, overlay restoration         |
| Visual correctness     | PASS   | Actually viewed source, normal/intermediate/final images; no exact Figma claim          |
| Motion correctness     | PASS   | Entry/exit/reversal/icon and reduced paired geometry; maximum normal gap 19.2ms         |
| Layout stability       | PASS   | Inline attachment, permitted overshoot, sibling non-overlap, local action scrolling     |
| Accessibility          | PASS   | Native heading/button/region, names, zero axe violations, focus; real AT UNVERIFIED     |
| Keyboard interaction   | PASS   | Tab, Enter/Space, hidden skip, local-scroll action focus/activation, Escape restoration |
| Touch interaction      | PASS   | Emulated touch; physical devices UNVERIFIED                                             |
| Responsive behavior    | PASS   | Desktop, 320px/200% text, 160px action row, resize while open                           |
| Integration            | PASS   | Next/Storybook, constrained scrolling parent, nested Accordion/Dialog/Popover           |
| Theme compatibility    | PASS   | Light/dark/forced colors and default brand; other brand/motion combinations UNVERIFIED  |
| RTL                    | PASS   | Arabic fixture and 160px enlarged action scrolling, keyboard and pointer activation     |
| SSR and hydration      | PASS   | No-JS retained/streamed IDs and console-clean hydrated interactions                     |
| RSC compatibility      | PASS   | Deferred JSX, passive native Node imports, emitted client boundaries                    |
| Browser compatibility  | PASS   | Only Chromium 156.0.8078.4 / macOS arm64; other engines/platforms UNVERIFIED            |

The following checks remain **UNVERIFIED** and are not inferred from Chromium or compilation:

- Firefox/WebKit/Safari and real iOS/Android devices; physical touch/keyboard hardware and screen readers.
- Alternate brand and motion-scheme combinations beyond the executed default-brand/light/dark matrix.
- Official Figma parity, a dedicated official Google MD3 Accordion specification and AndroidX visual parity.
- Exact pixel parity with the third-party M3E example; it supplies provenance/geometry, not an approved baseline.
- The full unfiltered cross-component browser suite, Vite/Webpack bundler matrix, release workflow,
  and complete `npm run check` wrapper/remote CI. Scoped changes do not establish those unexecuted checks.
- Consumer-authored runtime styled factories, arbitrary MUI/RTG transition components and velocity-preserving
  spring retargeting; these are not implemented compatibility promises.

MUI-compatible composition and core props are intentional, not a claim of full drop-in MUI runtime
compatibility: no `sx`/Emotion/theme dependency, no legacy RTG adapters, and elevation uses MD3 levels 0..5.
