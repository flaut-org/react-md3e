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
The ripple host and text-layout scaffolding remain private. No wrapper, style, motion or density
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
- [Base UI Menu](https://base-ui.com/react/components/menu), installed 1.9.0 Item implementation
  and render composition retain interaction ownership; custom slots never replace the primitive.
- [WAI-ARIA menu pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) supplies keyboard and
  action semantics. [W3C Label in Name guidance](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
  distinguishes primary labels from instructions/descriptions and documents separate aria-describedby
  computation. Supporting text is descriptive content, not another action label.
- [Android menu guidance](https://developer.android.com/develop/ui/compose/components/menu)
  describes text actions with optional icons. Existing [Menu design sources](../components/menu.md)
  retain the versioned MD3 token, recording and web-target adaptations. The live MD3 specs page
  returns JavaScript-only content through web retrieval; no new Figma access/parity is claimed.

Colocated source type tests cover own-only props and slot typing. The isolated browser fixture
bundles current source in memory with already extracted styles; it writes no distribution files
and does not verify fresh extraction. Aggregate package/RSC/hydration checks, normal-motion frame
analysis, independent QA and other platforms remain separate verification steps.

The focused axe-core 4.14.0 scan records one known `label-content-name-mismatch` diagnostic for
the descriptive item: that checker includes supporting text and the shortcut in its visible-label
comparison. The regression retains that exact single diagnostic, its target/text/ARIA relationship
and independent browser name/description checks, rejecting every other violation. The initial
failure and standards-based oracle amendment are retained in the dated QA artifacts; this is
not a zero-violations scan or a blanket accessibility-conformance claim.

## Private shared presentation adapters

MenuItemContent accepts private optional static `slots`/`slotProps` for `leadingIcon`, `label`,
`supportingText` and `trailing`, plus `checked`, `labelId` and `descriptionId`. `checked` retains
the existing selection checkmark replacement; the leading wrapper still owns decorative ARIA.
Menu adapters resolve callbacks and IDs before passing these static parts. ListItemContent uses
private ListItemContentAdapterProps for static `leading`, `content`, `primary`, `secondary`,
`overline` and `trailing` wrappers, plus its existing indicator/controlPosition inputs. Its public
ListItemContentProps remains content-only. Neither adapter adds a public entry or client boundary.

MenuCheckboxItem and MenuRadioItem continue through the shared MenuItemControl. Their public slot
contracts and checked owner-state callbacks are migrated separately. The temporary private native
bridge in that control preserves their existing native behavior until those migrations remove it.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `menuItemClasses` from the component's public entry or the package root.

| Key              | Stable class                   | Target and purpose                      |
| ---------------- | ------------------------------ | --------------------------------------- |
| `root`           | `md3e-MenuItem-root`           | The corresponding semantic native slot. |
| `content`        | `md3e-MenuItem-content`        | The corresponding semantic native slot. |
| `leadingIcon`    | `md3e-MenuItem-leadingIcon`    | The corresponding semantic native slot. |
| `label`          | `md3e-MenuItem-label`          | The corresponding semantic native slot. |
| `supportingText` | `md3e-MenuItem-supportingText` | The corresponding semantic native slot. |
| `trailing`       | `md3e-MenuItem-trailing`       | The corresponding semantic native slot. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
