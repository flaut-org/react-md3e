# ProgressIndicator slots

For positive determinate linear values, the active bar is at least one stroke thickness wide. The gap starts after that cap.

ProgressIndicator declares only `type`, `variant`, `value`, `appearance`, `color`, `thickness`,
`size`, `min`, `max`, `slots` and `slotProps`. Native attributes, generic DOM events, id, dir,
className, style, ARIA/data and React 19 ref belong to the relevant slot. `slotProps` is required:
its root must provide aria-label, aria-labelledby or explicit decorative aria-hidden=true.
Explicit determinate mode still requires a numeric value.

| Slot          | Default element | Actual part and applicability                                               |
| ------------- | --------------- | --------------------------------------------------------------------------- |
| root          | span            | Outer progressbar and width/diameter scope, both geometries.                |
| svg           | svg             | Existing decorative drawing surface, both geometries.                       |
| track         | rect / path     | Remaining linear rectangle or circular path.                                |
| bar1          | rect            | Primary active linear pass, linear only.                                    |
| bar2          | rect            | Secondary active linear pass, indeterminate linear only.                    |
| circle        | path            | Active circular contour, circular only.                                     |
| orbit         | g               | Existing coupled circular track/active-path group, circular only.           |
| stopIndicator | span            | Existing linear completion marker; CSS hides it in unknown/complete states. |

`ProgressIndicatorSlots`, `ProgressIndicatorSlotProps`, `ProgressIndicatorRootSlotProps` and
`ProgressIndicatorOwnerState` describe this API. Every mounted slot accepts a static native prop
object or owner-state callback, resolved once per component render. Absent geometry-specific parts
do not invoke callbacks. The linear stop remains mounted even when its CSS state hides it.
Owner state contains normalized type/variant/appearance/color/thickness, supplied size, clamped
value, actual min/max, fraction, indeterminate, wave and trackVisible. Unknown mode has
value=undefined and fraction=0; no CSS animation playhead or estimated progress is invented.
`trackVisible` describes default visibility from the normalized props: false for flat circular
indeterminate progress, true for other indeterminate configurations, and dependent on the remaining
range/gap for determinate progress. The root's `trackHidden` class and `data-track-visible` marker
report that same state. A hidden track stays mounted and its slot callback still runs. Consumer
CSS/native slot overrides may intentionally change presentation; they are not measured at runtime.

```tsx
<ProgressIndicator
  type="circular"
  appearance="wavy"
  value={uploadProgress}
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ value }) => ({
      'aria-label': 'Uploading files',
      'aria-valuetext': `${value}% complete`,
      'id': 'upload-progress',
      'className': 'upload-progress',
    }),
    svg: { className: 'upload-drawing' },
    track: { stroke: 'var(--upload-track)' },
    circle: { stroke: 'var(--upload-active)' },
  }}
/>
```

Default classes and root size styles compose with consumer classes/styles; native handlers and
refs reach the actual selected host. Ref callbacks retain their React 19 cleanup return. There are
no internal refs or handlers requiring a second state store or hook. Registered own-prop-only
library roots use the shared native-slot bridge; ordinary custom components must forward native
props, children and ref. Replacements must preserve compatible HTML/SVG semantics and namespace.
Default native prop/ref types do not infer arbitrary custom component required props. In particular,
circle names the existing MD3 **path**, and replacing it with a native circle would require a
consumer adapter that preserves the contour contract.

Role=progressbar, normalized value/min/max, required state/data markers, owned children, linear
corner radius, circular viewBox/path/pathLength and SVG decoration markers remain component-owned.
Slot props cannot replace owned children or inject raw HTML, including untyped JavaScript inputs.
SVG remains aria-hidden and focusable=false; only the root exposes progress semantics. Other native
attributes and styles are consumer-authored and can intentionally alter presentation. Localized
aria-valuetext belongs on the root. Region-level aria-busy and announcements remain application-owned.

ProgressIndicator supports server rendering with static slot props. Pass native tag names across client
boundaries and define event handlers, callback refs, and interactive callbacks on the client.
See the [motion contract](../components/progress-indicator.md) for finite springs, fixed linear passes,
circular winding and sweep, and reduced motion.

## Material UI comparison and provenance

Inspected official Material UI v9.6.0 sources on 2026-12-03:

- [LinearProgress API](https://mui.com/material-ui/api/linear-progress/) and
  [versioned source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/LinearProgress/LinearProgress.js).
- [CircularProgress API](https://mui.com/material-ui/api/circular-progress/) and
  [versioned source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CircularProgress/CircularProgress.js).
- [Component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/).
- [WAI-ARIA progressbar](https://www.w3.org/TR/wai-aria-1.2/#progressbar), Recommendation 2023-06-06.

Current MUI progress APIs expose native forwarding and CSS part names rather than public
slots/slotProps. This component extends the general MUI structure pattern and reuses root,
bar1/bar2, svg/track/circle names where anatomy corresponds. MUI's linear bars are spans and its
circular contour uses circle elements; our SVG rectangles/paths retain MD3 flat/wavy geometry.
Orbit and stopIndicator expose existing MD3 parts. There is no inert dashed buffer slot, query or
buffer variant, enableTrackSlot switch, disableShrink option, classes/sx/theme runtime or MD2
palette alias. Remaining-track visibility follows the existing MD3 rules. Exact MUI DOM compatibility
and top-level native forwarding are deliberately outside this API. No MUI implementation source
was copied for the slot migration; preexisting motion attribution remains in the package notices.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, inherited component
tokens and stable semantic classes. Import `progressIndicatorClasses` and `progressIndicatorTokens`
from the component's public entry or the package root. All classes merge with slot consumer classes
on the existing native hosts; no wrappers or browser-derived React state are added.

| Key             | Stable class                           | Target and purpose                                                          |
| --------------- | -------------------------------------- | --------------------------------------------------------------------------- |
| `root`          | `md3e-ProgressIndicator-root`          | Outer progressbar and width/diameter scope, both geometries.                |
| `svg`           | `md3e-ProgressIndicator-svg`           | Existing decorative drawing surface, both geometries.                       |
| `track`         | `md3e-ProgressIndicator-track`         | Remaining linear rectangle or circular path.                                |
| `bar1`          | `md3e-ProgressIndicator-bar1`          | Primary active linear rectangle in either variant.                          |
| `bar2`          | `md3e-ProgressIndicator-bar2`          | Secondary active linear rectangle, mounted only when indeterminate.         |
| `circle`        | `md3e-ProgressIndicator-circle`        | Active circular contour, circular only.                                     |
| `orbit`         | `md3e-ProgressIndicator-orbit`         | Existing coupled circular track/active-path group, circular only.           |
| `stopIndicator` | `md3e-ProgressIndicator-stopIndicator` | Existing linear completion marker; CSS hides it in unknown/complete states. |

### Prop-state classes

Each state class uses `md3e-ProgressIndicator-<key>`. The classes describe the current props and value,
not the animation frame.

| Key                                                               | Target and condition                                                                                                     |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `linear`, `circular`                                              | Root for the resolved `type`.                                                                                            |
| `determinate`, `indeterminate`                                    | Root and SVG for the resolved `variant`.                                                                                 |
| `flat`, `wavy`                                                    | Root and SVG for the resolved `appearance`.                                                                              |
| `thickness4`, `thickness8`                                        | Root and SVG for the resolved `thickness`.                                                                               |
| `colorPrimary`, `colorSecondary`, `colorTertiary`, `colorInherit` | Root for the resolved `color`.                                                                                           |
| `empty`                                                           | Root at the minimum determinate value.                                                                                   |
| `complete`                                                        | Root at the maximum determinate value.                                                                                   |
| `trackHidden`                                                     | Root at completion, for flat circular indeterminate progress, or when the remaining circular track cannot fit both gaps. |
| `waveActive`                                                      | Root and SVG for wavy indeterminate progress or a wavy determinate fraction strictly between 0.1 and 0.95.               |

### Component tokens

`progressIndicatorTokens` is readonly; `ProgressIndicatorTokenKey` is its exact key union.
Set these names on the root or a physically shared ancestor; slot classes/styles can separately
override the native properties of their local part.
The library only reads public names and never declares defaults that shadow ancestor overrides.

| Key                 | CSS custom property                                | Existing fallback and scope                                                                                                                                      |
| ------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `activeColor`       | `--md-comp-progress-indicator-active-color`        | Primary: legacy `--md-progress-active-color`, then system primary. Secondary/tertiary: their system role; inherit: inherited color. Applies in every color prop. |
| `trackColor`        | `--md-comp-progress-indicator-track-color`         | Legacy `--md-progress-track-color`, then system secondaryContainer. Both geometries.                                                                             |
| `size`              | `--md-comp-progress-indicator-size`                | Linear width: 100%. Circular diameter: legacy `--md-progress-size`, then 40px flat / 48px wavy.                                                                  |
| `stopIndicatorSize` | `--md-comp-progress-indicator-stop-indicator-size` | 4px in both dimensions of the existing linear stop marker, including thick tracks.                                                                               |

Linear wave masks apply to the outer `svg` slot, not to individual SVG rectangles: WebKit can
compute a CSS image mask on a rectangle without painting it. The `track` slot clips out both
indeterminate passes and their gaps. The `bar1` and `bar2` slots continue to own their fill and
geometry. Switching between known and unknown progress replaces the linear graphic and stop
marker (not the progressbar root), so a moving pass does not interpolate into a measured value.
No public classes, tokens, host element types or slot props change.

The `size` prop overrides the size token. For circular indicators, a percentage sets the diameter
relative to the parent width. Explicit root slot dimensions take precedence.
Flat linear heights remain 4/8px and wavy heights 10/14px. Thickness,
gap/cap geometry, precompiled wave masks and paths, dash normalization, linear pass timing and
circular choreography remain coupled to the existing props/build-time geometry, not generic CSS tokens.
Flat circular unknown progress hides the mounted track slot (including under reduced motion); wavy
unknown progress retains it. The flat SVG carries continuous rotation, its orbit carries staged
winding, and its circle carries the synchronized sweep. Wavy uses only orbit rotation and a separate
slower sweep. Circular unknown motion deliberately ignores theme spring overrides: the selected
reference uses fixed monotonic easing. Native slot overrides still target those same hosts.
Reduced motion keeps a visible static partial unknown indicator and current determinate values.
Forced colors intentionally use Highlight/GrayText instead of the cosmetic color controls.
Ordinary consumer classes in `app` or unlayered CSS override layered library rules; no hash,
diagnostic selector, repeated class or important declaration is necessary.
<!-- customization-contract:end -->
