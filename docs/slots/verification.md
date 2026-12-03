# Catalog slot verification

The results below are the original migration record. The later [PR #169 CI follow-up](../testing/pr-169-ci.md)
records the prepared visual reference changes, motion-test isolation and their separate verification.

Verified on 2026-12-03 in the shared working tree. The migration covers all 77 existing public UI
components, including composition parts. Each component had a separate implementation agent;
three additional independent QA agents covered the 22 forms/action, 24 overlay and 31 layout parts.

The shared implementation lives in `src/internal/slots`. Public props contain explicit component
APIs and `slots`/`slotProps`; native `id`, `dir`, `className`, `style`, generic DOM events and `ref`
belong to the appropriate named slot. Named component APIs such as form/selection callbacks and
`inputRef` remain explicit. The [inventory](components.json) and individual documents record MUI
counterparts, exact source URLs, native targets and compatibility limits. The breaking API has a
[major changeset](../../.changeset/component-slot-contracts.md).

## Package and integration checks

| Check                                                    | Result                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Source API audit and published slot/type contracts       | PASS: 77 components; no inherited native root bag or catch-all top-level index              |
| `npm run check`                                          | PASS                                                                                        |
| Colocated and package unit tests                         | PASS: 481                                                                                   |
| UI contract inventory/validator tests                    | PASS: 58 requirements and 8 validators                                                      |
| HTTP fixtures and release tooling tests                  | PASS: 14 HTTP cases per build and 16 release cases                                          |
| Production browser suite                                 | PASS: 575 cases with Turbopack and 575 with Webpack                                         |
| Package validation                                       | PASS: 1854 packed files, ESM/declarations, CSS extraction/loading, client/server boundaries |
| Production Next, Vite entry/subpath and Storybook builds | PASS                                                                                        |
| Native Chromium NavigationDrawer quality controls        | PASS: 4 normal/reduced-motion cases, including interruption                                 |

Supplemental final lint, types, formatting, contract and package checks passed after the
fractional-cell coverage amendment.

The full check includes formatting, lint, package/tooling/consumer types under NodeNext and Bundler
with `skipLibCheck: false`, build and package validation, server/streaming and browser consumers,
and both Next bundlers. The existing CSS-free Node export graph and passive server components were
retained. A private native trigger adapter preserves SplitButton's internal RSC composition;
[consumer RSC trigger adapters](README.md) document the opaque-client-reference boundary.

The fractional-cell paint regression also verifies actual noninteger cell widths at 397.5/417.25px,
while the requested 335/320px cases retain the 360px minimum and 48px day targets. Its original
pixel dash-length, count and hover-geometry assertions remain intact.
The strengthened case passed in the full Webpack run and a separate final Turbopack invocation.

## Independent UI review

Reviewers retained dated initial invariant inventories, original failed reproductions, source/method
amendments and before/after evidence. Native and forwarding slots, actual refs/cleanup, keyboard,
selection/forms/cancellation, representative light/dark/RTL and normal/reduced motion were exercised.
They actually viewed the recorded images and native frames. These are scoped results, not exhaustive
visual or state coverage of every component.

All confirmed defects found during this migration were fixed and independently re-verified:
Surface hidden backdrops, decorative TabList accessibility, narrow Toolbar targets, Slider label
clearance, Calendar targets, sheet close controls/anchoring/autofocus travel, Radio read-only ARIA,
Autocomplete indicator glyphs, selected Button forced-color text, and picker sizing/fullscreen/docked
range layout. The final six docked range-picker reproductions and 26 additional controls, motion and
Storybook cases passed without relaxing their original bounds.

Local generated review reports, inventories and exact viewed-image lists are under
`test-results/ui-review/all-slots-independent/{forms,overlays,layout}`. Source/type/runtime checks
alone were not treated as evidence of visual quality. No baseline approval was submitted.

## Remaining verification limits

- **Visual baselines: review pending.** The final read-only Linux x64 UI run passed 27/32 cases.
  Three visual cases differ because calendars retain complete targets and the compact RTL picker
  becomes fullscreen when Dialog gutters cannot fit. The explicit update command produced five
  review proposals: four constrained range images and one compact RTL image. All 22 source PNGs
  were restored byte-for-byte. Local before/candidate/diff gallery:
  `test-results/all-slots/ui-baseline-review/review.html`. Human signoff remains **UNVERIFIED**, as
  required by [AGENTS.md](../../AGENTS.md#verification).
- **Emulated Linux motion: UNVERIFIED.** The other two Linux failures are insufficient rAF cadence
  in NavigationDrawer recordings, including 224/228ms gaps against the unchanged 100ms limit in an
  isolated single-worker run. The same normal/reduced cases passed on native macOS arm64 Chromium.
  The emulated failures and native evidence remain separate; no threshold or retry was added.
- **Broader motion/capture claims: UNVERIFIED.** Independent reports retain cold FAB cadence gaps,
  inadequate reduced-motion SplitButton sampling and a Search PNG/native-video capture discrepancy.
  No confirmed Search behavior defect was established. Full choreography and velocity-preserving
  motion are outside these claims.
- **Unexecuted coverage: UNVERIFIED.** Firefox/WebKit, physical devices and assistive technology,
  Figma parity, exhaustive optional-slot/state/variant combinations, full 200% text coverage and
  consumer-authored styling factories were not established by this migration. Independent QA's
  unexecuted RSC branches remain distinct from the package's executed server integration checks.

The original baseline comparisons keep failing until a human reviews and accepts the intentional
image changes. Candidate generation and passing behavior tests do not constitute that approval.
