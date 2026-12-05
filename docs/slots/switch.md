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
tokens and stable semantic classes. Import `switchClasses`, `SwitchClassKey`, `switchTokens` and
`SwitchTokenKey` from the component's public entry or the package root. These are readonly literal
maps/types, without a styling runtime. The following contract was recorded before CSS changes on
2026-12-05.

| Key          | Stable class             | Target and purpose                                                  |
| ------------ | ------------------------ | ------------------------------------------------------------------- |
| `root`       | `md3e-Switch-root`       | Visible span / Base UI Switch.Root, the 52×48 switch hit target     |
| `switchBase` | `md3e-Switch-switchBase` | Moving span containing the ripple and thumb                         |
| `track`      | `md3e-Switch-track`      | Decorative track span                                               |
| `thumb`      | `md3e-Switch-thumb`      | Base UI Switch.Thumb rendered as a span                             |
| `ripple`     | `md3e-Switch-ripple`     | Existing native span that clips private press ink inside switchBase |
| `icon`       | `md3e-Switch-icon`       | Existing native span around the current optional decorative icon    |

`ripple` and `icon` are styling-only parts, not replaceable slots. The icon class exists only when
the selected icon prop has actual content. There is no `input` class: Base UI owns the sibling input
and exposes no class/render route. The prior rollout scaffold's speculative `input` key is removed
rather than mounting another input or mutating React-managed DOM. Native input routing remains
restricted exactly as documented above. No extra finite-state classes are needed: Base UI's current
checked/disabled/readOnly state and browser hover/focus/active inputs stay CSS-driven.

### Component tokens

All names below have the `--md-comp-switch-` prefix. Declare these on the visible `root` or a
physical ancestor; the four visual parts are not portaled. Color state aliases are resolved on the
root, so a token applied only to a descendant cannot configure a sibling or its root alias. Use a
slot class for a direct local property override. No library rule declares public token defaults.

Specific tokens fall back to their general token, then the exact existing state default. In
disabled+checked state, the chain is disabled-checked-specific → disabled-specific → general →
existing disabled-checked default; enabled checked/interaction controls cannot defeat disabled
controls. System-color mode intentionally bypasses color tokens to retain the forced-color contract.

| Exported key                       | CSS property suffix                    | Existing fallback / precedence                                                                               |
| ---------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `trackColor`                       | `track-color`                          | `surfaceContainerHighest`; general track background across states                                            |
| `checkedTrackColor`                | `checked-track-color`                  | `trackColor` → `primary`                                                                                     |
| `disabledTrackColor`               | `disabled-track-color`                 | `trackColor` → 12% `surfaceContainerHighest` / transparent                                                   |
| `disabledCheckedTrackColor`        | `disabled-checked-track-color`         | `disabledTrackColor` → `trackColor` → 12% `onSurface` / transparent                                          |
| `trackOutlineColor`                | `track-outline-color`                  | `outline`; general track boundary across states                                                              |
| `checkedTrackOutlineColor`         | `checked-track-outline-color`          | `trackOutlineColor` → transparent                                                                            |
| `disabledTrackOutlineColor`        | `disabled-track-outline-color`         | `trackOutlineColor` → 12% `onSurface` / transparent                                                          |
| `disabledCheckedTrackOutlineColor` | `disabled-checked-track-outline-color` | `disabledTrackOutlineColor` → `trackOutlineColor` → transparent                                              |
| `thumbColor`                       | `thumb-color`                          | `outline`; general handle background across states                                                           |
| `checkedThumbColor`                | `checked-thumb-color`                  | `thumbColor` → `onPrimary`                                                                                   |
| `interactionThumbColor`            | `interaction-thumb-color`              | `thumbColor` → `onSurfaceVariant` for hover/focus/press/drag                                                 |
| `checkedInteractionThumbColor`     | `checked-interaction-thumb-color`      | `interactionThumbColor` → `checkedThumbColor` → `thumbColor` → `primaryContainer`                            |
| `disabledThumbColor`               | `disabled-thumb-color`                 | `thumbColor` → 38% `onSurface` / transparent                                                                 |
| `disabledCheckedThumbColor`        | `disabled-checked-thumb-color`         | `disabledThumbColor` → `thumbColor` → `surface`                                                              |
| `iconColor`                        | `icon-color`                           | `surfaceContainerHighest`; general icon foreground across states                                             |
| `checkedIconColor`                 | `checked-icon-color`                   | `iconColor` → `onPrimaryContainer`                                                                           |
| `disabledIconColor`                | `disabled-icon-color`                  | `iconColor` → 38% `surfaceContainerHighest` / transparent                                                    |
| `disabledCheckedIconColor`         | `disabled-checked-icon-color`          | `disabledIconColor` → `iconColor` → 38% `onSurface` / transparent                                            |
| `stateLayerColor`                  | `state-layer-color`                    | `onSurface`; general state layer and ripple color                                                            |
| `checkedStateLayerColor`           | `checked-state-layer-color`            | `stateLayerColor` → `primary`                                                                                |
| `stateLayerOpacity`                | `state-layer-opacity`                  | 0.08 hover; 0.1 focus/press/drag; affects the existing CSS state-layer pseudo-element, not shared ripple ink |
| `trackOutlineWidth`                | `track-outline-width`                  | 2px, every track state                                                                                       |
| `trackBorderRadius`                | `track-border-radius`                  | `--md-sys-shape-corner-full` → 9999px, every track state                                                     |
| `thumbBorderRadius`                | `thumb-border-radius`                  | `--md-sys-shape-corner-full` → 9999px, every handle state/size                                               |
| `iconSize`                         | `icon-size`                            | 16px inline/block/font size in either icon state; keep within the handle                                     |
| `focusOutlineColor`                | `focus-outline-color`                  | `secondary`; forced colors use Highlight                                                                     |
| `focusOutlineWidth`                | `focus-outline-width`                  | 3px on the moving 40px frame                                                                                 |
| `focusOutlineOffset`               | `focus-outline-offset`                 | 2px outside that frame                                                                                       |

Colors above refer to existing `--md-sys-color-*` roles. Opacity mixes preserve their original
per-part values instead of fading the entire control. There is no public track/target/handle/travel
size token: `use-switch-drag.hook.ts` currently uses a 20px travel/clamp and 10px midpoint, so changing
that geometry requires coordinated gesture work. The fixed 16/24/28px handle states and 52×48px hit
target remain unchanged. Corner, outline and icon controls do not redefine that travel contract.

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
Own structural selectors use class constants. The existing private ripple-ink presence predicate is
retained as a transient animation-lifecycle input, not an exposed slot or consumer selector; the
direct-child SVG rule only normalizes consumer-supplied icon content. Reduced motion and system
color behavior remain active. Ordinary consumer classes in `app` or unlayered CSS override library
state properties without selector repetition or `!important`.
<!-- customization-contract:end -->
