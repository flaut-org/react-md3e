# UI QA infrastructure verification, 2026-11-27

These results describe the initial tooling, not the current test inventory. At the time, only an
independent collaborator could approve baselines. The [current policy](ui-quality.md#baseline-review)
also accepts explicit maintainer confirmation from the PR author.

## Audit scope

The review covered `AGENTS.md`, architecture, design, tooling, package scripts, Playwright, GitHub
Actions, the Storybook preview, and production Next.js fixtures. The existing suite had 71 browser
spec files and 53 Storybook story files. It also checked HTTP, RSC, streaming, and package behavior.
All five reported date defects already had regressions, including checks on pixel runs for range
dashes. Some checked only settled states or paused animations. The Chromium suite used a list
reporter, failure traces, and diagnostic screenshots rather than reviewed comparisons.

The change added strict Storybook comparisons with 22 Linux x64 baseline candidates. It also added
native motion, focus, resize, and clipping measurements, constrained and nested fixtures, cross-browser
and touch projects, console checks, a requirement registry, reports, and policy tests.
The initial fast suite had 25 checks. The extended suite had 103 across three engines, normal and
reduced motion, and Chromium touch emulation. The initial registry had 21 requirements. The change
added no package runtime dependency, styling runtime, or client boundary.

## Commands and CI

The [workflow guide](ui-quality.md#commands-and-environments) lists the current commands and filters.
Regular comparisons and CI did not generate candidates. The fast UI job reused package and Storybook
builds. The extended matrix ran manually, weekly, or for PRs labeled `ui-extended`. Configured uploads
included reports, traces, videos, screenshots, diffs, motion data, and specification coverage.

The configuration called for both **UI Quality Gate** and the independent baseline approval check in
branch protection. The review changed no repository settings. Existing architecture, package, HTTP,
RSC, bundler, and release checks stayed in place. `npm run check` added contract and policy validation,
not the extended UI matrix. The browser suite moved its output to a separate directory to preserve
UI and independent review artifacts.

## Known-defect regression evidence

| Requirement                | Healthy regression | Injected defect and detection                                                                 |
| -------------------------- | ------------------ | --------------------------------------------------------------------------------------------- |
| DP-001: section entry      | PASS               | PASS: bypassing section input handling fails the next-section assertion                       |
| DP-002: icon focus/label   | PASS               | PASS: brief pointerdown focus is captured and fails the unwanted-input-focus assertion        |
| DP-003: calendar height    | PASS               | PASS: outgoing frame placed in flow produces a 336px excursion and fails the height assertion |
| DP-004: nested clipping    | PASS               | PASS: constrained scrollable picker content fails the per-frame clipping/scrollbar assertion  |
| DP-005: preview dash joins | PASS               | PASS: per-cell dash restart produces an actual/expected/diff mismatch                         |

Each regression ran first without a fault, then with a browser-only DOM, event, or CSS change.
Injection changed no component source, build asset, or baseline. Only the named assertion could
establish detection. The policy tests rejected startup failures and missing baselines. The injections
reproduced the mechanisms, not historical source revisions.

## Independent review and TextField overlap

The independent reviewer used the original task and specification, drove Storybook in a separate
browser, and inspected state and intermediate motion images. The review led to regression tests and
corrections for incomplete project results marked PASS, stale test titles, and unrelated failures
counted as fault detection. It verified synchronization with native entry and distinguished hidden
inert reduced-motion frames from removal after animation.

In a narrow RTL field with 150% typography, a long resting label overlapped the calendar icon even
though the operability test passed. TF-001 failed its geometry assertion against the old build.
TextField now reserves grid space for the trailing adornment. The label spans the leading and input
tracks to preserve floating coordinates and motion. Multiple Autocomplete keeps a wrapping flex layout
through its own adapter. A patch changeset recorded the package fix.

Independent re-verification in host Chromium 159 passed 18 scenario groups with zero browser diagnostics, including the
corrected label, currency adornments in both directions/variants, label blur frames, multiline,
multiple Autocomplete selection/removal, date entry, normal/reduced motion, nested overlays, keyboard,
axe, viewport resize and emulated touch. Root review also opened the corrected label and intermediate
calendar frame, plus representative light/dark, focus, pressed and fractional-width range images.
Image inspection is evidence for those states, not approval of baseline candidates or full Figma parity.

## Verification record and limits

The review used Playwright 1.64.1 and a matching `playwright-core` development dependency for axe.
npm resolved every Playwright entry to that version. The pinned Docker image supplied Chromium
156.0.8078.4, Firefox 157.0, and WebKit 27.2 on Linux. Screenshot comparisons used Linux x64.
The extended matrix ran with native Linux arm64 engines on Apple Silicon.

The regular, non-update fast run passed **25/25** checks against 22 candidate images. The expanded
matrix passed **103/103**, with no skips, expected failures or retries. Three specification/policy
tests passed, as did all five healthy/fault sensitivity pairs on the final toolchain. Five candidates
changed when moving from Playwright 1.65.1 to 1.64.1; each changed image was actually opened for visual
inspection, then an ordinary comparison run passed. Candidate generation remains distinct from
independent human approval. Native Firefox and WebKit calendar frames in both normal and reduced
motion were also opened and inspected. Detailed local evidence is under `test-results`,
with independent traces/videos/images under `test-results/ui-review`.

Build, lint, consumer type checks and package validation passed. The Autocomplete/Chip Vite consumer
CSS is 84,950 bytes, below the unchanged 85,000-byte budget. An initial 85,032-byte result was corrected by
shortening two private CSS variable names, without changing their values or raising the budget.

After the synchronization fixes below, `npm run check` passed. The command covered
formatting, package build, lint, both public type-resolution modes, contract/policy checks, package
validation, Next Turbopack/Webpack, Vite and Storybook production builds, 49 unit tests, 14 HTTP tests
under each Next bundler, 5 release-tooling tests, **474/474 Chromium tests under each bundler**, Webpack
subpath checks and the final restored Turbopack build. There were no test retries or skipped cases.
The verified terminal logs are retained under `test-results/ui-verification/`.

Specification coverage remains scoped to each invocation. For example, the fast report records
Functional Coverage 1/2 and Behavioral Coverage 3/3; the other functional requirement belongs to the
existing production browser suite. Reports do not silently merge separate runs or infer manual/RSC
approval. These fractions describe the registered seed inventory, not implementation completeness.

Diagnostic failures were retained rather than hidden:

- Playwright 1.65.x Firefox crashed during axe with the upstream
  [ARIA reflection defect](https://github.com/microsoft/playwright/issues/44135). It reproduced on
  native arm64 as well as emulated x64. Isolating axe did not reliably avoid it. Pinning the matching
  stable 1.64.1 toolchain resolved it; no accessibility rule or test was disabled.
- The stress decorator initially forced LTR on ordinary stories, caught by the existing Search RTL
  test. It now inherits direction unless the story explicitly requests an override, and only changes
  typography tokens for an explicit font scale. The existing Search RTL test passes.
- A full run exposed an existing Toolbar test race: asserting the already-visible state did not wait
  for the focused scroll event. Moving focus could let native scroll coalescing consume subsequent
  directions. The test now awaits that real event before changing focus and checks
  retained focus. All hide/reveal/inert/layout assertions remain; Toolbar implementation is unchanged.
  The targeted check passes, and its original failing trace is preserved in
  `test-results/browser-before-scroll-event-sync`.
- A subsequent Webpack run exposed an existing Switch geometry race: computed inset/width had rounded
  to their targets while the native spring still placed the handle at 4.015625px instead of 4px.
  The test now waits for finite native animations to finish and reads both rectangles in one browser
  evaluation. Expected offsets and precision are unchanged, and motion remains enabled. The targeted
  check passes; the original failing trace is preserved in `test-results/browser-before-switch-settle-sync`.
- A later range-input run began filling endpoints before the documented mode-switch focus handoff
  on requestAnimationFrame. Its final snapshot showed the end-date text in the start field, while the
  end field retained its previous value. The test now asserts start-field focus after each mode change,
  verifies both entered values and explicitly checks acceptance is enabled. Existing validation,
  cancellation and accepted-range assertions remain. The failing trace is retained in
  `test-results/browser-before-range-focus-sync`.

| Remaining verification                           | Status     | Evidence / limitation                                             |
| ------------------------------------------------ | ---------- | ----------------------------------------------------------------- |
| Native extended browser matrix                   | PASS       | 103/103 checks, three engines, both motion preferences and touch  |
| Full `npm run check`                             | PASS       | Completed successfully; 474/474 Chromium cases under each bundler |
| GitHub-hosted workflow execution                 | UNVERIFIED | Workflows configured locally; no remote run triggered             |
| Human baseline approval                          | UNVERIFIED | Initial candidates require independent human image/diff review    |
| Physical touch devices / keyboards               | UNVERIFIED | Chromium touch emulation is distinct from hardware testing        |
| Figma parity / exhaustive assistive technologies | UNVERIFIED | Out of this task's verified scope                                 |

For current review steps and reporting, use the [UI quality workflow](ui-quality.md) and
[report template](ui-quality-report.template.md).
