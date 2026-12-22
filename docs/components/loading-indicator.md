# LoadingIndicator

Use `LoadingIndicator` for short operations, typically under five seconds. Without a numeric
`value`, it cycles through seven shapes. With a value, it morphs from a circle into a soft burst.

Give the indicator an accessible name or mark it as decorative through `slotProps.root`.
See [LoadingIndicator slots](../slots/loading-indicator.md) for the root, rotor, and shape.

```tsx
import { LoadingIndicator } from '@flaut-travel/react-md3e';

<LoadingIndicator
  slotProps={{
    root: {
      'aria-label': 'Loading flights',
    },
  }}
/>;
<LoadingIndicator
  variant="contained"
  slotProps={{
    root: {
      'aria-label': 'Updating results',
    },
  }}
/>;
<LoadingIndicator
  value={45}
  slotProps={{
    root: {
      'aria-label': 'Preparing preview',
    },
  }}
/>;
```

ThemeProvider loads its defaults automatically, or component token fallbacks apply without a provider.
The direct JS import is `/loading-indicator`; it never imports the color generator or an animation
engine. All geometry and keyframes are extracted at library build time. This component has no
hooks or client directive and works in RSC and streamed Suspense fallbacks before hydration.

## Props

| Prop         | Values/default                                  | Meaning                                                                                |
| ------------ | ----------------------------------------------- | -------------------------------------------------------------------------------------- |
| `variant`    | uncontained (default), contained                | Optional primaryContainer surface and onPrimaryContainer ink                           |
| `value`      | number, null/undefined (default)                | Numeric values are determinate; absent/null runs the seven-shape loop                  |
| `min`, `max` | 0 / 100                                         | Finite range; max must be greater than min                                             |
| `size`       | CSS width, default 48px                         | Scales the 48px frame and nominal 38px rotor proportionally                            |
| `color`      | primary (default), secondary, tertiary, inherit | Theme role or inherited ink; contained secondary/tertiary use matching container pairs |

A percentage sets the square frame's width relative to its parent. For example, `size="50%"`
in a 200px wide parent produces a 100px square regardless of the parent's height.

Finite values are clamped to the range. NaN, infinities, invalid ranges and overflowing ranges are
rejected. `ref`, `className`, `style`, DOM attributes and events belong in `slotProps.root` and
forward to the root span. A numeric
value changes the actual morph and its accessible value; it does not imply measured time remaining.

Set `aria-label` or `aria-labelledby` in `slotProps.root`. If a surrounding control or region
already announces loading, use `slotProps={{ root: { 'aria-hidden': true } }}` instead.
TypeScript requires one of these choices.

The root has `role="progressbar"`. Indeterminate mode omits `aria-valuenow`. The indicator
does not create a live region, so frequent updates do not trigger duplicate announcements.
Set `aria-busy` on the loading region when appropriate.

These passive indicators use direct native ARIA semantics rather than Base UI Progress's client
context for compound Label/Value parts. There is no input, focus, keyboard or dismissal behavior to
delegate. This preserves the library's RSC/no-hydration contract for passive loading presentation.

## Theme and motion

Color roles and corners inherit from the nearest theme. Use `loadingIndicatorTokens.size`,
`loadingIndicatorTokens.color`, `loadingIndicatorTokens.containerColor`, and
`loadingIndicatorTokens.borderRadius` to customize them. The older `--md-loading-indicator-size`,
`--md-loading-indicator-color`, and `--md-loading-indicator-container-color` properties remain CSS
fallbacks. The `size` prop and inline dimensions on `slotProps.root.style` override CSS sizing.

The indeterminate choreography is calibrated against the supplied screen recording and the m3e
reference. It combines a constant outer turn with a monotonic inner winding and contour morph.
Both timelines last 4666ms. Inner rotation and morph share `cubic-bezier(0.34, 0.88, 0.34, 1)`:
rapid forward acceleration, a quick shape change, and a long deceleration into the next pose.
There is no angular overshoot, reverse turn, or spring rebound. The outer turn keeps the silhouette
moving forward while the inner winding slows down.

| Cycle position | Shape        | Inner angle |
| -------------- | ------------ | ----------- |
| 0%             | softBurst    | 0deg        |
| 14%            | cookie9Sided | 154deg      |
| 29%            | pentagon     | 309deg      |
| 43%            | pill         | 463deg      |
| 57%            | sunny        | 617deg      |
| 71%            | cookie4Sided | 771deg      |
| 83%            | oval         | 926deg      |
| 100%           | softBurst    | 1080deg     |

The intervals are intentionally unequal. At the loop boundary, three complete inner turns plus
one outer turn preserve the visible orientation. Generic theme spring easing does not retime this
fixed loading choreography: both motion schemes retain the same forward trajectory.

The nominal rotor is 38/48 of the frame. Its indeterminate silhouette uses the reference's 0.842
inset scale. Build-time sampling normalizes the actual silhouette bounds and matches vertex phases
against cookie4Sided. It preserves shape-specific radial extents as the form changes, rather than
forcing every silhouette into an equal-radius circle. The shared Shape component is unaffected.
The contours come from the existing official catalog; no m3e runtime or animation loop is used.
The determinate path uses a paused CSS timeline to select a circle-to-soft-burst contour and
counterclockwise orientation from the actual value. Changes snap to the selected contour; the
component does not invent an animated value between application updates.

Reduced motion freezes the indeterminate loop and rotation while retaining a visible shape.
Determinate progress remains accurate through its original paused timeline with no running motion. Forced
colors use system colors and a contained boundary. The component is never focusable by default.

To show the indicator in a Button, pass it to `loadingIndicator`:

```tsx
<Button
  loading
  loadingIndicator={
    <LoadingIndicator
      size={20}
      color="inherit"
      slotProps={{
        root: {
          'aria-hidden': true,
        },
      }}
    />
  }
>
  Save journey
</Button>
```

Both CSS families load automatically from their component imports. Button retains its lightweight default
spinner, so ordinary Button pages do not pay for the seven-shape choreography.

## Sources and checks

- [m3e loading indicator reference](https://matraic.github.io/m3e/#/components/loading-indicator.html),
  inspected at [revision 10b8db2](https://github.com/matraic/m3e/blob/10b8db2fcd0686e2b9c6753616194275fa50bdc8/packages/web/src/loading-indicator/LoadingIndicatorElement.ts):
  unequal shape intervals, monotonic easing, inner angles, inset scale and layered winding.
  Only choreography parameters are transcribed; geometry normalization/alignment is independently
  implemented over the existing official contours. No Lit, m3e controller or runtime dependency is used.
- [Google Loading indicator](https://m3.material.io/components/loading-indicator/overview) and
  [official Android guidance](https://github.com/material-components/material-components-android/blob/master/docs/components/LoadingIndicator.md).
- [AndroidX LoadingIndicator.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/LoadingIndicator.kt),
  shapes, determinate configuration and loop timing; LoadingIndicatorTokens v0_7_0 gives 48/38 sizes
  and primary/container role pairs. Numerical/shape data only; no AndroidX animation implementation
  is bundled. Shared contours retain their existing Apache notices and license.

Next `/indicators`, `/streaming`, and Storybook Components/LoadingIndicator demonstrate usage.
Tests cover semantics, clamping, server output with JavaScript disabled, actual shape morphing,
controlled updates, theme inheritance, reduced motion, forced colors and CSS/runtime isolation.
The supplied 604x364 recording (5.508s) was decoded at 60 sample positions per second, retaining
actual frame timestamps. Radial contour harmonics measured rotation on cookie4Sided, oval and pill;
the reference curve fit has approximately 0.05–0.14deg RMS error on these intervals. The colocated
The [loading motion reference](../../packages/react-md3e/src/components/loading-indicator/tests/loading-motion.reference.json)
contains numerical measurements, not the video.
Browser regressions check measured relative angles, dense forward-only winding through two full
loops, resistance to overshooting theme overrides, and rendered contour profiles at sixteen video
phases. Profile values encode half-pixel radii around the recorded center every two degrees;
phase offsets align the arbitrary recording start and are not animation parameters.
Browser coverage is Chromium; Figma parity and velocity-preserving morphing are not claimed.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### LoadingIndicator

Export: `loadingIndicatorClasses`. [Authoritative slot and class contract](../slots/loading-indicator.md).

| Key              | Stable class                           | Target, state or fallback                             |
| ---------------- | -------------------------------------- | ----------------------------------------------------- |
| `root`           | `md3e-LoadingIndicator-root`           | Native frame/progressbar, including root replacements |
| `rotor`          | `md3e-LoadingIndicator-rotor`          | Native centered, aria-hidden rotating carrier         |
| `shape`          | `md3e-LoadingIndicator-shape`          | Native CSS-clipped contour inside the carrier         |
| `uncontained`    | `md3e-LoadingIndicator-uncontained`    | Root; exactly one resolved `variant`                  |
| `contained`      | `md3e-LoadingIndicator-contained`      | Root; exactly one resolved `variant`                  |
| `colorPrimary`   | `md3e-LoadingIndicator-colorPrimary`   | Root; exactly one resolved `color`                    |
| `colorSecondary` | `md3e-LoadingIndicator-colorSecondary` | Root; exactly one resolved `color`                    |
| `colorTertiary`  | `md3e-LoadingIndicator-colorTertiary`  | Root; exactly one resolved `color`                    |
| `colorInherit`   | `md3e-LoadingIndicator-colorInherit`   | Root; exactly one resolved `color`                    |
| `indeterminate`  | `md3e-LoadingIndicator-indeterminate`  | Root; absent/null versus validated numeric `value`    |
| `determinate`    | `md3e-LoadingIndicator-determinate`    | Root; absent/null versus validated numeric `value`    |

Export: `loadingIndicatorTokens`.

| Key              | CSS custom property                           | Target, state or fallback                                                                                                                                                                                                                                                                                           |
| ---------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`           | `--md-comp-loading-indicator-size`            | Square frame width, then legacy `--md-loading-indicator-size`, then `48px`. Percentages resolve against the parent width. The centered carrier spans 38/48 of the frame. Explicit `size` or root slot dimensions take precedence.                                                                                   |
| `color`          | `--md-comp-loading-indicator-color`           | Root ink in **every** color/variant; contour uses `currentColor`. Primary uncontained → legacy `--md-loading-indicator-color` → system primary; contained primary → that legacy control → system onPrimaryContainer; secondary/tertiary → matching system role or contained on-container role; inherit → `inherit`. |
| `containerColor` | `--md-comp-loading-indicator-container-color` | Contained root background in **every** color; primary/inherit → legacy `--md-loading-indicator-container-color` → system primaryContainer; secondary/tertiary → matching system container. No surface is introduced in the uncontained variant.                                                                     |
| `borderRadius`   | `--md-comp-loading-indicator-border-radius`   | Root corners → `--md-sys-shape-corner-full` → `9999px`; controls the optional contained surface, not the morph contour.                                                                                                                                                                                             |

<!-- customization-contract:end -->
