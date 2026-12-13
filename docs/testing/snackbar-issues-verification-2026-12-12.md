# Snackbar supporting-text verification — 2026-12-12

## Scope and finding

Fixes [#127](https://github.com/flaut-org/react-md3e/issues/127): the registered Toast.Title message
uses a native `h2`, whose browser font size, weight and block margins overrode inherited BodyMedium.
The focused correction resets message margins and inherits its active parent font and color.
The public class/token contract, native registration, padding, timer and close behavior are unchanged.
A patch Changeset and the SB-101 regression accompany the fix.

The isolated branch contains only Snackbar source, its documentation/tests/requirement, this report
and its Changeset. It has no dependency on the accompanying Dialog or Tooltip branches.

## Sources and prior UI discovery

The initial dated implementer and independent QA inventories were saved before their respective
browser checks. They remain in the original review worktree's ignored `test-results/ui-review/`
directories; the following results summarize those actual runs, not a new visual review of this branch.

- [Material Snackbar specs](https://m3.material.io/components/snackbar/specs): supporting-text and
  inverse color roles.
- [AndroidX SnackbarTokens.kt](https://github.com/androidx/androidx/blob/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SnackbarTokens.kt),
  revision `160825094a81825468a95b115bfb1b541e549856`, token v0_103: BodyMedium and 48/68dp heights.
- The supplied [Figma prototype](https://www.figma.com/proto/ynHnytFp5SVgnzDU69WuoR/Material-3-Design-Kit--Community-?node-id=53977-34279)
  was actually accessed through design context, a viewed screenshot and prototype interactions.
  Single-line/two-line samples are 344×48 / 344×68, regular BodyMedium 14px/20px.
- The shared library theme keeps its existing 0.2px tracking; this kit uses 0.25px. This change does
  not alter the shared type scale or claim exact full-kit parity.

## Actual UI evidence from the original combined review

Implementer and separate independent QA used the built package in Storybook, Chromium 156 and
WebKit 27.2 on macOS arm64. Images were actually opened and visually inspected.

| Check                         | Result and evidence scope                                                                                                                              |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Default supporting text       | PASS: actual message 14px/20px/400 and zero block margins; one-line height 48px.                                                                       |
| Two-line message              | PASS: actual longer public message produces 68px height in both engines.                                                                               |
| Positive defect control       | Browser-only `font: revert; margin: revert` reproduces 21px/700 and approximately 17.43px margins, giving an 82.84px surface. Source was not reverted. |
| Active typography overrides   | PASS: actual message follows 28px/40px/500/0.5px component tokens and wraps rather than retaining a fixed height.                                      |
| Narrow/dark/RTL and dismissal | PASS for the scoped 320px viewport/enlarged-text scenarios; text and close remain reachable, actual pointer/emulated touch closes.                     |
| Focus                         | PASS: ordinary opening does not steal opener focus.                                                                                                    |

Original Chromium production-consumer regression run: 50 component tests passed, including SB-101.
The original combined worktree also passed 738 unit tests, package/Next/Storybook builds, lint,
format, public type checks, package validation and UI-contract validation. Those totals include
other components and are **not** represented as an isolated-branch rerun.

Independent QA retained and resolved a fixture-precondition failure: punctuation-bearing Storybook
URL arguments left the original short message in place, invalidating a supposed two-line case.
The corrected public message was read back and measured at 68px. No threshold was relaxed.

## Isolated-branch checks

Executed in the independent `fix/snackbar-supporting-text` worktree:

- PASS: `npm ci` and `npm run build` with pinned Node.js 26.13.1.
- PASS: `npm run check:ui-contract` (registry validation and 8 tests).
- PASS: `npm run check:customization`.
- PASS: `npm run check:package` (ESM/CSS/server boundaries and packed-artifact validation).
- PASS: `npm exec -- eslint packages/react-md3e/src/components/snackbar --max-warnings=0`.
- PASS: `npm run typecheck --workspace=@flaut-travel/react-md3e`.
- PASS: scoped Prettier formatting and `git diff --check`.

The SB-101 registry entry links only the Snackbar regression and retains the required inventory
status `UNVERIFIED`; the registry does not store historical test-success claims.

## Limits and excluded issues

- **UNVERIFIED:** the complete `npm run check`, an isolated-branch browser rerun, Firefox, full
  motion exit/interruption, forced colors, physical devices/assistive technologies and full Figma parity.
- Existing [#126](https://github.com/flaut-org/react-md3e/issues/126) long-action reflow,
  [#128](https://github.com/flaut-org/react-md3e/issues/128) duration-change pause loss,
  [#129](https://github.com/flaut-org/react-md3e/issues/129) very short-screen overflow and
  [#130](https://github.com/flaut-org/react-md3e/issues/130) keyboard-shortcut documentation are
  outside this typography fix. They are not claimed fixed or acceptable.
- No visual baselines were generated or approved. No release or publication is part of this change.
