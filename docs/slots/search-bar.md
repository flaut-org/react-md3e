# SearchBar slots

Accessed 2026-12-03:

- [MUI InputBase API](https://mui.com/material-ui/api/input-base/) and
  [current InputBase source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/InputBase/InputBase.js):
  root/native-input anatomy, adornment composition and ref handling.
- [MUI TextField API](https://mui.com/material-ui/api/text-field/) and
  [current TextField source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/TextField/TextField.js):
  the `input` field component differs from its `htmlInput` part. SearchBar has no intermediate field
  component, so its native input uses InputBase's `input` name.
- [Base UI Input](https://base-ui.com/react/components/input) remains the actual input primitive.
- [Material Search specifications](https://m3.material.io/components/search/specs) returned a JavaScript
  shell in the web reader. Existing MD3/web adaptations are recorded in [Search](../components/search.md).

Material UI has no direct SearchBar counterpart. This is a contained MD3 bar with MUI's slot
replacement/owner-state convention; it does not add MUI variants, a FormControl, select, multiline,
labels, helper text or outlined/filled input wrappers. No MUI source was copied. Figma was not accessed.

| Slot          | Default  | Native target                                                   |
| ------------- | -------- | --------------------------------------------------------------- |
| `root`        | `div`    | Rounded SearchBar surface and pointer-to-input focus delegation |
| `input`       | `input`  | Actual Base UI Input searchbox                                  |
| `leading`     | `span`   | Leading adornment wrapper; absent for `leading={null}`          |
| `trailing`    | `span`   | Trailing adornment wrapper when content is present              |
| `clearButton` | `button` | Actual clear IconButton native root when clearable              |

`slots` replaces these native parts without adding wrappers. Base UI Input and IconButton keep their
behavior; custom parts must forward native props/ref to equivalent native elements. Input replacements
must yield an `HTMLInputElement`. Registered own-prop library components such as Surface and Button
receive native decorations through their own slots. SearchBar itself is registered with native target
`root` for internal primitive render composition.

Styled replacements bring their own CSS. Preserve the root's flex layout when that CSS changes it;
for example, a Surface replacement also needs `slotProps.root.style.display = 'flex'`. Native decoration
forwarding does not remove the selected component's own styles or guarantee stylesheet precedence.

`slotProps` entries accept native props or `(ownerState) => nativeProps`. Each callback resolves once
per render, including parts currently absent. Owner state contains current query as `value`, explicitly
declared own props, and resolved `disabled`, `readOnly`, `fullWidth` and `disableClearable` booleans.
No owner state or slot configuration is emitted to DOM.

Top-level own props are `label`, `placeholder`, `value`, `defaultValue`, `onChange`, `onSearch`, `name`,
`form`, `disabled`, `readOnly`, `fullWidth`, `leading`, `trailing`, `disableClearable`, `clearText`,
`inputRef`, `inputProps`, `slots`, `slotProps`. SearchBar owns its children through these content props;
it does not accept arbitrary children. Native `id`, `dir`, `className`, `style`, `ref`, generic DOM events
and raw ARIA belong to their native slots. The default target for old generic SearchBar native props is
`slotProps.root`, including the old root `ref`. Native input attributes formerly in `inputProps` target
`slotProps.input`; `inputProps` remains a compatibility alias.

```tsx
<SearchBar
  label="Search destinations"
  name="destination"
  slots={{ root: 'section' }}
  slotProps={{
    root: { id: 'destination-bar', className: 'destination-bar' },
    input: { 'autoComplete': 'off', 'aria-describedby': 'destination-help' },
    clearButton: (state) => ({ 'data-query': state.value }),
  }}
/>
```

Input slot ordinary attributes override legacy `inputProps`; classes/styles merge and slot handlers
run before legacy handlers and optional internal actions. Input slot refs and `inputRef` both attach
to the actual field and retain React 19 cleanup. Native ids are customizable; absent an input id,
the field derives its id from the root id or a generated id. Root, leading and trailing native refs
target those exact elements. Canceling root click, clear click or Enter prevents the optional action.

SearchBar owns native input type/role, query/default ownership, name/form, placeholder, disabled/readOnly,
search input mode/enter hint and required state markers. Native slots cannot replace these semantics.
The input accessible name can be customized through native ARIA; `label` remains required and is the
default name/placeholder. The clear action remains a named non-submitting button and respects disabled
state. Controlled/uncontrolled value, native form/reset/submission and IME Enter behavior are preserved.

Search maps its persistent and expanded bar slots to this same API; Search keeps modal, shared form
value and focus/motion handoff ownership. SearchBar's extracted stylesheet and default anatomy are
unchanged. Focused source-import type and isolated source-behavior browser tests live under its `tests`
directory. The isolated browser harness uses existing extracted style output and writes no package
artifacts. Complete distribution/RSC and independent normal/reduced-motion verification remain part
of the coordinator's integration checks.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `searchBarClasses` from the component's public entry or the package root.

| Key           | Stable class                 | Target and purpose                                              |
| ------------- | ---------------------------- | --------------------------------------------------------------- |
| `root`        | `md3e-SearchBar-root`        | Rounded SearchBar surface and pointer-to-input focus delegation |
| `input`       | `md3e-SearchBar-input`       | Actual Base UI Input searchbox                                  |
| `leading`     | `md3e-SearchBar-leading`     | Leading adornment wrapper; absent for leading={null}            |
| `trailing`    | `md3e-SearchBar-trailing`    | Trailing adornment wrapper when content is present              |
| `clearButton` | `md3e-SearchBar-clearButton` | Actual clear IconButton native root when clearable              |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
