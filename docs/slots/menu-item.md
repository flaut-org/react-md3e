# MenuItem slots

MenuItem accepts explicitly declared command, content and navigation props. Generic native
attributes, ARIA, events, `id`, `dir`, `className`, `style` and `ref` belong to `slotProps.root` or
the corresponding inner part. The intentional `onClick(event): void | boolean` callback remains
an own prop: returning false or preventing default cancels activation, navigation and dismissal.

```tsx
<MenuItem
  href="/documents"
  selected
  leading="☆"
  trailing="⌘O"
  supportingText="Browse saved documents"
  slots={{ label: ForwardingLabel }}
  slotProps={{
    root: (state) => ({
      'ref': itemRef,
      'data-current': state.selected,
      'className': 'documents-command',
    }),
    label: { id: 'documents-command-label' },
    supportingText: { id: 'documents-command-description' },
    trailing: { title: 'Keyboard shortcut' },
  }}
>
  Open documents
</MenuItem>
```

| Slot             | Actual default target                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| `root`           | Base UI Item's native div; native anchor when `href` is supplied                                         |
| `content`        | Existing inverse-scale body span containing all row content                                              |
| `leadingIcon`    | Existing decorative leading span, rendered when `leading` exists                                         |
| `label`          | Existing primary-label span inside the list primary-text wrapper                                         |
| `supportingText` | Existing description span inside the secondary-text wrapper; rendered when supporting text exists        |
| `trailing`       | Existing shortcut/trailing span inside the list trailing wrappers; rendered when trailing content exists |

Every part supports replacement through `slots` and native decoration through `slotProps`.
Slot props can be static objects or callbacks. Callbacks resolve once per MenuItem render and
receive declared own props plus resolved `disabled`, `selected`, `disableRipple` and
`closeOnClick`. Effective disabled includes the owning Menu's disabled context. Base UI highlighted
state and event details remain private. Owner state and slot configuration never become DOM props.

Classes concatenate and styles merge. Root slot click handlers run before the intentional own
`onClick`; native `preventDefault()` cancels the Base UI activation/dismissal, and the own callback
still follows the normal composed-handler contract. Required roles, focus index, disabled state,
selection and MD3 structural/state data selectors remain component-owned. Base UI retains its own
native refs, registration, typeahead and dismissal behavior. Slot refs reach actual native parts
and retain React 19 cleanup.

Replacement components must forward default native props, children and refs. Registered library
components receive native decorations through their own native slot, so a Surface can replace
the root without losing menu semantics. Root props use a div-compatible native contract; its ref
accepts HTMLElement because `href` changes the actual default to an anchor. `href`, `target`,
`rel` and `download` remain own navigation features. Custom roots for a navigation item must retain
anchor behavior; selecting a non-anchor custom root does not create navigation automatically.

The component retains its primary-label-only accessible name. Supporting text supplies its
description and leading content remains decorative. Custom label/description IDs are used by
the root's generated ARIA references; empty IDs fall back to generated IDs. Explicit root
`aria-label`, `aria-labelledby` or `aria-describedby` can supply application-authored alternatives.
Changing a label slot does not change typeahead text: supply `textValue` for custom JSX labels.
The ripple host and internal text wrappers remain private. No wrapper, style, motion or density
change is required by this API. MenuItem's passive wrapper remains server-compatible; the private
Base UI/ripple adapter retains its existing client boundary.

Own props are `children`, `leading`, `trailing`, `supportingText`, `textValue`, `disabled`,
`disableRipple`, `closeOnClick`, `onClick`, `selected`, `href`, `target`, `rel`, `download`, `slots`
and `slotProps`. All generic native props previously on the item move to `slotProps.root`.

## Sources and compatibility

Inspected 2026-12-03:

- Official [MUI MenuItem API, Material UI 9.6.0](https://mui.com/material-ui/api/menu-item/) and
  [current source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/MenuItem/MenuItem.js).
  MUI exposes root replacement through `component`; its current MenuItem does not advertise
  separate inner slots. Our `root` is the applicable MUI part, while content/label/icon/description/
  shortcut slots explicitly adapt this library's MD3 row anatomy. MUI's li/ButtonBase topology,
  MD2 density/gutter/divider APIs, `.Mui*` classes, classes/sx, role switching, automatic focus and
  Select integration are not implied. No MUI source code is copied.
- [Base UI Menu](https://base-ui.com/react/components/menu), version 1.9.0 Item implementation
  and render composition retain interaction ownership; custom slots never replace the primitive.
- [WAI-ARIA menu pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) supplies keyboard and
  action semantics. [W3C Label in Name guidance](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
  distinguishes primary labels from instructions/descriptions and documents separate aria-describedby
  computation. Supporting text is descriptive content, not another action label.
- [Android menu guidance](https://developer.android.com/develop/ui/compose/components/menu)
  describes text actions with optional icons. Existing [Menu design sources](../components/menu.md)
  retain the versioned MD3 token, recording and web-target adaptations. The live MD3 specs page
  returns JavaScript-only content through web retrieval; no new Figma access/parity is claimed.

The [MenuItem browser regression](../../packages/react-md3e/src/components/menu/menu-item/tests/menu-item-slots.browser.spec.ts)
records one `label-content-name-mismatch` diagnostic from axe-core 4.14.0.
The checker counts the supporting text and shortcut as part of the visible label.
The test checks the exact target, text, and ARIA references, verifies the browser's name and description,
and rejects other violations. The scan does not establish accessibility conformance.

## Related menu items

[MenuCheckboxItem](menu-checkbox-item.md) and [MenuRadioItem](menu-radio-item.md) share the same native
composition as MenuItem. Their slot callbacks also receive checked state.
The shared content layout does not expose the private MenuItemContent or ListItemContent adapters.

The `content` row keeps the label and description together in the `text` wrapper. If a shortcut
leaves too little room for that text, `trailingContainer` moves to the next line at the inline end.
The `gap` token controls both gaps and defaults to 12px.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `menuItemClasses`, `MenuItemClassKey`, `menuItemTokens`
and `MenuItemTokenKey` from `/menu` or the package root.

| Key                       | Stable class                            | Target and purpose                                                                                                        |
| ------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-MenuItem-root`                    | Base UI's actual action div, navigation anchor or native replacement root.                                                |
| `content`                 | `md3e-MenuItem-content`                 | Existing row-body span/replacement, preserving inverse unfolding scale.                                                   |
| `leadingIcon`             | `md3e-MenuItem-leadingIcon`             | Decorative leading wrapper/replacement, when leading content exists.                                                      |
| `label`                   | `md3e-MenuItem-label`                   | Primary-label span/replacement, including its accessible-name ID.                                                         |
| `supportingText`          | `md3e-MenuItem-supportingText`          | Optional description span/replacement, including its description ID.                                                      |
| `trailing`                | `md3e-MenuItem-trailing`                | Optional shortcut/content span/replacement.                                                                               |
| `text`                    | `md3e-MenuItem-text`                    | Existing private text-layout span wrapping label and optional description. Styling-only; not a replacement slot.          |
| `labelContainer`          | `md3e-MenuItem-labelContainer`          | Existing native primary-text wrapper outside the label slot. Owns coupled label typography. Styling-only.                 |
| `supportingTextContainer` | `md3e-MenuItem-supportingTextContainer` | Existing optional secondary-text wrapper outside the description slot. Owns coupled description typography. Styling-only. |
| `trailingContainer`       | `md3e-MenuItem-trailingContainer`       | Existing optional native end-content wrapper. Styling-only.                                                               |
| `selected`                | `md3e-MenuItem-selected`                | Root when the own `selected` prop is true; visual current-action state, not checkable semantics.                          |
| `disabled`                | `md3e-MenuItem-disabled`                | Root when own disabled or the owning Menu's disabled context is true.                                                     |

Base UI highlighted/focus attributes, browser pseudo-classes and hidden state stay live CSS inputs;
they are not mirrored by new React state. Supplied classes/styles merge on native replacements.
Text-layout wrappers remain private replacement-wise; their semantic classes allow local CSS without
depending on generated hashes or diagnostic markers. The private ripple-ink presence predicate is
retained solely to avoid a duplicate pressed layer while an ink animation exists.

### Design tokens

The readonly map uses `--md-comp-menu-item-<kebab-case-key>`. Tokens are inherited reads, never
library declarations. Put them on the actual root, Menu paper/list, or a physical ancestor of the
portal. Tokens placed only on the trigger do not cross a portal. Public state-specific controls
fall back to their public general control before the exact inherited Menu/system/literal default.
Disabled controls take precedence over selected controls. There are no hypothetical contextual
channels: Menu's existing private variant/density/color/radius channels retain their default role.

| Token keys                                                                                                                                  | Control and exact fallback                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `minHeight`                                                                                                                                 | Inherited Menu minimum row height: 48px normally, 44/40/36px at negative fine-pointer densities; coarse-pointer Menu defaults remain 48px. Text can grow the row. |
| `gap`                                                                                                                                       | Root/body element spacing, 12px.                                                                                                                                  |
| `paddingBlock`, `paddingInline`                                                                                                             | Native action padding, 8px / 16px.                                                                                                                                |
| `containerShape`                                                                                                                            | 4px inner corners; first/last visible outer corners follow Menu's existing radius channel. An explicit token controls all corners.                                |
| `selectedContainerShape`                                                                                                                    | Selected shape, falling back to `containerShape`, then the medium/12px system corner.                                                                             |
| `containerColor`                                                                                                                            | Transparent resting background.                                                                                                                                   |
| `selectedContainerColor`                                                                                                                    | Selected background, then `containerColor`, then Menu's selected color (tertiaryContainer normally, tertiary in vibrant Menu).                                    |
| `disabledContainerColor`                                                                                                                    | Disabled background, then `containerColor`, then transparent, including selected disabled actions.                                                                |
| `labelColor`, `iconColor`, `supportingTextColor`, `trailingColor`                                                                           | Corresponding content colors; Menu label/icon/supporting channels, with trailing using supporting color.                                                          |
| `selectedLabelColor`, `selectedIconColor`, `selectedSupportingTextColor`, `selectedTrailingColor`                                           | Corresponding selected colors, each falling back to its public general color, then Menu's on-selected color.                                                      |
| `disabledLabelColor`, `disabledIconColor`, `disabledSupportingTextColor`, `disabledTrailingColor`                                           | Corresponding disabled colors, each falling back to its public general color, then 38% of Menu's disabled content color.                                          |
| `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, `letterSpacing`                                                                       | Coupled root/label/trailing typography; labelLarge defaults (14px/20px, weight 500). Supporting text also accepts these general controls.                         |
| `supportingTextFontFamily`, `supportingTextFontSize`, `supportingTextLineHeight`, `supportingTextFontWeight`, `supportingTextLetterSpacing` | Description typography, then the corresponding public general typography control, then bodySmall defaults (12px/16px, weight 400).                                |
| `iconSize`                                                                                                                                  | Leading wrapper width/height/font-size, 20px. Consumer SVG/image content keeps existing fill/fit behavior.                                                        |
| `hoverStateLayerOpacity`, `pressedStateLayerOpacity`                                                                                        | Highlight/hover and pressed layers, 0.08 / 0.1. Native disabled actions suppress these layers.                                                                    |
| `focusRingColor`, `focusRingWidth`, `focusRingOffset`                                                                                       | Keyboard outline: 3px wide, inset 3px. Defaults to secondary, or the row text color for selected, checked, vibrant, and forced-color rows.                        |

Forced colors retain Highlight/HighlightText/GrayText defaults and suppress translucent state layers;
explicit public color/focus controls remain reads. Reduced motion preserves the existing no-transition
behavior. Menu variants/density and grouped-edge coupling remain inherited; no token writes or runtime
style resolution are introduced. FabMenuItem deliberately supplies its own higher-priority action
geometry/skin and exposes its corresponding controls; use that public part's tokens in a FAB menu.

The shared MenuItemContent adapter forwards optional native classes.
Checkable items, submenus, and Autocomplete retain their own styles.
<!-- customization-contract:end -->
