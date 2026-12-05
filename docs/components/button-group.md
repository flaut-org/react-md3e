# ButtonGroup

Own component props are separate from native attributes. See the
[parent slot contract](../slots/button-group.md) and
[ButtonGroupButton slot contract](../slots/button-group-button.md) for replacements,
owner-state callbacks and native prop routing.

Expressive standard and connected groups on
[Base UI ToggleGroup/Toggle](https://base-ui.com/react/components/toggle-group). Import ButtonGroup
and ButtonGroupButton from the root or `/button-group`.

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

Supply aria-label or aria-labelledby. `selectionMode` is `single` (default, string/null), `multiple`
(string array), or `none` (ordinary actions). Use value/defaultValue for selection and
`onChange(event,value)` to observe it; returning false or newly preventing the event cancels it.
`allowEmpty` defaults false for single selection; multiple selection can always be empty. No hidden
form field is provided; use the application state for submission.

`variant` is `connected` (default, 2px gaps and joined corners) or `standard` (12px gaps and independent
button shapes). `buttonVariant` is tonal (default), filled, outlined or elevated. Text buttons are
excluded because these groups require visible containers. `size` accepts all five Button sizes;
`orientation` is horizontal/vertical. disabled/fullWidth are own props; native div attributes,
events, accessible naming and ref belong in `slotProps.root`. Explicit `slotProps.root.dir="rtl"`
or inherited HTML direction sets keyboard direction.

ButtonGroupButton requires a unique value and declares its own Button appearance/content props.
It has no component/href/variant/size/selected props. Selection remains group-owned; in none mode
each child's `slotProps.root.onClick` handles its action. Its native button form attributes and ref
also belong in `slotProps.root`.
Base UI owns roving focus, arrow navigation, Enter/Space and pressed semantics. The group does not
pretend to be a radio form field. Selected connected buttons become round; standard groups respond
to presses by resizing the active/adjacent buttons. CSS spring motion honors reduced motion.

Reference: [MD3 Expressive Button groups](https://m3.material.io/components/button-groups/specs).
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

| Key                           | CSS custom property                                     | Target, state or fallback                                                                                       |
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
