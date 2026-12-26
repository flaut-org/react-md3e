# Motion schemes

Set `motionScheme` to `expressive` (default) or `standard` when you create a theme.
Both use Material 3 springs. The color `variant` does not select a motion scheme.
Standard motion still includes animation. Both schemes respect `prefers-reduced-motion: reduce`.

```tsx
import type { ReactNode } from 'react';
import { Button, ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({ sourceColor: '#9a91e0', motionScheme: 'standard' });

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <Button>Continue</Button>
      {children}
    </ThemeProvider>
  );
}
```

Call `createTheme` on the server or at build time. `themeToCss` exports motion with the other theme tokens.
`ThemeProvider` applies the values without running a spring solver. The UI does not import the
[generator](../packages/react-md3e/src/theme/create-motion.ts).

## Six springs per scheme

Each scheme has fast, default, and slow springs for both spatial changes and effects. Spatial springs animate position,
size, scale, corner radii, and shape morphing. Effects springs animate color, opacity, and elevation
without overshoot. Effects parameters are identical in both official schemes.

| Spring          | Expressive damping / stiffness | Standard damping / stiffness | Expressive / standard duration |
| --------------- | ------------------------------ | ---------------------------- | ------------------------------ |
| fast spatial    | 0.6 / 800                      | 0.9 / 1400                   | 350 / 350ms                    |
| default spatial | 0.8 / 380                      | 0.9 / 700                    | 500 / 500ms                    |
| slow spatial    | 0.8 / 200                      | 0.9 / 300                    | 650 / 750ms                    |
| fast effects    | 1 / 3800                       | 1 / 3800                     | 150 / 150ms                    |
| default effects | 1 / 1600                       | 1 / 1600                     | 200 / 200ms                    |
| slow effects    | 1 / 800                        | 1 / 800                      | 300 / 300ms                    |

The damping and stiffness values come from AndroidX.
The web durations and CSS approximation follow the pinned [m3e reference](#sources-and-verification),
not an Android settling timeout. For example, `theme.motion.fast.spatial` contains the damping,
stiffness, duration in milliseconds, and CSS easing string. The motion object is immutable and serializable.
Fast expressive motion has visible overshoot. Standard spatial motion can overshoot slightly.

## CSS tokens and overrides

Every spring exports four CSS variables. For fast spatial:

```css
.component {
  transition:
    transform var(--md-sys-motion-spring-fast-spatial-duration) var(--md-sys-motion-spring-fast-spatial-easing),
    opacity var(--md-sys-motion-spring-fast-effects-duration) var(--md-sys-motion-spring-fast-effects-easing);
}
```

The `-damping` and `-stiffness` variables describe the spring. Editing them alone does not recalculate
a curve. To change a transition, choose another scheme with `createTheme` or override both `-duration`
and `-easing`. CSS `linear()` describes a sampled curve, unlike the constant-speed `linear` keyword.

A nested provider without `theme` resets motion to the expressive defaults.
Portals inherit the values of their physical container. An inline `theme` takes precedence over
ordinary stylesheet declarations. Use [generated theme CSS](theming.md#export-a-custom-theme-as-build-time-css)
to control overrides through the cascade.

## Component mapping

Use the shared `--md-sys-motion-spring-*` variables for finite transitions unless the component specifies a
different timing. Keep state changes, drag input, and continuous cycles distinct.

### Layout and navigation

- [Accordion](components/accordion.md) uses default spatial timing for panel height, summary minimum height,
  gutters, and icon rotation. `--md-comp-accordion-height-transition` overrides the transition timing.
  Reduced motion disables these transitions even with an override. Collapsed hover uses fast effects.
  Expanded headers have no hover tint. Two registered numeric properties fade the shared border and
  shadow on accepted state changes. The outer side shadow stays constant.
- [AppBar](components/app-bar.md) tracks native scroll position with measured height and offset variables.
  Partial positions settle with default spatial timing for height, label insets, and typography.
  Color and elevation use fast effects. New scroll input reads the current position before retargeting.
  Reduced motion disables settling.
- [NavigationRail](components/navigation.md) uses default spatial timing for width, row geometry, and labels.
  Bar and rail selection use fast spatial timing. Focused inline selection uses fast effects.
  Drawer indicators fade without stretching. Modal navigation enters with default spatial timing.
  The baseline drawer exits with fast effects. Scrims use default effects.
  Focus emphasis lasts 500ms. Swipe displacement follows the pointer until release.
  Drawer translation clamps progress between 0 and 1 to keep its edge attached.
  Modal rail width can overshoot while its start edge stays anchored. Intrinsic sizing preserves glyph size.
- [Tabs](components/tabs.md) use fast spatial timing for indicator position and width and fast effects for
  text and state layers. Revealing a tab scrolls only the local row. The keyboard focus frame pulses
  from 3px to 6px and back over 500ms with fixed outer edges. Reduced motion keeps a static 3px frame.

### Controls and overlays

- Button, IconButton, ButtonGroup, list item shapes, Snackbar movement, and small popups use fast spatial timing.
  State layers, colors, elevation, and most fades use fast effects.
- [Switch](components/switch.md) uses fast spatial timing for handle position and size. During a drag,
  the handle follows the pointer. It settles on release. Colors and state layers use fast effects.
- [SplitButton](components/split-button.md) uses inherited fast springs for corners and Menu.
  The chevron always uses standard fast spatial timing. Its inward rotation mirrors in RTL.
- [Menu](components/menu.md) and [Autocomplete](components/autocomplete.md) use fast spatial timing for
  unfolding and fast effects for opacity and color. Menu corners use fast spatial timing.
  The scale stays between 0.001 and 1.05. Inverse transforms keep glyphs and icons at their natural size.
  Groups share the same progress. Base UI retains content during CSS exit animations.
- [Slider](components/slider.md) positions tracks and handles directly during input.
  Handle thickness and value labels use fast spatial timing. Colors use fast effects.
  Labels grow from the handle-facing edge with scale between 0 and 1. They hide after the closing animation.
  Interrupting the animation reverses the same `CSSAnimation` at its current position.
- Dialog transforms, Collapsible height, and sheet movement use default spatial timing.
  Sheet scrims use default effects. [Shape](components/shape.md) uses default spatial timing unless overridden.
  `shapeTokens.morphDuration` and `shapeTokens.morphEasing` take precedence over the compatibility variables
  `--md3e-shape-morph-duration` and `--md3e-shape-morph-easing`.
- [Search](components/search.md) uses fast spatial timing for docked horizontal expansion and results
  scaling and default spatial timing for docked vertical movement and dismissal. Full-screen geometry
  uses the slow spatial duration with the slow effects curve. The curve prevents the panel
  from shrinking past the bar or expanding past the viewport. The header stays opaque
  while results and scrims fade. Input offsets and icon slots share bounded default effects timing (200ms)
  to avoid clipping. Leading icons rotate and crossfade. Trailing adornments fade and scale.
  The source bar returns after exit with text and icons aligned. Keyboard dismissal retains the focus
  frame. Pointer or editing input can reverse an exit.

### Fixed timing and continuous motion

- [Calendar](components/calendar.md) and RangeCalendar slide adjacent opaque grids by one viewport width.
  Weekday headings stay fixed and the outgoing grid is inert.
  The default `375ms cubic-bezier(0.35, 0.8, 0.4, 1)` avoids crossing the page boundary.
  Use `calendarTokens.slideDuration` and `calendarTokens.slideEasing`. They take precedence over
  `--md-calendar-slide-duration` and `--md-calendar-slide-easing`.
- [Ripple](components/button.md#ripple) expands linearly over 450ms. Opacity fades over 350ms with
  `cubic-bezier(0, 0, 0.2, 0.1)`. Touch input waits 150ms to distinguish scrolling from a press.
- [LoadingIndicator](components/loading-indicator.md) uses a fixed sequence calibrated against video.
  Rotation must not reverse. Do not apply an overshooting spring to its continuous motion.
- [ProgressIndicator](components/progress-indicator.md) uses the theme's fast effects spring for
  determinate value changes. Indeterminate circular motion uses the fixed m3e timing for winding
  and sweep, with a slower sweep for wavy indicators. Linear indeterminate progress uses two monotonic
  passes in a 2100ms cycle, staggered by 1150ms. The edges reset offscreen. Registered percentage
  variables align track gaps even while the segments overlap. Neither cycle uses theme springs.
- Continuous rotations and wave textures keep constant speed. Skeleton pulses and waves, Tooltip delays,
  and Snackbar reading time keep their own timing.

Reduced motion disables finite transitions and loading animations in either scheme.

## Bounded motion

Sheets, navigation drawers and Slider value labels stop at their travel limits. For the built-in
springs, the theme generator inserts stops where the sampled curve crosses 1. It retains the part
of the curve below 1, including any return from overshoot. The public easing tokens remain unchanged.

Browsers with CSS `if()` style queries can animate the transform directly. A custom easing or a browser
without this support uses the registered property and clamps the result on each frame. During a
reversed swipe, the panel's translation cancels the inward drag until both transforms settle.

## Web adaptation and limits

Spring timing does not define the permitted geometry. For example, a drawer can travel offscreen
toward its anchor but must not overshoot inward and expose a gap behind it.
Define allowed trajectories, attachment, containment, and relationships with neighboring elements.
Measure actual bounding rectangles during normal, reduced, and interrupted transitions.
Transforms and endpoints alone are insufficient. See [spatial constraints](testing/ui-quality.md#motion-spatial-constraints).

The [CSS sampler](../packages/react-md3e/src/theme/create-spring-easing.ts) adapts matraic/m3e
`SpringEasing.ts` at `7520f333699ceeaaf9eb7704a54fe28e14cf08af` under MIT.
It samples a unit-mass step with zero initial velocity at 1,001 points over each fixed duration.
It keeps extrema and splits the least accurate segments up to 32 stops.
Output uses four decimal places for displacement and two for percentages.
The final displacement is always one, even if the curve has not settled.

The library keeps duration and easing separate. It requires CSS `linear()` rather than importing m3e's
runtime feature detection or cubic Bézier fallback. Unlike a physical simulation, a CSS transition
does not preserve velocity when interrupted. Base UI manages interaction and transition lifecycles.

The ripple disk radius reaches the farthest corner. It scales from 0 to 4 without translating,
uses 20px blur and 0.1 opacity, holds until release, and fades immediately on release.
Hover and focus feedback remain visible. A solid pressed layer appears only when ink is absent.
The React controller normalizes coordinates on scaled elements, filters primary pointers, handles
Enter and assistive activation, delays touch feedback, and cancels presses. It suppresses ink in
reduced motion and forced colors. The reference starts touch feedback immediately, listens for Space,
and shortens motion instead. The private hook exposes no manual radius, centered, or unbounded modes.
See the [notices](../packages/react-md3e/THIRD_PARTY_NOTICES.md) and [license](../packages/react-md3e/licenses/m3e.txt).

## Sources and verification

The 2026-11-24 Figma audit read prototype transitions across all 33 pages of the
[Material 3 Design Kit copy](https://www.figma.com/design/069YnUCbHFX6TEmu4G6aLS/Material-3-Design-Kit--Community-?node-id=55141-14251).
The [inventory](../packages/react-md3e/src/theme/tests/fixtures/figma-motion-inventory.json) records 40,487 inspected nodes
and 5,158 transition records, including repeated instances. Of these, 4,995 use legacy Smart Animate,
200ms and cubic-bezier(0.2, 0, 0, 1). Menu/list variants also use ease-in-out/ease-out at 200/300ms;
LoadingIndicator's step prototype uses 400ms. These prototype transitions contain no independent
standard/expressive spring profiles. `get_motion_context` returned no keyframe nodes for the
inspected Navigation and Button representatives. Prototype easing is not evidence that both MD3
spring schemes should be replaced with the same 200ms curve.

All twelve exported spring curves and durations are checked for exact equality against output
from the unmodified pinned m3e module in the [spring reference](../packages/react-md3e/src/theme/tests/fixtures/m3e-springs.reference.json).
Storybook browser tests sample synchronized animation playheads at ten checkpoints
from 0 to 750ms against an independent Runge-Kutta physical reference. Values at/after the web
cutoff are one; the 0.003 displacement tolerance covers curve reduction. Screenshots and measured
positions are attached to tests. This verifies the shared profiles inherited by components, not
every component's choreography.

For ripple, the unmodified m3e source was bundled with esbuild and Lit 3.3.2 outside this package.
Seventeen reference PNGs and measured styles were captured in Chromium at DPR 1 on a 200×100px
surface: off-center, centered and corner growth; persistent hold; and four fade playheads. They live
in [the ripple fixtures](../packages/react-md3e/src/internal/hooks/tests/fixtures/m3e-ripple/). Storybook tests drive the real Button/useRipple
handlers, isolate its ink layer from the independent shape/state layer, and compare the same
seventeen frames in both schemes. An additional reference frame composes the original StateLayerElement
and RippleElement to check the hover layer beneath the ink, without the duplicate pressed overlay.
Pointer/touch tests cover root and nested state layers plus static reduced-motion/disableRipple feedback.
Ink-only frames allow at most one 8-bit channel value of difference per pixel. The composite scene
permits at most two channel values on up to 0.1% of pixels: local capture has two such pixels out of
20,000 at the lower-left rounded edge (opacity compositing versus color-mix antialiasing). These
scoped comparisons do not claim pixel parity for entire components, colors or all host geometries.

The Figma quota prevented video and frame capture. The m3e comparisons do not establish
Figma playback parity or conformance to Google's specification.

Read on 2026-11-24 at m3e revision `7520f333699ceeaaf9eb7704a54fe28e14cf08af`:

- [SpringEasing.ts](https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/theme/SpringEasing.ts):
  both schemes, fixed durations, sampled curves and reduction algorithm.
- [ThemeElement.ts](https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/theme/ThemeElement.ts):
  actual `linear()` versus fallback selection; the sampled branch is the reference for current Chromium.
- [RippleElement.ts](https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/core/shared/primitives/RippleElement.ts),
  [RippleToken.ts](https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/core/shared/primitives/RippleToken.ts)
  and [PressedController.ts](https://github.com/matraic/m3e/blob/7520f333699ceeaaf9eb7704a54fe28e14cf08af/packages/web/src/core/shared/controllers/PressedController.ts):
  geometry, CSS, durations and input lifecycle; adaptations are listed above.

[Storybook](../.storybook/preview.tsx) loads local Roboto weights 400, 500, 600, and 700.
Its browser check verifies the actual Chromium platform fonts for Latin and Cyrillic text, including
the custom-font flag, rather than accepting the CSS font-family declaration as proof. The custom typography example uses Georgia and Arial.

Read on 2026-11-17:

- [Google: motion physics system](https://m3.material.io/styles/motion/overview/how-it-works) and
  [specifications](https://m3.material.io/styles/motion/overview/specs): two schemes, spatial/effects
  roles, three speeds, and web adaptation guidance.
- [AndroidX ExpressiveMotionTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ExpressiveMotionTokens.kt)
  and [StandardMotionTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/StandardMotionTokens.kt),
  token version v0_14_0. Only numerical parameter data was transcribed; no AndroidX animation implementation is bundled.

The [Next.js fixture](../apps/next-fixture/app/motion/) and Storybook **Foundations/Motion** demonstrate both schemes. The Storybook
motion toolbar also applies to existing component stories independently of brand and color scheme.
Tests cover parameter values, curve endpoints, monotonic effects, numerical reference points,
actual browser overshoot, static CSS before JavaScript, switching, nested scopes, portals, overrides,
reduced motion, and absence of runtime rule generation. These Storybook comparisons target Chromium. See [extended UI checks](testing/ui-quality.md)
for the separate cross-browser scenarios.
