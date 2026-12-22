# LoadingIndicator slots

## Slot targets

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
native slot. Unlike MUI, LoadingIndicator does not forward native props from the top level.

`slotProps.root` is required and must provide `aria-label`, `aria-labelledby`, or `aria-hidden: true`.
A root callback must return the same naming attributes. The component sets the progressbar role and range.
Indeterminate progress omits `aria-valuenow`. The rotor stays hidden from assistive technology.
The component does not introduce a live region or a focus target.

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
```

For a decorative indicator next to a visible label, hide the indicator from assistive technology:

```tsx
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

## Motion

At the default size, a 48px frame contains a 38px carrier. The animated shape uses `scale(0.842)`. The inner and outer cycles last 4666ms.
The seven shape intervals have unequal durations, and the inner rotation moves in one direction.
Determinate progress pauses the timeline. Reduced motion freezes the animation.
See [LoadingIndicator](../components/loading-indicator.md) for the reference motion.

## References and adaptations

Material UI v9.6.0 has no direct equivalent to LoadingIndicator. The 2026-12-03 review compared it with CircularProgress:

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
  video-calibrated m3e choreography. No MUI implementation code was copied.

Google's [MD3 overview](https://m3.material.io/components/loading-indicator/overview) required
JavaScript in the web tool, and the linked Android guidance was unavailable. The existing pinned
source/adaptation record in the component design document remains authoritative for this web
implementation. No new Figma inspection or visual-conformance claim is made.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import the plain
readonly `loadingIndicatorClasses` / `LoadingIndicatorClassKey` and `loadingIndicatorTokens` /
`LoadingIndicatorTokenKey` from the component's public entry or the package root.

| Key                                                               | Stable class                                                                                                                                              | Actual target / condition                             |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `root`                                                            | `md3e-LoadingIndicator-root`                                                                                                                              | Native frame/progressbar, including root replacements |
| `rotor`                                                           | `md3e-LoadingIndicator-rotor`                                                                                                                             | Native centered, aria-hidden rotating carrier         |
| `shape`                                                           | `md3e-LoadingIndicator-shape`                                                                                                                             | Native CSS-clipped contour inside the carrier         |
| `uncontained`, `contained`                                        | `md3e-LoadingIndicator-uncontained`, `md3e-LoadingIndicator-contained`                                                                                    | Root; exactly one resolved `variant`                  |
| `colorPrimary`, `colorSecondary`, `colorTertiary`, `colorInherit` | `md3e-LoadingIndicator-colorPrimary`, `md3e-LoadingIndicator-colorSecondary`, `md3e-LoadingIndicator-colorTertiary`, `md3e-LoadingIndicator-colorInherit` | Root; exactly one resolved `color`                    |
| `indeterminate`, `determinate`                                    | `md3e-LoadingIndicator-indeterminate`, `md3e-LoadingIndicator-determinate`                                                                                | Root; absent/null versus validated numeric `value`    |

Classes describe configuration, never the instantaneous animation playhead. Consumer classes merge
with the semantic and private extracted classes on each native slot. Compatibility data markers
and protected native/ARIA values remain present; library structural CSS uses these class constants.
Browser media states remain CSS-driven. No wrappers, hooks or client boundary are added.

| Token key        | CSS custom property                           | Consumption and exact default fallback                                                                                                                                                                                                                                                                              |
| ---------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`           | `--md-comp-loading-indicator-size`            | Square frame width, then legacy `--md-loading-indicator-size`, then `48px`. Percentages resolve against the parent width. The centered carrier spans 38/48 of the frame. Explicit `size` or root slot dimensions take precedence.                                                                                   |
| `color`          | `--md-comp-loading-indicator-color`           | Root ink in **every** color/variant; contour uses `currentColor`. Primary uncontained → legacy `--md-loading-indicator-color` → system primary; contained primary → that legacy control → system onPrimaryContainer; secondary/tertiary → matching system role or contained on-container role; inherit → `inherit`. |
| `containerColor` | `--md-comp-loading-indicator-container-color` | Contained root background in **every** color; primary/inherit → legacy `--md-loading-indicator-container-color` → system primaryContainer; secondary/tertiary → matching system container. No surface is introduced in the uncontained variant.                                                                     |
| `borderRadius`   | `--md-comp-loading-indicator-border-radius`   | Root corners → `--md-sys-shape-corner-full` → `9999px`; controls the optional contained surface, not the morph contour.                                                                                                                                                                                             |

Declare tokens on the root or any physical ancestor. The library only reads public names through
`var()` fallbacks; it never writes them inline or shadows inherited overrides on a descendant.
Legacy controls retain their existing fallback positions; the new general controls work across all
relevant finite states, including `color="inherit"`. Local slot-only CSS can intentionally alter
one native part, but root tokens are recommended for coupled sizing/ink changes. Forced colors
intentionally retains system Canvas/CanvasText and the contained border instead of palette overrides.

```tsx
<LoadingIndicator
  variant="contained"
  color="secondary"
  slotProps={{
    root: {
      'aria-label': 'Preparing results',
      'className': 'results-loading',
      'style': { [loadingIndicatorTokens.size]: '3rem', [loadingIndicatorTokens.color]: 'rebeccapurple' },
    },
  }}
/>
```

The fixed 4666ms carrier/morph timing, monotonic angles, unequal phases, 0.842 inset, build-only
geometry, paused determinate timeline and reduced-motion freeze are not public design tokens.
The component does not expose tokens for individual phases, samples, or spring overshoot.
<!-- customization-contract:end -->
