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

See [the accepted CSS contract](../customization.md) for component tokens, the `md3e` layer,
reset ordering and local overrides. The semantic classes below are versioned API; private hashes
and diagnostic data markers are not. Each class targets the corresponding existing native part.

### ButtonGroup

Export: `buttonGroupClasses`. [Complete slot and class contract](../slots/button-group.md).

| Key    | Stable class            | Target and purpose                                                                |
| ------ | ----------------------- | --------------------------------------------------------------------------------- |
| `root` | `md3e-ButtonGroup-root` | The named group container; the actual Base UI ToggleGroup root in selection modes |

### ButtonGroupButton

Export: `buttonGroupButtonClasses`. [Complete slot and class contract](../slots/button-group-button.md).

| Key                | Stable class                              | Target and purpose                                                                  |
| ------------------ | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `root`             | `md3e-ButtonGroupButton-root`             | Actual Button root composed with Base UI Toggle in single/multiple selection modes. |
| `startIcon`        | `md3e-ButtonGroupButton-startIcon`        | Existing decorative start-icon wrapper, present when startIcon is supplied.         |
| `endIcon`          | `md3e-ButtonGroupButton-endIcon`          | Existing decorative end-icon wrapper, present when endIcon is supplied.             |
| `label`            | `md3e-ButtonGroupButton-label`            | Existing MD3 text/content wrapper.                                                  |
| `loadingIndicator` | `md3e-ButtonGroupButton-loadingIndicator` | Existing decorative centered loading wrapper, present while loading.                |

<!-- customization-contract:end -->
