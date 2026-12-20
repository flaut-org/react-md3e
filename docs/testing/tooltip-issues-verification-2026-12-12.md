# Tooltip colors and hover timing, 2026-12-12

## Scope and finding

The default theme used the expected inverse color roles and hover delays, but its colors differed
from the supplied Google kit. The earlier contrast check alone could not establish visual parity.
The isolated change added documentation and **Custom timing** and **Material baseline** Storybook
examples. It changed no runtime code, CSS, API, theme, or dependencies and required no changeset.

The GitHub search found no directly matching open issue. Existing issues [#104](https://github.com/flaut-org/react-md3e/issues/104),
[#105](https://github.com/flaut-org/react-md3e/issues/105),
[#106](https://github.com/flaut-org/react-md3e/issues/106) and
[#63](https://github.com/flaut-org/react-md3e/issues/63) remain outside this documentation change.

## Sources and explanation

Official Material [specifications](https://m3.material.io/components/tooltips/specs),
[guidelines](https://m3.material.io/components/tooltips/guidelines) and
[accessibility guidance](https://m3.material.io/components/tooltips/accessibility) were read in real
Chromium during the original investigation. The plain inverse color pair and BodySmall typography
agree with pinned AndroidX revision `009564af4f3f92df06e213711cb5327ceabc4e47`:
[PlainTooltipTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/PlainTooltipTokens.kt)
and [BasicTooltip.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/internal/BasicTooltip.kt).

The review compared foreground and background colors in the default dynamic theme with the
Google kit's baseline palette. In Material Color Utilities 0.4.0, `ColorSpecDelegateImpl2025`
generated the inverse roles. The gray text came from those roles, not inherited document text.

| Mode  | Default text | Default background | Measured contrast | Baseline text | Baseline background |
| ----- | ------------ | ------------------ | ----------------- | ------------- | ------------------- |
| Light | `#a09ba1`    | `#0f0d12`          | 7.084:1           | `#f5eff7`     | `#322f35`           |
| Dark  | `#575459`    | `#fdf7fe`          | 7.067:1           | `#322f35`     | `#e6e0e9`           |

## Comparison with Figma variables

A second screenshot showed near-white text and identified the kit's role. Before testing the new
example, the reviewer recorded that both modes must resolve to the baseline pairs above. The story
had to inherit the enclosing mode and retain Tooltip semantics and focus. The default dynamic
example and the existing geometry and motion criteria had to remain unchanged.

On 2026-12-12, the reviewer accessed [Tooltip node 54061:33882](https://www.figma.com/design/ynHnytFp5SVgnzDU69WuoR/Material-3-Design-Kit--Community-?node-id=54061-33882)
on page `55141:14261` and inspected the screenshot. Both design context and variable definitions
returned `M3/sys/light/inverse-on-surface: #f5eff7` and inverse surface `#322f35`.
AndroidX `ColorLightTokens` v0_210 resolved Neutral95 and Neutral20 to the same pair. The dark
palette resolved Neutral20 and Neutral90 to `#322f35` and `#e6e0e9`.

With seed `#6750a4`, TonalSpot, and contrast 0, Material Color Utilities 0.4.0 returned the light
baseline pair for the 2021 specification and the light default pair for 2025.
[ADR 0003](../decisions/0003-theme-and-button.md) selects 2025. `ThemeOptions` does not expose
`specVersion`. The `MaterialBaseline` story overrides two system roles on a nested, inheriting
ThemeProvider. The package default stays unchanged. A global palette change would also affect
Snackbar and other consumers of inverse roles.

The production Storybook build, scoped ESLint and Prettier checks, and tooling typecheck passed.
Chromium and WebKit passed all six cases for `MaterialBaseline` in both modes and `Playground` in
light mode. Checks covered computed colors, Tab entry, trigger focus, and Escape dismissal.
The reviewer inspected both Chromium baseline images, the WebKit light image, and the Figma screenshot.
These checks did not establish motion or full Figma layout parity. The local script,
measurements and images are retained in the original worktree's ignored
`test-results/tooltip-baseline-followup`; Figma/source evidence is in
`test-results/ui-review/2026-12-12-tooltip-color-followup`.

## Hover timing

The library's 500 ms opening and 100 ms closing hover defaults are a web adaptation, not mandatory
Material timings. Material's behavior guidance describes a 1500ms **departure** delay. The pinned
AndroidX mouse handling shows and dismisses immediately; its nonpersistent timeout is separate.
Keyboard focus opens promptly. `enterDelay` and `leaveDelay` control hover per instance.
`enterTouchDelay` and `leaveTouchDelay` control long presses. There is no global Tooltip defaults
provider. The [application wrapper](../components/tooltip.md) shares defaults and allows per-instance
overrides. These props do not control Dialog.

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
