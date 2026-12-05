# LoadingIndicator slots

Accessed 2026-12-03. The nearest Material UI counterpart is CircularProgress, rather than a direct
counterpart to MD3 Expressive LoadingIndicator. The current official documentation identifies
Material UI **v9.6.0**.

## References and adaptation

- [MUI component structure](https://mui.com/material-ui/customization/overriding-component-structure/):
  semantic root/interior replacements, native slot props and `ownerState` callbacks. This component
  follows those conventions and retains the shared class/style/event/ref composition rules.
- [MUI CircularProgress API](https://mui.com/material-ui/api/circular-progress/) and its linked
  [v9.6.0 source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/CircularProgress/CircularProgress.js):
  the root owns progressbar semantics, naming and the progress range. Its SVG/circle/optional track
  anatomy is different from the existing CSS-contour LoadingIndicator. Those names are not invented
  as inert slots here. The referenced CircularProgress version does not itself expose a `slots` or
  `slotProps` prop in its API/source; the general MUI structure contract supplies that convention.
- [MUI Progress guidance](https://mui.com/material-ui/react-progress/): CSS loading presentation
  should operate before JavaScript loads. Our passive component remains hookless/server-compatible.
- [LoadingIndicator design](../components/loading-indicator.md) and [motion contract](../motion.md):
  MD3 contained/uncontained appearance, the existing pinned AndroidX silhouettes and fixed
  video-calibrated m3e choreography. No MUI implementation code is copied for this migration.

Google's [MD3 overview](https://m3.material.io/components/loading-indicator/overview) required
JavaScript in the web tool, and the linked Android guidance was unavailable. The existing pinned
source/adaptation record in the component design document remains authoritative for this web
implementation. No new Figma inspection or visual-conformance claim is made.

## Actual parts

| Slot    | Default | Native props target | Responsibility                                                                           |
| ------- | ------- | ------------------- | ---------------------------------------------------------------------------------------- |
| `root`  | `span`  | `HTMLSpanElement`   | Existing square frame, optional contained surface, accessible name and progressbar range |
| `rotor` | `span`  | `HTMLSpanElement`   | Existing centered 38/48 rotating carrier; remains `aria-hidden`                          |
| `shape` | `span`  | `HTMLSpanElement`   | Existing CSS clipped/morphing silhouette inside the carrier                              |

There is no SVG, circle, separate contained wrapper, track or transition component in this anatomy.
All three parts support forwarding replacements through `slots`. Replacements must forward native
props, classes/styles, children and ref to compatible HTML. Use structurally valid tags: the default
inline root must not contain an invalid block-level child. Registered library components use the
same shared native-slot bridge as other components.

`LoadingIndicatorProps` explicitly contains `variant`, `color`, `size`, `value`, `min`, `max`, `slots`
and `slotProps`. Generic DOM attributes, ARIA, events, classes, styles and refs belong to the selected
native slot. This intentionally differs from MUI's top-level native forwarding, per the user's
own-prop-only contract.

`slotProps.root` is required and must provide `aria-label`, `aria-labelledby`, or `aria-hidden: true`.
This preserves the previous compile-time named-or-decorative requirement while moving native ARIA
to its correct part. A root callback must return the same naming contract. Progressbar role and
min/max/current values remain component-owned; indeterminate mode omits `aria-valuenow`. Structural
data attributes, hidden rotor semantics and component-owned children remain protected at runtime.
No live region, keyboard behavior or new focus target is introduced.

```tsx
<LoadingIndicator
  variant="contained"
  value={45}
  slotProps={{
    root: { 'aria-label': 'Preparing results', 'id': 'results-loading', 'ref': loadingRef },
    rotor: { className: 'results-rotor' },
    shape: (state) => ({ 'data-current-value': state.value }),
  }}
/>

<LoadingIndicator size={20} color="inherit" slotProps={{ root: { 'aria-hidden': true } }} />
```

All callbacks resolve once per rendered part. `LoadingIndicatorOwnerState` supplies resolved
`variant`, `color`, optional `size`, validated `min`/`max`, clamped `value` (undefined when
indeterminate), normalized `fraction` and `indeterminate`. This state describes configuration,
never the instantaneous animation playhead. It adds no hooks, browser observers or runtime rules.

`LoadingIndicatorSlots`, `LoadingIndicatorSlotProps`, `LoadingIndicatorRootSlotProps` and
`LoadingIndicatorOwnerState` describe this contract. Slot props retain their default span typing
when a custom replacement is selected, following the general MUI typing limitation. Consumer
geometry/motion overrides are deliberate customization and do not establish default visual parity.

## Preserved motion and verification

Styles, build-time geometry and choreography are unchanged: nominal 48/38 frame/carrier, 0.842 inset,
4666ms outer/inner cycles, unequal seven-shape intervals, monotonic inner winding, determinate paused
timeline, reduced-motion freezing and forced-colors rules. The slot helpers add no DOM wrapper or
client boundary.

The colocated source-type test verifies own-only props, native span refs, all slots, callback state
and required accessible naming. Six source SSR/runtime tests verify nesting, range/clamping,
class/style composition, protected semantics/content, callbacks, forwarding replacements, native
event/ref cleanup and registered native-slot composition. These use temporary Vite modules with
stubbed style exports and do not validate compiled CSS or real browser lifecycle.

The dated initial invariant inventory and evidence limits are recorded under
`test-results/ui-review/all-slots-2026-12-02/loading-indicator/`. Real browser geometry, viewed
images, native intermediate motion frames in normal/reduced motion, independent QA, full package
build/export checks and Next streaming integration remain **UNVERIFIED** by this component worker
and are handed to parent integration. No visual baselines were generated or approved.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `loadingIndicatorClasses` from the component's public entry or the package root.

| Key     | Stable class                  | Target and purpose |
| ------- | ----------------------------- | ------------------ |
| `root`  | `md3e-LoadingIndicator-root`  | HTMLSpanElement    |
| `rotor` | `md3e-LoadingIndicator-rotor` | HTMLSpanElement    |
| `shape` | `md3e-LoadingIndicator-shape` | HTMLSpanElement    |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
