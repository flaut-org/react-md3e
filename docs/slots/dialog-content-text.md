# DialogContentText slots

| Slot   | Default | Purpose                                                                                 |
| ------ | ------- | --------------------------------------------------------------------------------------- |
| `root` | `p`     | Actual Base UI description paragraph, compiled text class, native attributes/events/ref |

Own props are `children`, `slots` and `slotProps`. Move native attributes, ARIA/data attributes,
`id`, `dir`, `className`, `style`, generic DOM events and `ref` into `slotProps.root`.
`DialogContentTextSlots`, `DialogContentTextSlotProps` and `DialogContentTextOwnerState` describe
this API. Slot props accept an object or a callback receiving `{ children }`; this is current
configuration, with no independent description state. Callbacks resolve once per render.

```tsx
<DialogContentText
  slots={{ root: 'p' }}
  slotProps={{
    root: { id: 'journey-description', className: 'journey-description', dir: 'rtl' },
  }}
>
  Choose a departure date and destination.
</DialogContentText>
```

Root props are resolved before passing the selected `id` to Base UI Description. The primitive
continues registering that identity with the parent dialog; replacing its rendered element does not
replace its context behavior. Use one short description per dialog. Additional complex content can
use ordinary paragraphs within DialogContent. Live `aria-describedby` updates and hydration are
verified during parent browser integration rather than inferred from static markup alone.

The compiled class remains alongside the consumer class. Styles merge with consumer values taking
precedence; native handlers and refs are retained, including composition through the shared native
slot bridge and React 19 ref cleanup. Children remain component-owned, and slot types exclude
children/raw HTML. Default markup remains one paragraph with the same static styles. Custom roots
must forward native props, children and ref and preserve valid descriptive text semantics. Default
paragraph prop/ref types remain in effect; replacement-specific required props and automatic
polymorphic ref inference are not supplied.

This part retains its client boundary because Base UI Description uses dialog context and IDs.
Server components can compose it using serializable props and children. Function slot props, native
events and callback refs must obey React's server/client serialization rules. The change adds no
style runtime, provider, new motion or wrapper element.

MUI's inherited Typography properties, `sx`, `classes`, theme overrides and `.Mui*` selectors are
outside this existing MD3 short-description API. The [Dialog design document](../components/dialog.md)
lists the MD3 and AndroidX appearance sources. Figma parity remains unverified.

## Sources and adaptations

The 2026-12-03 review covered the official
[MUI DialogContentText API](https://mui.com/material-ui/api/dialog-content-text/) (v9.6.0),
[MUI structural slot guidance](https://mui.com/material-ui/customization/overriding-component-structure/)
and [Base UI Dialog Description](https://base-ui.com/react/components/dialog#description).
MUI names its root rule and forwards its root ref; this component applies the shared root-slot
convention to the existing paragraph. The API-linked
[exact v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogContentText/DialogContentText.js)
was requested but inaccessible, so implementation-source inspection remains UNVERIFIED. No MUI
source was copied.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, physical DOM inheritance
and ordinary application-class overrides. The 2026-12-05 review also checked the MUI root class
and the Base UI Description render contract.
Import `dialogContentTextClasses`, `DialogContentTextClassKey`, `dialogContentTextTokens` and
`DialogContentTextTokenKey` from `@flaut-travel/react-md3e/dialog` or the package root.

| Key    | Stable class                  | Target and purpose                                                                      |
| ------ | ----------------------------- | --------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogContentText-root` | Actual Base UI description paragraph, compiled text class, native attributes/events/ref |

The stable and compiled classes coexist on the actual native description in default, native,
forwarding and registered-component root replacements. There are no prop-derived styling states.
Browser/primitive state inputs remain internal; the surrounding Dialog owns modal state and motion.

Export: `dialogContentTextTokens`.

| Key             | CSS custom property                            | Target and exact fallback                                               |
| --------------- | ---------------------------------------------- | ----------------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-dialog-content-text-font-family`    | Description `bodyMedium` system family; `Roboto, system-ui, sans-serif` |
| `fontSize`      | `--md-comp-dialog-content-text-font-size`      | Description `bodyMedium` system size; `0.875rem`                        |
| `lineHeight`    | `--md-comp-dialog-content-text-line-height`    | Description `bodyMedium` system line height; `1.25rem`                  |
| `fontWeight`    | `--md-comp-dialog-content-text-font-weight`    | Description `bodyMedium` system weight; `400`                           |
| `letterSpacing` | `--md-comp-dialog-content-text-letter-spacing` | Description `bodyMedium` system tracking; `0.0125rem`                   |
| `color`         | `--md-comp-dialog-content-text-color`          | `onSurfaceVariant`; fallback `light-dark(#615d68, #aea9b4)`             |
| `margin`        | `--md-comp-dialog-content-text-margin`         | Description margin shorthand; `0px` on all edges                        |

All seven controls are CSS `var()` reads with the existing typography, color and zero-margin
defaults as fallbacks, never public default declarations. Set tokens on the native root or a physical
ancestor; they inherit without copying, including within the Dialog's chosen portal host. This
independently styled description retains its own bodyMedium/color defaults rather than inheriting
DialogContent's separate typography/color controls. There is no fullscreen-specific text skin.

```tsx
<DialogContentText
  slotProps={{
    root: {
      className: 'journey-description',
      style: { [dialogContentTextTokens.fontSize]: '1rem', [dialogContentTextTokens.margin]: '0 0 12px' },
    },
  }}
>
  Choose a departure date and destination.
</DialogContentText>
```

<!-- customization-contract:end -->
