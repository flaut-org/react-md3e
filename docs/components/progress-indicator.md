# ProgressIndicator

`ProgressIndicator` displays progress on a linear or circular track with a flat or wavy stroke.
It renders SVG and compiled CSS on the server, including in streamed content. React normalizes
the value and sets ARIA attributes. No client animation engine or path sampling is required.

Use [ProgressIndicator slots](../slots/progress-indicator.md) for native attributes and SVG parts.

```tsx
import { ProgressIndicator } from '@flaut-travel/react-md3e';

<ProgressIndicator
  value={40}
  slotProps={{
    root: {
      'aria-label': 'Uploading files',
    },
  }}
/>;
<ProgressIndicator
  type="circular"
  appearance="wavy"
  value={40}
  slotProps={{
    root: {
      'aria-label': 'Uploading files',
    },
  }}
/>;
<ProgressIndicator
  variant="indeterminate"
  appearance="wavy"
  slotProps={{
    root: {
      'aria-label': 'Preparing upload',
    },
  }}
/>;
```

Use LoadingIndicator for short waits where measured progress is unavailable. Use ProgressIndicator
for longer work or when application-provided progress is meaningful. It never estimates progress.

## Wavy linear indeterminate

Combine `type="linear"`, `appearance="wavy"` and `variant="indeterminate"` to show moving waves
instead of flat bars. No value is needed:

```tsx
<ProgressIndicator
  type="linear"
  appearance="wavy"
  variant="indeterminate"
  slotProps={{
    root: {
      'aria-label': 'Searching for flights',
    },
  }}
/>
```

Precompiled styles load automatically from the component import.
Storybook's **Components / ProgressIndicator / Wavy Linear Indeterminate** demonstrates this exact
configuration with its default 4px stroke and 10px container. `thickness={8}` selects the thicker
14px container. The two segments travel forward while their wave phase moves independently;
reduced motion keeps a visible static wave. Colors inherit from ThemeProvider.

## Props

| Prop         | Values/default                                    | Meaning                                                                         |
| ------------ | ------------------------------------------------- | ------------------------------------------------------------------------------- |
| `type`       | linear (default), circular                        | Indicator geometry                                                              |
| `variant`    | determinate, indeterminate; inferred when omitted | Numeric value selects determinate mode, absent/null selects indeterminate       |
| `value`      | number, null/undefined                            | Actual operation progress; explicit indeterminate ignores a stale numeric value |
| `appearance` | flat (default), wavy                              | MD3 active-path appearance                                                      |
| `thickness`  | 4 (default), 8                                    | Thin or thick track at the nominal size                                         |
| `size`       | CSS width                                         | Circular diameter (40px flat / 48px wavy), or linear width (default 100%)       |
| `min`, `max` | 0 / 100                                           | Finite range with max greater than min                                          |
| `color`      | primary (default), secondary, tertiary, inherit   | Active ink color                                                                |

Explicit `determinate` mode requires a number. ProgressIndicator clamps finite values to the range.
It rejects `NaN`, infinities, invalid ranges, and unsupported thicknesses. Pass native props and the
ref for the outer `span` through `slotProps.root`.

At thicknesses of 4px and 8px, a flat linear container is 4px and 8px high, respectively.
A wavy container is 10px or 14px high. Linear progress scales with the available width.
Track gaps stay 4px wide. Waves repeat every 40px for determinate progress and 20px for
indeterminate progress. Circular strokes, wavelengths, and gaps scale with the diameter.

Round caps, separate remaining tracks and gaps follow MD3 anatomy. Linear determinate progress has
a 4px stop marker, hidden at completion and during indeterminate operation. At zero, the active
path is hidden. Small positive values draw a dot as wide as the stroke without changing the reported value.
At completion, the full active path remains and the track is hidden. Tiny remaining
tracks are hidden when a valid gap cannot fit. Linear geometry mirrors in RTL; circular motion
keeps its clockwise orientation. Wave motion is suppressed near the start/end of determinate
progress to retain a stable empty/complete state.

## Accessibility and server boundaries

Provide `aria-label` or `aria-labelledby` in `slotProps.root`. For a decorative indicator, set
`'aria-hidden': true` instead. TypeScript requires one of these choices. Indeterminate mode omits
`aria-valuenow`. Determinate mode reports the clamped value and range. Use `aria-valuetext`
for a localized description.

The indicator does not create a live region or a tab stop by default. Apply `aria-busy` and loading
announcements to the surrounding region rather than announcing every frame.

Base UI Progress was considered: its compound Label/Value context introduces a client boundary.
Direct progressbar semantics are sufficient for this passive RSC component and let streamed
fallbacks render without hydration. There are no keyboard/focus interactions to reproduce.

## Theme and motion

The active stroke defaults to `primary`, and the track uses `secondaryContainer` from the nearest
theme. Use `progressIndicatorTokens.activeColor`, `trackColor`, `size`, and `stopIndicatorSize` to
override the defaults. The older `--md-progress-active-color`, `--md-progress-track-color`, and
`--md-progress-size` properties remain fallbacks. The legacy size property applies only to
circular indicators. The `size` prop and `slotProps.root.style` override CSS sizing.
For a circular indicator, `size="50%"` in a 300px wide parent gives a 150px diameter
even if the parent is shorter than 150px.
Value changes transition linear widths and circular dash ranges through the theme's fast effects curve.

Linear waves use precompiled tiled SVG masks moved by native CSS. Circular waves are sampled
into compatible cubic SVG paths at library build time; CSS interpolates nine phase keyframes per
cycle. No path generation or requestAnimationFrame loop executes in the browser. CSS `d: path()`
support enables circular waves; without it, the ordinary SVG path remains a readable flat fallback.
The clipped linear wave ends approximate native round caps. Determinate geometry remains tied to the supplied value; unknown
linear progress uses two staggered forward passes, matching MUI's 2100ms cycle and 1150ms stagger.
The primary edges animate from -35%/0% to 100%/190% with cubic-bezier(0.65, 0.815, 0.735, 0.395);
secondary edges animate from -200%/0% to 107%/108% with cubic-bezier(0.165, 0.84, 0.44, 1).
Each pass reaches its offscreen endpoint at 60% of its cycle and holds only while invisible.
The 1150ms stagger is expressed as an equivalent -950ms phase offset, starting directly in the
continuous two-pass cycle. Both appearances use the same whole-track coordinates; wave texture
never changes the movement's coordinate system.

The SVG container animates four typed CSS percentage variables declared with static `@property`
rules. Their `<length-percentage>` syntax and zero-length initial value keep registration valid
when Webpack/cssnano reduces `0px` to `0`; all animated edge values still use percentages. A
percentage-only registration with a minified unitless zero is invalid and would animate discretely.
Both active rectangles inherit their edge positions. The remaining track uses a polygon clip
excluding the union of the visible intervals plus 4px at each end, even when passes overlap.
The wave tile and a stationary gradient preserving that track mask the outer SVG together.
This avoids CSS image masks on SVG rectangles, which WebKit can compute but fail to paint.
Determinate wave masks follow the same fast effects curve as their fill. These styles use
native registered CSS properties, not JavaScript registration, a frame loop or rule insertion.
Determinate x/width transitions are disabled for unknown progress, and generic spatial spring
overrides cannot reverse the passes. The declarations belong only to the ProgressIndicator CSS entry.

Circular indeterminate progress follows the supplied m3e reference with two distinct choreographies:

- **Flat:** no remaining track is painted (the track slot stays mounted). A 1568.235ms linear carrier
  turn combines with eight 135-degree winding steps over 5332ms. The arc grows from 10 to 280 degrees
  and contracts over 1333ms. Winding and both endpoints share `cubic-bezier(0.4, 0, 0.2, 1)`.
  During growth the relative tail retreats 135 degrees while winding advances 135 degrees; during
  contraction the opposite endpoint catches up. The carrier keeps both endpoints moving clockwise,
  including every half-cycle and full-cycle boundary. A single normalized dashed SVG path replaces
  the reference's two clipped halves, preserving the public circle/orbit slots and avoiding extra DOM.
- **Wavy:** the orbit turns every 1575ms (90 degrees in its first 10%, then another 270 degrees).
  Sweep holds minimum, grows, holds maximum and shrinks in four equal stages (6300ms total).
  Growth/shrink use smoothstep, represented by `cubic-bezier(1/3, 0, 2/3, 1)`.
  Minimum/maximum sweep are 18 degrees plus / 280 degrees minus twice the stroke's angular size;
  our existing nominal centerline radius converts these to normalized dash coordinates. The remainder
  track follows that same sweep with the existing scaled 4px gaps. The independent 1s wave phase
  remains a continuous texture movement.

These continuous reference choreographies deliberately use fixed monotonic curves in both motion
schemes, not generic overshooting theme springs. Finite determinate value changes still use theme
springs. Geometry, wave interpolation and single-path flat drawing are web adaptations, not an exact
port of native AndroidX drawing/physics or a claim of pixel-perfect Figma equivalence. AndroidX at the
pinned revision instead uses a shared 6000ms sequence; MUI uses a 1400ms carrier/dash sequence. Neither
replaces the explicit m3e recording chosen for this correction.

Reduced motion freezes indeterminate activity in a visible partial state and stops wave phases and
value transitions. It preserves progress semantics and the current determinate value. Forced colors
use Highlight/GrayText. Standard motionScheme is not a substitute for reduced-motion preferences.

## Sources and checks

Circular motion was rechecked on 2026-12-13 against both supplied 120fps screen recordings and
the pinned sources below. The flat recording is track-free; the wavy recording has a separate slow
sweep and remainder track. The original spring-driven shared timeline reversed the flat endpoint
and reset its dash offset; it is not the reference choreography.

- [MUI CircularProgress source, v7.3.6](https://github.com/mui/material-ui/blob/aa8cf28cb4b32fafd7c398f52dd8fde2a632f8e2/packages/mui-material/src/CircularProgress/CircularProgress.js)
  and [circular indeterminate documentation](https://mui.com/material-ui/react-progress/#circular-indeterminate):
  independent CSS rotation and dash motion, 1400ms cycle, no track by default. Used as a comparison,
  not copied into this implementation.
- [MUI LinearProgress source](https://github.com/mui/material-ui/blob/5eb2eeeb399f5b4edfee73a77deabdbe8ebef275/packages/mui-material/src/LinearProgress/LinearProgress.js):
  two staggered segments, cycle timing, easing and edge coordinates. Adapted under MIT;
  attribution and the original license ship in the package. No MUI/Emotion runtime is used.
- [m3e progress indicator reference](https://matraic.github.io/m3e/#/components/progress-indicator.html),
  inspected at [revision 10b8db2](https://github.com/matraic/m3e/blob/10b8db2fcd0686e2b9c6753616194275fa50bdc8/packages/web/src/progress-indicator/CircularProgressIndicatorElement.ts):
  layered outer rotation, staged inner winding and arc choreography. This implementation uses the
  reference's fixed curves and our CSS/SVG geometry, not m3e's runtime drawing loop.
- [Google Progress indicators](https://m3.material.io/components/progress-indicators/overview) and
  [official Android guidance](https://github.com/material-components/material-components-android/blob/master/docs/components/ProgressIndicator.md).
- [AndroidX ProgressIndicator.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ProgressIndicator.kt)
  and [WavyProgressIndicator.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WavyProgressIndicator.kt).
  CircularProgressIndicatorTokens gives 40/48px sizes, 4px thickness/gap and 1.6px wave amplitude;
  LinearProgressIndicatorTokens gives 4px thickness/gap/stop, 10px wavy height and 3px amplitude.
  Thick tracks are the documented 8dp expressive configuration. Numerical design data only; no
  AndroidX rendering implementation is bundled.
- [MDN: CSS SVG d property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/d).

Next `/indicators` and `/streaming` and Storybook Components/ProgressIndicator cover all modes,
controlled state, themes and RTL. Tests cover server HTML with JS disabled, boundaries/custom
ranges, waveform motion, circular endpoint continuity and separate wavy timing, reduced motion, forced colors, accessibility,
declarations and distribution. Linear regression checks compare both segment edges against 43
native browser samples from MUI, trace three cycles for backward movement/visible stops and
resets, and rasterize the actual track masks at multiple widths and overlapping phases.
The documented browser checks cover Chromium.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### ProgressIndicator

Export: `progressIndicatorClasses`. [Authoritative slot and class contract](../slots/progress-indicator.md).

| Key              | Stable class                            | Target, state or fallback                                                                                                |
| ---------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `root`           | `md3e-ProgressIndicator-root`           | Outer progressbar and width/diameter scope, both geometries.                                                             |
| `svg`            | `md3e-ProgressIndicator-svg`            | Existing decorative drawing surface, both geometries.                                                                    |
| `track`          | `md3e-ProgressIndicator-track`          | Remaining linear rectangle or circular path.                                                                             |
| `bar1`           | `md3e-ProgressIndicator-bar1`           | Primary active linear rectangle in either variant.                                                                       |
| `bar2`           | `md3e-ProgressIndicator-bar2`           | Secondary active linear rectangle, mounted only when indeterminate.                                                      |
| `circle`         | `md3e-ProgressIndicator-circle`         | Active circular contour, circular only.                                                                                  |
| `orbit`          | `md3e-ProgressIndicator-orbit`          | Existing coupled circular track/active-path group, circular only.                                                        |
| `stopIndicator`  | `md3e-ProgressIndicator-stopIndicator`  | Existing linear completion marker; CSS hides it in unknown/complete states.                                              |
| `linear`         | `md3e-ProgressIndicator-linear`         | Root for the resolved `type`.                                                                                            |
| `circular`       | `md3e-ProgressIndicator-circular`       | Root for the resolved `type`.                                                                                            |
| `determinate`    | `md3e-ProgressIndicator-determinate`    | Root and SVG for the resolved `variant`.                                                                                 |
| `indeterminate`  | `md3e-ProgressIndicator-indeterminate`  | Root and SVG for the resolved `variant`.                                                                                 |
| `flat`           | `md3e-ProgressIndicator-flat`           | Root and SVG for the resolved `appearance`.                                                                              |
| `wavy`           | `md3e-ProgressIndicator-wavy`           | Root and SVG for the resolved `appearance`.                                                                              |
| `thickness4`     | `md3e-ProgressIndicator-thickness4`     | Root and SVG for the resolved `thickness`.                                                                               |
| `thickness8`     | `md3e-ProgressIndicator-thickness8`     | Root and SVG for the resolved `thickness`.                                                                               |
| `colorPrimary`   | `md3e-ProgressIndicator-colorPrimary`   | Root for the resolved `color`.                                                                                           |
| `colorSecondary` | `md3e-ProgressIndicator-colorSecondary` | Root for the resolved `color`.                                                                                           |
| `colorTertiary`  | `md3e-ProgressIndicator-colorTertiary`  | Root for the resolved `color`.                                                                                           |
| `colorInherit`   | `md3e-ProgressIndicator-colorInherit`   | Root for the resolved `color`.                                                                                           |
| `empty`          | `md3e-ProgressIndicator-empty`          | Root at the minimum determinate value.                                                                                   |
| `complete`       | `md3e-ProgressIndicator-complete`       | Root at the maximum determinate value.                                                                                   |
| `trackHidden`    | `md3e-ProgressIndicator-trackHidden`    | Root at completion, for flat circular indeterminate progress, or when the remaining circular track cannot fit both gaps. |
| `waveActive`     | `md3e-ProgressIndicator-waveActive`     | Root and SVG for wavy indeterminate progress or a wavy determinate fraction strictly between 0.1 and 0.95.               |

Export: `progressIndicatorTokens`.

| Key                 | CSS custom property                                | Target, state or fallback                                                                                                                                        |
| ------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeColor`       | `--md-comp-progress-indicator-active-color`        | Primary: legacy `--md-progress-active-color`, then system primary. Secondary/tertiary: their system role; inherit: inherited color. Applies in every color prop. |
| `trackColor`        | `--md-comp-progress-indicator-track-color`         | Legacy `--md-progress-track-color`, then system secondaryContainer. Both geometries.                                                                             |
| `size`              | `--md-comp-progress-indicator-size`                | Linear width: 100%. Circular diameter: legacy `--md-progress-size`, then 40px flat / 48px wavy.                                                                  |
| `stopIndicatorSize` | `--md-comp-progress-indicator-stop-indicator-size` | 4px in both dimensions of the existing linear stop marker, including thick tracks.                                                                               |

<!-- customization-contract:end -->
