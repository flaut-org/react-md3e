# ProgressIndicator slots

ProgressIndicator declares only `type`, `variant`, `value`, `appearance`, `color`, `thickness`,
`size`, `min`, `max`, `slots` and `slotProps`. Native attributes, generic DOM events, id, dir,
className, style, ARIA/data and React19 ref belong to the relevant slot. `slotProps` is required:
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
refs reach the actual selected host. Ref callbacks retain their React19 cleanup return. There are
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

This migration adds no host wrappers, client directive, hooks, provider, browser observer, runtime
path generation, styling engine or rule insertion. Default geometry, CSS extraction imports,
finite spring curves, fixed linear passes, circular carrier/winding/sweep choreography and reduced
motion remain defined by the existing [design contract](../components/progress-indicator.md).
Callbacks, event handlers and refs obey React's serialization boundary; native tag strings/static
serializable props are suitable for server composition, and interactive consumer callbacks require
an appropriate client boundary.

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

## Verification limits

Dated initial invariants, oracle amendment and actual source check results are recorded under
`test-results/ui-review/all-slots-2026-12-02/progress-indicator/`. Strict local-source types and six
SSR/runtime cases cover both geometries/appearances/thicknesses, boundary/custom ranges, exact
default nesting, conditional callback evaluation, native decorations, protected semantics/geometry,
registered roots and manual event/ref cleanup transport. The harness stubs extracted class strings;
it does not establish fresh CSS extraction or real browser attachment. Production declarations,
RSC/streaming integration, browser imagery and responsive/RTL geometry, intermediate normal/reduced
motion with adequate native-frame cadence, accessibility engines and independent QA remain
UNVERIFIED in this component task and are coordinated by the parent. Live MD3/Figma visual parity
and unexecuted browser engines are not claimed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `progressIndicatorClasses` from the component's public entry or the package root.

| Key             | Stable class                           | Target and purpose                                                          |
| --------------- | -------------------------------------- | --------------------------------------------------------------------------- |
| `root`          | `md3e-ProgressIndicator-root`          | Outer progressbar and width/diameter scope, both geometries.                |
| `svg`           | `md3e-ProgressIndicator-svg`           | Existing decorative drawing surface, both geometries.                       |
| `track`         | `md3e-ProgressIndicator-track`         | Remaining linear rectangle or circular path.                                |
| `circle`        | `md3e-ProgressIndicator-circle`        | Active circular contour, circular only.                                     |
| `orbit`         | `md3e-ProgressIndicator-orbit`         | Existing coupled circular track/active-path group, circular only.           |
| `stopIndicator` | `md3e-ProgressIndicator-stopIndicator` | Existing linear completion marker; CSS hides it in unknown/complete states. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
