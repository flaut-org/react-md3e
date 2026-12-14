# Tooltip investigation and documentation — 2026-12-12

## Scope and finding

This independent branch contains documentation and the **Custom timing** / **Material baseline** Storybook examples.
No Tooltip runtime, CSS, public API, theme or dependencies change; no package Changeset is needed.

No incorrect role binding or default-hover-delay implementation defect was reproduced. However,
the follow-up below confirms a default-theme color mismatch with the supplied Google kit; an earlier
contrast-only conclusion did not establish visual parity. The GitHub search found no directly matching
open issue. Existing issues [#104](https://github.com/flaut-org/react-md3e/issues/104),
[#105](https://github.com/flaut-org/react-md3e/issues/105),
[#106](https://github.com/flaut-org/react-md3e/issues/106) and
[#63](https://github.com/flaut-org/react-md3e/issues/63) remain outside this documentation change.
This branch does not close or claim to fix them.

## Sources and explanation

Official Material [specifications](https://m3.material.io/components/tooltips/specs),
[guidelines](https://m3.material.io/components/tooltips/guidelines) and
[accessibility guidance](https://m3.material.io/components/tooltips/accessibility) were read in real
Chromium during the original investigation. The plain inverse color pair and BodySmall typography
agree with pinned AndroidX revision `009564af4f3f92df06e213711cb5327ceabc4e47`:
[PlainTooltipTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/PlainTooltipTokens.kt)
and [BasicTooltip.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/internal/BasicTooltip.kt).

Material Color Utilities 0.4.0's installed `ColorSpecDelegateImpl2025` generates the current inverse
roles. The observed default light pair `#a09ba1` / `#0f0d12` has 7.084:1 contrast; the dark pair
`#575459` / `#fdf7fe` has 7.067:1 contrast. Gray text is intentional role generation, not inherited
dark document text. This does not establish correspondence with the Google kit's baseline palette.

## Follow-up: user screenshot and actual Figma variables

The user supplied a second comparison showing near-white Google kit text and named its exact role.
Before checking the new example, the revised invariant was recorded: the baseline example must
resolve the actual system roles to #f5eff7/#322f35 in light and #322f35/#e6e0e9 in dark, retain the
usual tooltip semantics/focus and inherit the enclosing mode. The default dynamic example must
remain unchanged. Geometry/motion requirements remain those in the earlier initial inventory;
this example is a palette demonstration, not a new transition implementation.

Actual Figma access on 2026-12-12: [Tooltip node 54061:33882](https://www.figma.com/design/ynHnytFp5SVgnzDU69WuoR/Material-3-Design-Kit--Community-?node-id=54061-33882),
page 55141:14261. Design context and variable definitions both return
`M3/sys/light/inverse-on-surface: #f5eff7` and inverse surface #322f35. The returned screenshot was
actually viewed. Pinned AndroidX ColorLightTokens v0_210 resolves Neutral95/Neutral20 to the same
pair; dark resolves Neutral20/Neutral90 to #322f35/#e6e0e9.

The installed MCU 0.4.0, using the same #6750a4 seed, TonalSpot and contrast0, returns this baseline
inverse pair for spec2021, but #a09ba1/#0f0d12 for spec2025. ADR 0003 explicitly selects 2025;
ThemeOptions does not expose specVersion. Existing scheme-role overrides can provide baseline
inverse colors without altering the Tooltip implementation or changing all generated color roles.

The earlier conclusion is corrected: role binding and 7:1 contrast are correct for our dynamic
theme, but the default does **not** visually match the supplied Google baseline. The new
MaterialBaseline story uses two system-role CSS overrides on a nested inheriting ThemeProvider.
The package default remains unchanged; selecting a different global palette would affect Snackbar
and other inverse-role consumers and is not silently folded into a Tooltip documentation change.

Follow-up branch verification: production Storybook build, scoped ESLint/Prettier and tooling
typecheck passed. Real Chromium/WebKit checks of MaterialBaseline in light/dark and unchanged
Playground in light passed all six cases: exact computed foreground/background values, real Tab
entry, preserved trigger focus and Escape dismissal. Baseline light/dark Chromium images, baseline
light WebKit image and the actual Figma screenshot were opened and visually inspected. These
endpoint/color checks do not establish new motion or full Figma layout parity. The local script,
measurements and images are retained in the original worktree's ignored
`test-results/tooltip-baseline-followup`; Figma/source evidence is in
`test-results/ui-review/2026-12-12-tooltip-color-followup`.

The library's 500ms opening / 100ms closing hover defaults are a web adaptation, not mandatory
Material timings. Material's behavior guidance describes a 1500ms **departure** delay. The pinned
AndroidX mouse handling shows and dismisses immediately; its nonpersistent timeout is separate.
Keyboard focus opens promptly. `enterDelay` / `leaveDelay` are per-instance hover controls;
`enterTouchDelay` / `leaveTouchDelay` separately configure long-press timing. There is no global
Tooltip-defaults provider/API. The documented application wrapper provides shared defaults while
retaining individual overrides; these props do not control Dialog.

## Earlier investigation and independent UI QA

These results belong to the original combined component-review worktree, before the changes were
split into independent branches. They must not be read as a fresh isolated-branch browser run.

- Original implementer: Chromium 156.0.8078.4 on macOS arm64, built-package Storybook at port 6206.
  Plain/rich light/dark images and narrow dark RTL/reduced-motion images were actually viewed.
  Measured default pointer delays were 510.5ms / 106.3ms; custom 0ms / 300ms produced 4.5ms / 309.7ms.
  Keyboard opening took 3.6ms and preserved trigger focus; Escape dismissed the popup.
- Separate independent QA: Chromium 156 and WebKit 27.2, normal/reduced motion. Default tooltip was
  absent at 300ms hover and subsequently appeared; focus opened promptly, Escape retained trigger
  focus, and the public CustomTiming fixture opened promptly. Dark RTL at 320px remained inside
  the viewport, stayed hoverable across the anchor gap and was visually inspected.
- Earlier combined production Next/Storybook browser suite: **50 PASS**, including existing Tooltip
  content, focus, rich interactions, touch emulation, positioning, accessibility and CSS checks.
  Earlier combined unit suite: **738 PASS**. These totals cover all three reviewed components and
  the package respectively, not Tooltip alone or this isolated branch.
- Original source/measurements, dated initial invariant inventory and images remain in the original
  worktree's ignored evidence directories `test-results/ui-review/2026-12-12-tooltip` and
  `test-results/ui-review/2026-12-12-independent-components`. No baselines were generated or approved.

## Isolated-branch checks

The following checks were executed in this isolated branch on Node 26.13.1 / npm 11.20.0:

| Command                                                           | Result |
| ----------------------------------------------------------------- | ------ |
| `npm ci`                                                          | PASS   |
| `npm run build`                                                   | PASS   |
| `npm run build:storybook`                                         | PASS   |
| Scoped Prettier on the two docs and story                         | PASS   |
| `npm exec -- eslint stories/tooltip.stories.tsx --max-warnings=0` | PASS   |
| `npm exec -- tsc --project tsconfig.tooling.json --noEmit`        | PASS   |
| `git diff --check`                                                | PASS   |

These compilation checks do not replace the earlier UI evidence or establish new visual parity.

## Limits

Full motion exit/interruption correctness, Firefox, physical touch devices, assistive technologies,
independent Figma parity and the complete `npm run check` are **UNVERIFIED**. Existing rich-tooltip
short-viewport, description-reference and WebKit investigations are not resolved by these docs.
