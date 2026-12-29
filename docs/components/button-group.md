# ButtonGroup

Use `ButtonGroup` and `ButtonGroupButton` for a set of choices or independent actions.
Import both from the package root or `/button-group`.

```tsx
<ButtonGroup
  defaultValue="system"
  slotProps={{
    root: {
      'aria-label': 'Appearance',
    },
  }}
>
  <ButtonGroupButton value="light">Light</ButtonGroupButton>
  <ButtonGroupButton value="dark">Dark</ButtonGroupButton>
  <ButtonGroupButton value="system">System</ButtonGroupButton>
</ButtonGroup>
```

## Selection and actions

Give the group an `aria-label` or `aria-labelledby` in `slotProps.root`. Each child requires a unique
`value`. Choose `selectionMode` according to the behavior you need:

| Mode               | Value and behavior                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `single` (default) | A string or `null`. Set `allowEmpty` to let the user clear the selection.                           |
| `multiple`         | An array of strings. The selection can always be empty.                                             |
| `none`             | No group value or change callback. Handle each action through the child's `slotProps.root.onClick`. |

In selection modes, use `value` for controlled state or `defaultValue` for initial state.
In `onChange(event, value)`, return `false` or call `preventDefault()` on an unprevented event to cancel.
[Base UI ToggleGroup](https://base-ui.com/react/components/toggle-group) manages roving focus,
arrow keys, Enter, Space, and pressed state. The group has no hidden field. Submit the selection
from application state. A named submit button sends its own `value` unless you override `slotProps.root.value`.

## Appearance and layout

The default, `variant="connected"`, separates buttons by 2px. Selecting a button rounds its corners
to half its visual height. When selection moves, the previous button returns to its resting shape.
The [fast spatial spring](../motion.md#component-mapping) animates both changes without moving the buttons.

A standard group resizes the pressed button and its immediate neighbors. Both variants respect reduced motion.
The [Material measurements](https://m3.material.io/components/button-groups/specs) use these defaults:

| Size        | Standard gap | Connected inner and square outer corners |
| ----------- | ------------ | ---------------------------------------- |
| Extra small | 18px         | 4px                                      |
| Small       | 12px         | 8px                                      |
| Medium      | 8px          | 8px                                      |
| Large       | 8px          | 16px                                     |
| Extra large | 8px          | 20px                                     |

Round end caps use half the button height. Pressed inner corners use the
[small group's 4px radius](https://github.com/androidx/androidx/blob/160825094a81825468a95b115bfb1b541e549856/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ConnectedButtonGroupSmallTokens.kt)
across sizes on the web. The 12px standard gap applies only to small buttons by default.
Set `buttonGroupTokens.standardGap` to `12px` to keep the previous spacing at other sizes.

Set `buttonVariant` to `tonal` (default), `filled`, `outlined`, or `elevated`. Text buttons lack the
visible containers needed by the group. The group accepts all five [Button sizes](button.md#token-behavior)
and defaults to `small`. Set `orientation` to `horizontal` (default) or `vertical`.
Set `disabled` or `fullWidth` on the group. The root's `dir` or inherited HTML direction determines
horizontal keyboard navigation.

The [ButtonGroup slots](../slots/button-group.md) accept native `div` props and a ref.
Use [ButtonGroupButton slots](../slots/button-group-button.md) for native button form attributes and refs.
The child does not accept `component`, `href`, `variant`, `size`, or `selected`.

See the [MD3 Expressive Button groups](https://m3.material.io/components/button-groups/specs).
The web adapter uses explicit child composition rather than Android's platform-specific APIs.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### ButtonGroup

Export: `buttonGroupClasses`. [Authoritative slot and class contract](../slots/button-group.md).

| Key          | Stable class                  | Target, state or fallback                                            |
| ------------ | ----------------------------- | -------------------------------------------------------------------- |
| `root`       | `md3e-ButtonGroup-root`       | Named container; actual Base UI ToggleGroup root in selection modes. |
| `connected`  | `md3e-ButtonGroup-connected`  | Root when `variant="connected"` (default).                           |
| `standard`   | `md3e-ButtonGroup-standard`   | Root when `variant="standard"`.                                      |
| `horizontal` | `md3e-ButtonGroup-horizontal` | Root when `orientation="horizontal"` (default).                      |
| `vertical`   | `md3e-ButtonGroup-vertical`   | Root when `orientation="vertical"`.                                  |
| `fullWidth`  | `md3e-ButtonGroup-fullWidth`  | Root when `fullWidth` is true.                                       |

Export: `buttonGroupTokens`.

| Key                           | CSS custom property                                     | Target, state or fallback                                                                                                                                                |
| ----------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `maxInlineSize`               | `--md-comp-button-group-max-inline-size`                | Root maximum inline size; `100%`.                                                                                                                                        |
| `gap`                         | `--md-comp-button-group-gap`                            | General gap; connected `2px`, standard `18px`, `12px`, `8px`, `8px`, `8px` by size.                                                                                      |
| `connectedGap`                | `--md-comp-button-group-connected-gap`                  | Connected gap; `gap`, then `2px`.                                                                                                                                        |
| `standardGap`                 | `--md-comp-button-group-standard-gap`                   | Standard gap; `gap`, then 18/12/8/8/8px from extra small to extra large.                                                                                                 |
| `buttonMinInlineSize`         | `--md-comp-button-group-button-min-inline-size`         | Direct Button-family child minimum inline size; `48px`.                                                                                                                  |
| `buttonFlexGrow`              | `--md-comp-button-group-button-flex-grow`               | General direct-child flex growth; resting `1`, active standard `1.3`, adjacent standard `0.7` at an edge or `0.85` for an interior press. Unitless number.               |
| `activeButtonFlexGrow`        | `--md-comp-button-group-active-button-flex-grow`        | Enabled active standard child; `buttonFlexGrow`, then `1.3`. Unitless number.                                                                                            |
| `adjacentButtonFlexGrow`      | `--md-comp-button-group-adjacent-button-flex-grow`      | Standard sibling adjacent to enabled active child; `buttonFlexGrow`, then `0.7` for one neighbor or `0.85` each for two. Unitless number.                                |
| `connectedCornerSize`         | `--md-comp-button-group-connected-corner-size`          | Unselected inner and square outer corners use 4/8/8/16/20px by size. Pressed inner corners use 4px.                                                                      |
| `connectedOuterCornerSize`    | `--md-comp-button-group-connected-outer-corner-size`    | Outer corners of the first and last buttons. Falls back to `connectedCornerSize`, then half the height for round buttons or the size-specific radius for square buttons. |
| `connectedSelectedCornerSize` | `--md-comp-button-group-connected-selected-corner-size` | Selected button corners. Falls back to `connectedCornerSize`, then half the button height.                                                                               |

### ButtonGroupButton

Export: `buttonGroupButtonClasses`. [Authoritative slot and class contract](../slots/button-group-button.md).

| Key                | Stable class                              | Target, state or fallback                                                           |
| ------------------ | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `root`             | `md3e-ButtonGroupButton-root`             | Actual Button root composed with Base UI Toggle in single/multiple selection modes. |
| `startIcon`        | `md3e-ButtonGroupButton-startIcon`        | Existing decorative start-icon wrapper, present when startIcon is supplied.         |
| `endIcon`          | `md3e-ButtonGroupButton-endIcon`          | Existing decorative end-icon wrapper, present when endIcon is supplied.             |
| `label`            | `md3e-ButtonGroupButton-label`            | Existing MD3 text/content wrapper.                                                  |
| `loadingIndicator` | `md3e-ButtonGroupButton-loadingIndicator` | Existing decorative centered loading wrapper, present while loading.                |

<!-- customization-contract:end -->
