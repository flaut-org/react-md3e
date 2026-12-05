# ButtonGroup slots

ButtonGroup declares `children`, `variant`, `size`, `buttonVariant`, `disabled`, `allowEmpty`,
`fullWidth`, `orientation`, `selectionMode`, `value`, `defaultValue`, `onChange`, `slots` and
`slotProps`. Native attributes, generic DOM events, id, dir, className, style and ref belong to
`slotProps.root`. A nonempty aria-label or aria-labelledby remains required on that native root.

| Slot | Default | Purpose                                                                           |
| ---- | ------- | --------------------------------------------------------------------------------- |
| root | div     | The named group container; the actual Base UI ToggleGroup root in selection modes |

`ButtonGroupSlots`, `ButtonGroupSlotProps`, `ButtonGroupRootSlotProps` and `ButtonGroupOwnerState`
describe the API. Root props accept a named native-prop object or an owner-state callback resolved
once per ButtonGroup render. Owner state includes supplied children, value, defaultValue, onChange,
and normalized variant/size/buttonVariant/disabled/allowEmpty/fullWidth/orientation/selectionMode.
These are configuration values: Base UI exclusively owns accepted uncontrolled selection and focus.
No duplicate selection state, event callback or effect is added to compute slot styling. Inherited
Base UI toolbar disabled state is retained by the primitive, but is not a live owner-state field.

```tsx
<ButtonGroup
  defaultValue="light"
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ orientation }) => ({
      'aria-label': 'Appearance',
      'className': `appearance-${orientation}`,
      'dir': 'rtl',
    }),
  }}
>
  <ButtonGroupButton value="light">Light</ButtonGroupButton>
  <ButtonGroupButton value="dark">Dark</ButtonGroupButton>
</ButtonGroup>
```

The native root's direction is resolved before the existing DirectionProvider. Base UI remains the
actual state and keyboard primitive in single/multiple modes; none mode retains ordinary actions
and group context. The existing hidden direction anchor remains outside the host, and children
remain direct children without a new wrapper. Required role/group/orientation/fullWidth markers and
actual primitive disabled/multiple markers remain component-owned. Classes and styles compose;
native events and refs reach the actual host through the primitive render API and shared bridge,
including registered own-prop-only library roots. Replacements must forward props, children and ref
to a compatible group container. Default root props remain div-typed rather than automatically
inferring arbitrary replacement-specific required props/ref types. Slot props cannot replace owned
children or inject raw HTML.

The selection API keeps string/null for single selection and string arrays for multiple selection;
allowEmpty=false still rejects single deselection before calling onChange. Returning false or newly
preventing the native Event cancels a change. This component creates no hidden form field. The
existing client boundary remains necessary for interaction and inherited direction; no styling
runtime or new client provider is introduced. Callback, event and ref values require consumer client
code under React serialization rules; intrinsic tag strings are serializable replacements.

## Material UI comparison and sources

Reviewed 2026-12-03 against:

- [MUI ButtonGroup API](https://mui.com/material-ui/api/button-group/), current page v9.6.0, and
  [its versioned implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ButtonGroup/ButtonGroup.js).
- [MUI ToggleButtonGroup API](https://mui.com/material-ui/api/toggle-button-group/), current page
  v9.6.0, and [its versioned implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ToggleButtonGroup/ToggleButtonGroup.js).
- [MUI component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/).
- [Base UI ToggleGroup](https://base-ui.com/react/components/toggle-group), installed 1.9.0 root
  render/state/cancellation/composite APIs.

The MUI APIs expose a root and grouped/first/middle/last child styling rules. Those child rules are
not extra parent host nodes; ButtonGroupButton owns its separate public composition and slots.
This library extends the root customization through shared slots without inventing inert grouped
wrappers. It retains MD3 connected/standard groups, all five Button sizes and tonal/filled/outlined/
elevated button appearances. MUI palettes, contained/text variants, classes/sx, arbitrary object
values, exclusive aliases, theme overrides and top-level native forwarding are not introduced.
MUI's onChange uses a React synthetic event; this library retains its existing native Event and
boolean cancellation contract. No MUI implementation source was copied.

The existing [design document](../components/button-group.md) records dimensions and motion.
[Official MD3 specs](https://m3.material.io/components/button-groups/specs) currently provide only a
JavaScript-required response to the text browser. Figma access, exact visual parity and live MD3
source changes are not established by this migration.

## Verification boundaries

Dated invariants and scoped source results live under
`test-results/ui-review/all-slots-2026-12-02/button-group/`. Parent-only type and SSR/runtime probes
cover own/native separation, named roots, direct child/primitive composition, initial/null/multiple
selection, nested groups, cancellation and direction/native prop transport. The runtime harness uses
existing extracted class strings; it does not establish new CSS extraction. Manual ref invocation
proves transport/cleanup preservation, not browser attachment. Actual DOM keyboard/focus/ref,
geometry, intermediate normal/reduced motion, viewed images, compiled CSS, production declarations,
RSC/hydration and independent QA remain UNVERIFIED pending parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `buttonGroupClasses`, `buttonGroupTokens`,
`ButtonGroupClassKey` and `ButtonGroupTokenKey` from the component's public entry or package root.
All root classes attach to the actual native host, including replacements and each selection mode.

| Key          | Stable class                  | Target and condition                                                 |
| ------------ | ----------------------------- | -------------------------------------------------------------------- |
| `root`       | `md3e-ButtonGroup-root`       | Named container; actual Base UI ToggleGroup root in selection modes. |
| `connected`  | `md3e-ButtonGroup-connected`  | Root when `variant="connected"` (default).                           |
| `standard`   | `md3e-ButtonGroup-standard`   | Root when `variant="standard"`.                                      |
| `horizontal` | `md3e-ButtonGroup-horizontal` | Root when `orientation="horizontal"` (default).                      |
| `vertical`   | `md3e-ButtonGroup-vertical`   | Root when `orientation="vertical"`.                                  |
| `fullWidth`  | `md3e-ButtonGroup-fullWidth`  | Root when `fullWidth` is true.                                       |

The following readonly map controls group-owned layout and direct Button-family children. Names
are reads only: the library never declares public defaults on the root, children or inline styles.
Values set on the root or a physical DOM ancestor inherit into the group. Nested groups can override
them locally. ButtonGroupButton owns its separate native/content class map and Button skin controls;
the parent introduces no grouped/first/middle/last wrapper or duplicate public child slot.

| Token key                     | CSS custom property                                     | Scope and exact fallback                                                                                        |
| ----------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `maxInlineSize`               | `--md-comp-button-group-max-inline-size`                | Root maximum inline size; `100%`.                                                                               |
| `gap`                         | `--md-comp-button-group-gap`                            | General gap; connected `2px`, standard `12px`.                                                                  |
| `connectedGap`                | `--md-comp-button-group-connected-gap`                  | Connected gap; `gap`, then `2px`.                                                                               |
| `standardGap`                 | `--md-comp-button-group-standard-gap`                   | Standard gap; `gap`, then `12px`.                                                                               |
| `buttonMinInlineSize`         | `--md-comp-button-group-button-min-inline-size`         | Direct Button-family child minimum inline size; `48px`.                                                         |
| `buttonFlexGrow`              | `--md-comp-button-group-button-flex-grow`               | General direct-child flex growth; resting `1`, active standard `1.3`, adjacent standard `0.7`. Unitless number. |
| `activeButtonFlexGrow`        | `--md-comp-button-group-active-button-flex-grow`        | Enabled active standard child; `buttonFlexGrow`, then `1.3`. Unitless number.                                   |
| `adjacentButtonFlexGrow`      | `--md-comp-button-group-adjacent-button-flex-grow`      | Standard sibling adjacent to enabled active child; `buttonFlexGrow`, then `0.7`. Unitless number.               |
| `connectedCornerSize`         | `--md-comp-button-group-connected-corner-size`          | General connected corners; inner system small (`--md-sys-shape-corner-small`, `8px`), outer/selected `9999px`.  |
| `connectedOuterCornerSize`    | `--md-comp-button-group-connected-outer-corner-size`    | First/last child's outer logical corners; `connectedCornerSize`, then `9999px`.                                 |
| `connectedSelectedCornerSize` | `--md-comp-button-group-connected-selected-corner-size` | Selected connected child's corners; `connectedCornerSize`, then `9999px`.                                       |

Specific group tokens precede general group tokens, then the exact state fallback. The direct
child minimum-size and connected-corner rules read Button's public `minWidth` or `containerShape`
before the relevant group tokens, all public values before private contexts and the existing fallback.
On an enabled active child, Button's specific `pressedShape` precedes `containerShape` and the
group's connected shape controls without changing the uncustomized group shape.
Thus an inherited explicit Button override remains effective inside a group; when both are supplied,
the Button override wins. Do not set public Button token defaults on descendants.
Gap/flex/corner overrides intentionally change the coupled group geometry. Arbitrary
child-only CSS cannot automatically change its siblings. Native `:active`, `:disabled` and
`aria-pressed` remain live state inputs; no React styling state mirrors them. Connected shape/flex
transitions keep the shared spatial spring and are disabled by reduced motion. This parent adds no
color, typography, focus, ripple or selection implementation.

The CSS rollout invariant inventory is
`test-results/ui-review/css-customization/button-group/invariants-2026-12-05.md`. Fresh extraction,
browser geometry/interaction, intermediate motion, image review and independent QA are centralized
integration gates and are not established by scoped source checks.
<!-- customization-contract:end -->
