# Slot migration verification, 2026-12-03

This record covers the 77 public components in the original [slot migration](../../.changeset/pre/component-slot-contracts.md).
It does not report the status of the [current catalog](README.md#inventory-and-migration-targets).
See [PR #169](../testing/pr-169-ci.md) for the later visual references, motion test isolation, and results.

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

The follow-up checks for lint, types, formatting, contracts, and package contents also passed after the
fractional-cell regression changed. That test checked actual fractional cell widths at 397.5px and 417.25px.
At requested widths of 335px and 320px, it kept the 360px minimum and 48px day targets.
The dash length, dash count, and hover geometry assertions passed in the full Webpack run and a separate Turbopack run.

Package checks covered declarations under NodeNext and Bundler with `skipLibCheck: false`, CSS-free Node imports,
and server rendering and streaming. SplitButton used a private native trigger adapter.
See [server component triggers](README.md#react-server-components) for the consumer equivalent.

## Independent UI review

Independent reviews covered 22 form and action parts, 24 overlay parts, and 31 layout parts.
Reviewers inspected native and forwarding slots, ref cleanup, keyboard interaction, form submission, and cancellation.
They viewed images and native frames for selected light, dark, RTL, and reduced and normal motion cases.
The review did not cover every state of every component.

The reviewers confirmed fixes for the following defects:

- Hidden Surface backdrops, decorative TabList accessibility, narrow Toolbar targets, Slider label clearance,
  and Calendar targets.
- Sheet close controls, anchoring, and autofocus travel.
- Read-only Radio semantics, Autocomplete indicator glyphs, and forced-color text on selected Buttons.
- Picker sizing, fullscreen behavior, and docked range layout. The six docked range cases and 26 related control,
  motion, and Storybook cases passed with the original bounds.

## Evidence locations

The original runs wrote local files under `test-results/`. Git does not track these artifacts.

| Evidence                                                                         | Original location                                                       |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Per-component slot inventories and focused checks                                | `test-results/ui-review/all-slots-2026-12-02/<component>/`              |
| Independent review reports, initial failures, amendments, and viewed-image lists | `test-results/ui-review/all-slots-independent/{forms,overlays,layout}/` |
| Baseline comparisons and proposed images                                         | `test-results/all-slots/ui-baseline-review/review.html`                 |
| Later CSS customization inventories, starting 2026-12-05                         | `test-results/ui-review/css-customization/<component>/`                 |

Source checks that used class stubs or previously extracted CSS could not verify a fresh build.
Server rendering and manual ref calls did not establish browser attachment, input, or cleanup.
The [UI quality workflow](../testing/ui-quality.md) describes the evidence required for new checks.

## Remaining verification limits

The following limits apply to the original run:

- **Visual baselines.** The read-only Linux x64 suite passed 27 of 32 cases.
  Three comparisons failed after Calendar retained complete day targets and the compact RTL picker switched to fullscreen.
  The explicit update command produced four constrained range candidates and one compact RTL candidate.
  All 22 original PNGs were restored byte for byte. Human signoff was UNVERIFIED.
- **Emulated Linux motion.** Two NavigationDrawer recordings failed the 100ms cadence limit.
  An isolated single-worker run had gaps of 224ms and 228ms.
  The normal and reduced motion cases passed on native macOS arm64 Chromium.
  Motion on emulated Linux remained UNVERIFIED. No threshold or retry changed.
- **Other recording limits.** Cold FAB recordings had cadence gaps. Reduced-motion SplitButton samples were insufficient.
  Search PNGs and native video differed, but the review did not confirm a Search behavior defect.
  Full choreography and velocity preservation remained UNVERIFIED.
- **Unexecuted coverage.** Firefox, WebKit, physical devices, assistive technology, Figma parity, exhaustive slot and state
  combinations, full 200% text coverage, and consumer-authored styling factories remained UNVERIFIED.
  The package checks did not substitute for the RSC cases that independent reviewers did not run.

Generating candidates and passing behavior tests do not constitute [baseline approval](../testing/ui-quality.md#baseline-review).
