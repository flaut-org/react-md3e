# Tooltip investigation and documentation — 2026-12-12

## Scope and finding

This independent branch contains documentation and the **Custom timing** Storybook example only.
No Tooltip runtime, CSS, public API, theme or dependencies change; no package Changeset is needed.

No confirmed foreground-color or default-hover-delay defect was reproduced, and the GitHub search
found no directly matching open issue. Existing issues [#104](https://github.com/flaut-org/react-md3e/issues/104),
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
dark document text. No requirement for white text is inferred.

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
