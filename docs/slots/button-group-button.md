# ButtonGroupButton slots

ButtonGroupButton declares `value`, `children`, `shape`, `startIcon`, `endIcon`, `disableRipple`,
`loading`, `loadingIndicator`, `fullWidth`, `disabled`, `slots` and `slotProps`. Its required value
remains a unique string within its group. Size, button variant and selection belong to ButtonGroup;
the child does not accept `size`, `variant`, `selected`, `component` or navigation `href`.
Native attributes, generic DOM events including onClick, form attributes, id, dir, className,
style, ARIA/data and ref belong in the appropriate native slot, normally `slotProps.root`.

| Slot             | Default | Purpose                                                                             |
| ---------------- | ------- | ----------------------------------------------------------------------------------- |
| root             | button  | Actual Button root composed with Base UI Toggle in single/multiple selection modes. |
| startIcon        | span    | Existing decorative start-icon wrapper, present when startIcon is supplied.         |
| endIcon          | span    | Existing decorative end-icon wrapper, present when endIcon is supplied.             |
| label            | span    | Existing MD3 text/content wrapper.                                                  |
| loadingIndicator | span    | Existing decorative centered loading wrapper, present while loading.                |

`ButtonGroupButtonSlots`, `ButtonGroupButtonSlotProps` and `ButtonGroupButtonOwnerState` describe
these parts. Static native props and owner-state callbacks are supported for every slot. Callbacks
resolve once for each child render. Owner state contains value, selectionMode, normalized shape,
loading, fullWidth, disableRipple and the group's size/variant. In selection modes selected and
disabled come from the actual Base UI Toggle render state, including accepted uncontrolled selection
and inherited group-disabled state. Loading is unavailable. None mode has selected=undefined and
disabled reflects child/group/loading configuration; Base UI Button still enforces any inherited
primitive context. No duplicate selection state or state-observing effect is introduced.

```tsx
<ButtonGroup defaultValue="light" slotProps={{ root: { 'aria-label': 'Appearance' } }}>
  <ButtonGroupButton
    value="light"
    startIcon={<LightIcon />}
    slots={{ label: 'strong' }}
    slotProps={{
      root: ({ selected }) => ({ 'id': 'light-action', 'data-active-copy': selected }),
      startIcon: { className: 'appearance-icon' },
      label: { title: 'Light appearance' },
    }}
  >
    Light
  </ButtonGroupButton>
</ButtonGroup>
```

Base UI remains the interaction and roving-focus primitive; its injected native handlers, ref,
pressed/disabled semantics and tabindex are routed through Button's nested root using the shared
native-slot bridge. Native callbacks compose consumer first, refs retain cleanup, and primitive
identities/ARIA/focus state remain protected. The group's existing onChange cancellation contract
and controlled/uncontrolled selection are unchanged. None mode remains an ordinary action with
its onClick in slotProps.root. No hidden form field, extra grouped wrapper or public ripple slot
is created. Child value remains the group identifier; an explicitly supplied slotProps.root.value
is a separate native button attribute.

Existing Button classes compose with consumer classes/styles; Button retains its required MD3
appearance/loading/selection and decorative icon/loading markers. Replacements must forward
native props, children and ref to compatible elements; selectable roots must remain native buttons
because the existing Toggle contract uses native-button keyboard behavior. Props remain typed to
the default button/span elements rather than inferred from arbitrary replacements. Slot props
cannot overwrite owner-rendered content or inject raw HTML. Client, CSS and motion boundaries
remain those of the existing Button/Toggle composition.

## Material UI comparison and sources

Checked 2026-12-03 against these official sources:

- [MUI ButtonGroup API](https://mui.com/material-ui/api/button-group/), page v9.6.0: grouped and
  first/middle/last-button entries style existing children, not extra parent or child wrappers.
- [MUI ToggleButton API](https://mui.com/material-ui/api/toggle-button/), page v9.6.0: required
  selection value, selected/disabled root state and group-owned size provide the closest child
  composition pattern. It currently exposes ButtonBase inheritance rather than these interior slots.
- [MUI component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  semantic replacements, native slot props, owner-state callbacks and default-element typing.
- [MUI Button API](https://mui.com/material-ui/api/button/) and the existing
  [Button slot adaptation](button.md): root, startIcon, endIcon, loadingIndicator names reuse the
  Button anatomy; label is this library's existing MD3 content wrapper.
- [Base UI Toggle](https://base-ui.com/react/components/toggle): installed 1.9.0 render composition,
  actual pressed/disabled state and unique string value contract.

All five slots expose existing anatomy. This is an explicit extension of the general MUI slots
pattern, not a claim that current MUI ToggleButton/ButtonGroup publish this exact child slot map.
There are no inert grouped, loadingWrapper or loadingIconPlaceholder slots. Native top-level
forwarding, MUI arbitrary object values, independent selected/onChange, MD2 variants/palettes,
classes/sx and a MUI styling runtime are not added. No MUI implementation source was copied.
The [ButtonGroup design contract](../components/button-group.md) retains MD3 source provenance;
live MD3/Figma visual conformance was not verified by this API migration.

## Verification boundaries

Initial dated invariants and scoped verification evidence are in
`test-results/ui-review/all-slots-2026-12-02/button-group-button/`. Source types and five source
SSR/runtime probes cover own/native separation, all five parts, default sibling anatomy,
single/null/multiple/nested initial selection, actual render-state callbacks, unavailable loading,
primitive ARIA/tabindex protection, handler order, ref cleanup transport and registered roots.
Five parent ButtonGroup source probes were rerun for cancellation, context, direction and selection
composition. The child source harness uses generated class-name stubs and does not require an
existing built package; it cannot verify CSS extraction or visual output. Manual ref invocation
proves transport/cleanup preservation, not actual browser attachment. Full package declarations,
consumer builds, browser keyboard/focus/ref, responsive/RTL geometry, normal/reduced intermediate
motion, viewed images, RSC/hydration and independent QA remain UNVERIFIED pending parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `buttonGroupButtonClasses`, `buttonGroupButtonTokens`,
`ButtonGroupButtonClassKey` and `ButtonGroupButtonTokenKey` from `/button-group` or the package root.
Each class merges with the consumer's class and the corresponding Button class on the actual
native slot, including replacements and all three selection modes; no wrapper is added.

| Key                | Stable class                              | Target and purpose                                                                  |
| ------------------ | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `root`             | `md3e-ButtonGroupButton-root`             | Actual Button root composed with Base UI Toggle in single/multiple selection modes. |
| `startIcon`        | `md3e-ButtonGroupButton-startIcon`        | Existing decorative start-icon wrapper, present when startIcon is supplied.         |
| `endIcon`          | `md3e-ButtonGroupButton-endIcon`          | Existing decorative end-icon wrapper, present when endIcon is supplied.             |
| `label`            | `md3e-ButtonGroupButton-label`            | Existing MD3 text/content wrapper.                                                  |
| `loadingIndicator` | `md3e-ButtonGroupButton-loadingIndicator` | Existing decorative centered loading wrapper, present while loading.                |

`buttonGroupButtonTokens` is an empty readonly map and `ButtonGroupButtonTokenKey` is `never`.
This component has no independent skin: [Button](button.md) owns colors, typography, size, shape,
focus, loading, ripple and its existing state classes; [ButtonGroup](button-group.md) owns connected
corners, gaps and child growth. Use `buttonTokens` on the native child root or a physical DOM ancestor
for the Button skin and `buttonGroupTokens` on the group or an ancestor for coupled group geometry.
The library introduces no duplicate child-token defaults or JavaScript token bridge. Explicit Button
size/corner tokens retain their documented precedence over group contextual geometry.

Use this component's slot `className` for local part overrides. Button's selected/unselected,
disabled/loading, variant, size and shape classes remain on the same native root; there is no second
state owner. Browser/primitive state attributes remain live internal inputs, not consumer structural
selectors, and uncontrolled selection still comes directly from Base UI's render state.

The CSS rollout inventory is
`test-results/ui-review/css-customization/button-group-button/invariants-2026-12-05.md`.
Fresh package exports, CSS extraction/layers, browser interaction/geometry, image review and
independent QA are centralized integration gates and remain UNVERIFIED by source-only checks.
<!-- customization-contract:end -->
