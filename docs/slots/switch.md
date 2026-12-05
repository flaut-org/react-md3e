# Switch slots

Switch retains its MD3 dimensions, optional icons, pointer dragging, ripple and Base UI Switch
interaction. Its top level contains explicitly owned behavior and content props; native attributes
belong to the relevant slot.

## Parts and native targets

| Name         | Replacement                | Default / target                                                    | Props                                               |
| ------------ | -------------------------- | ------------------------------------------------------------------- | --------------------------------------------------- |
| `root`       | `slots.root`               | Visible `span` / Base UI `Switch.Root`, the 52×48 switch hit target | Native span props or an owner-state callback        |
| `switchBase` | `slots.switchBase`         | Moving `span` containing the ripple and thumb                       | Native span props or an owner-state callback        |
| `track`      | `slots.track`              | Decorative track `span`                                             | Native span props or an owner-state callback        |
| `thumb`      | `slots.thumb`              | Base UI `Switch.Thumb` rendered as a `span`                         | Native span props or an owner-state callback        |
| `input`      | Unavailable in Base UI 1.9 | Base UI's visually hidden native checkbox, beside the visible root  | Restricted static `slotProps.input` described below |

The four visual replacements must forward span-compatible props, children and ref to a non-button
element. The actual Base UI Root and Thumb primitives remain mounted. There is no additional wrapper.
`root` retains switch semantics and keyboard/pointer handlers; `switchBase` is the existing moving
40px state-layer frame and remains decorative. This adapts MUI's moving SwitchBase name without
moving interaction away from our established root. Track and switchBase remain `aria-hidden`.

Visual slot callbacks receive `SwitchOwnerState`: current `checked`, `disabled`, `readOnly`,
`required`, `disableRipple`, and `hasIcon`. Checked state comes from Base UI, including uncontrolled
updates and canceled changes. Each callback resolves once for its part in a root render; ownerState
does not reach native elements. Classes and styles merge, native consumer handlers compose before
internal handlers, and native refs retain registration and React 19 cleanup. Required state/ARIA,
disabled tab behavior, and structural data attributes remain component-owned.

`slotProps.input` accepts only `id`, `ref`, `name`, string `value`, `form`, `required`, `disabled`,
and `readOnly`. These use Base UI's existing native-input registration and control APIs. The own
`name`, `value`, `form`, `required`, `disabled`, and `readOnly` props win when explicitly supplied;
omitted own props fall back to the supported input slot values. `inputRef` and `slotProps.input.ref`
both receive the same real native input, with their cleanup preserved. Checked/defaultChecked remain
own props. Input `id` retains native `htmlFor` association; `slotProps.root.id` names the visible node.

```tsx
<Switch
  name="notifications"
  inputRef={nativeInputRef}
  slots={{ thumb: ForwardingThumb }}
  slotProps={{
    root: (state) => ({
      'aria-label': 'Notifications',
      'className': state.checked ? 'enabled' : 'disabled',
      'ref': visibleControlRef,
    }),
    track: { 'data-testid': 'notifications-track' },
    input: { id: 'notifications-input', ref: anotherNativeInputRef },
  }}
/>
```

Top-level own props: `checked`, `defaultChecked`, `disabled`, `readOnly`, `required`,
`disableRipple`, `name`, `value`, `form`, `inputRef`, `icon`, `checkedIcon`, `onChange`, `slots`,
and `slotProps`. Switch does not accept children. Move previous native span attributes, generic
events, `className`, `style`, raw ARIA and visible `ref` to `slotProps.root`. Move the previous native
input `id` to `slotProps.input.id`. Keep native `onChange(event, checked)` as an own callback;
`event.preventDefault()` still vetoes a change. Consumer client boundaries are required for handlers,
refs, callback slot props and custom component functions crossing an RSC boundary.

## Official comparison and concrete gaps

Official sources accessed on 2026-12-03:

- [MUI Switch API](https://mui.com/material-ui/api/switch/) lists root, switchBase, thumb, track and input.
- [MUI Switch source, v9.6.0](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Switch/Switch.js)
  connects its outer root, moving SwitchBase, track and thumb; [SwitchBase source, v9.6.0](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/internal/SwitchBase.js)
  owns an independently replaceable input. No MUI implementation is copied.
- [Base UI Switch documentation](https://base-ui.com/react/components/switch) and installed
  `@base-ui/react` 1.9.0 `switch/root/SwitchRoot.js` show Root's supported native-input routes.
  Its input is a sibling generated outside the root render callback, with no input render API.
- [Switch design contract](../components/switch.md) retains the pinned AndroidX/Material numeric,
  motion, accessibility and web adaptation references.

Consequently `slots.input` is not exposed, and `slotProps.input` does not accept native classes,
styles, arbitrary attributes/ARIA, native handlers, autofocus, tabIndex or owner-state callbacks.
We do not duplicate or replace the registered input, mutate React-managed DOM, or replace the
interaction foundation to imply parity. Use root ARIA/handlers for the visible switch and the own
change callback for checked changes. MUI's native input carries its switch role; this component
keeps the role and focus on the visible root while the native checkbox is hidden from accessibility.

There are no MUI `classes`, `sx`, edge offsets, dense sizes, MD2 color aliases, ButtonBase inheritance,
or FormControlLabel integration. Handle icons are decorative content inside the MD3 thumb, rather
than replacement thumb elements. Private ripple and icon wrappers are not additional public slots.
This is semantic slot-name compatibility with documented architecture differences, not a promise
of MUI internal DOM, MD2 geometry, styling-runtime, or drop-in compatibility. Figma parity is unverified.

Focused source type and in-memory Chromium checks are colocated under `switch/tests`. The fixture
uses existing extracted CSS without rebuilding package artifacts. Broader SSR/hydration, full motion
recording, cross-browser, physical touch, independent QA and visual baseline review remain separate
verification requirements.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `switchClasses` from the component's public entry or the package root.

| Key          | Stable class             | Target and purpose                                                 |
| ------------ | ------------------------ | ------------------------------------------------------------------ |
| `root`       | `md3e-Switch-root`       | Visible span / Base UI Switch.Root, the 52×48 switch hit target    |
| `switchBase` | `md3e-Switch-switchBase` | Moving span containing the ripple and thumb                        |
| `track`      | `md3e-Switch-track`      | Decorative track span                                              |
| `thumb`      | `md3e-Switch-thumb`      | Base UI Switch.Thumb rendered as a span                            |
| `input`      | `md3e-Switch-input`      | Base UI's visually hidden native checkbox, beside the visible root |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
