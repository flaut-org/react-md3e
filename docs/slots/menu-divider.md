# MenuDivider slots

Reviewed 2026-12-03 against the official [MUI Divider API](https://mui.com/material-ui/api/divider/),
[MUI menu composition](https://mui.com/material-ui/react-menu/) and
[structural slot guide](https://mui.com/material-ui/customization/overriding-component-structure/).
The current pages report Material UI v9.6.0. The exact linked
[Divider implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Divider/Divider.js)
and its raw URL were unavailable through the source browser; versioned implementation inspection
is UNVERIFIED. No MUI implementation was copied.

| Slot   | Default | Purpose                                        |
| ------ | ------- | ---------------------------------------------- |
| `root` | `div`   | Actual horizontal separator between menu items |

The complete own-prop list is `slots` and `slotProps`. Move native attributes, ARIA/data attributes,
`id`, `dir`, `className`, `style`, generic DOM events and `ref` into `slotProps.root`. There is no
native HTML prop inheritance at the top level, and unsupported top-level native props are not
forwarded. Children and raw HTML are excluded from the slot contract.

```tsx
<MenuDivider
  slots={{ root: 'hr' }}
  slotProps={{
    root: ({ orientation }) => ({
      'id': 'document-actions-boundary',
      'className': 'document-actions-boundary',
      'data-axis': orientation,
    }),
  }}
/>
```

`MenuDividerSlots`, `MenuDividerSlotProps` and `MenuDividerOwnerState` describe the public API.
The root accepts a native object or a callback. Callbacks resolve once per render with
`{ orientation: 'horizontal' }`; this is fixed resolved configuration, not a selection or popup
state. Neither owner state nor slot configuration reaches the DOM.

The component preserves the separator class, merges consumer classes/styles and passes native
handlers/ref through Base UI's actual Separator primitive. Its role remains `separator`, orientation
remains horizontal, and it does not acquire a tab stop from native slot decoration. Structural
`data-orientation` and `data-md3-menu-divider` attributes remain component-owned. Root replacement
introduces no additional host element. Custom roots must forward native props and ref to the real
separator node; registered own-prop-only library roots use the shared native-slot bridge.

This specialized part retains its existing empty horizontal menu anatomy. MUI's Divider API has a
root styling rule and a text-content wrapper, but the current API page has no formal slots table.
`root` follows MUI's general structural convention; an absent text wrapper, text alignment, vertical
menu variant, `absolute`, `flexItem`, MUI theme/classes/sx runtime and generic Divider content are
not added. Native slot props retain div typing even when a different root is selected; extra custom
required props and inferred polymorphic refs require a consumer adapter.

[Base UI Menu Separator](https://base-ui.com/react/components/menu#separator) and
[Separator](https://base-ui.com/react/components/separator) provide render/ref composition.
Installed `@base-ui/react` 1.9.0 maps Menu.Separator to its actual Separator primitive; its source
was inspected locally. The existing client directive stays because the primitive is a client
component; styling adds no client boundary or runtime CSS. Static configuration remains usable from
RSC, while consumer events, callbacks and refs must respect React's client serialization rules.
The [menu design document](../components/menu.md) retains MD3/AndroidX provenance and visual limits.

Focused source type and five SSR/composition tests cover the boundary, callbacks, registration,
protected semantics and direct native callback/ref cleanup. They use existing compiled class-name
modules and do not establish fresh CSS extraction. The dated discovery inventory and report live
under `test-results/ui-review/all-slots-2026-12-02/menu-divider/`. Final browser keyboard/focus,
actual viewed images, normal/reduced popup integration, hydration, distribution/RSC checks and
independent QA remain parent integration work and are UNVERIFIED in this component task.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `menuDividerClasses`, `MenuDividerClassKey`,
`menuDividerTokens` and `MenuDividerTokenKey` from `/menu` or the package root.

| Key    | Stable class            | Target and purpose                             |
| ------ | ----------------------- | ---------------------------------------------- |
| `root` | `md3e-MenuDivider-root` | Actual horizontal separator between menu items |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
The root class is attached to the actual Base UI separator alongside its private extracted class,
including native, forwarding and registered library root replacements. There are no prop-derived
state classes: orientation remains horizontal.

| Token key      | CSS custom property                    | Control and fallback                                                            |
| -------------- | -------------------------------------- | ------------------------------------------------------------------------------- |
| `color`        | `--md-comp-menu-divider-color`         | Painted line color; system `outlineVariant`. Forced colors retain `CanvasText`. |
| `thickness`    | `--md-comp-menu-divider-thickness`     | Horizontal line block size; `1px`.                                              |
| `marginBlock`  | `--md-comp-menu-divider-margin-block`  | Logical block spacing; `8px`.                                                   |
| `marginInline` | `--md-comp-menu-divider-margin-inline` | Logical inline inset; `12px`.                                                   |

Tokens are read where the native separator is styled, with existing values as CSS `var()` fallbacks.
They work from `slotProps.root.style`, a root class or any physical DOM ancestor; the library does
not declare public defaults that shadow an ancestor. Thickness and margins accept CSS lengths (and
valid native CSS values); use explicit units for dimensional custom properties. This is MenuDivider's
own skin, not the generic Divider token namespace. Flex shrink remains disabled.

```tsx
<MenuDivider
  slotProps={{
    root: {
      className: 'command-boundary',
      style: {
        [menuDividerTokens.thickness]: '2px',
        [menuDividerTokens.marginInline]: '16px',
      },
    },
  }}
/>
```

Use ordinary consumer classes for local property overrides; they override the library's `md3e`
layer without hash selectors or `!important`. Tokens follow physical inheritance: a portaled menu
does not inherit from its unrelated trigger, so put them on the actual popup/container ancestor or
separator root. There is no style copying, runtime CSS, added DOM or new client boundary.

The 2026-12-05 CSS inventory/report is under
`test-results/ui-review/css-customization/menu-divider/`. Scoped render/type checks cover the source
contract. Browser coverage uses the shared emitted-CSS loader and must run after fresh extraction;
final distribution/layer, popup integration, viewed visuals and independent QA remain parent work.
<!-- customization-contract:end -->
