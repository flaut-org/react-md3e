# DialogContentText slots

Reviewed 2026-12-03 against the official
[MUI DialogContentText API](https://mui.com/material-ui/api/dialog-content-text/) (v9.6.0),
[MUI structural slot guidance](https://mui.com/material-ui/customization/overriding-component-structure/)
and [Base UI Dialog Description](https://base-ui.com/react/components/dialog#description).
MUI names its root rule and forwards its root ref; this component applies the shared root-slot
convention to the existing paragraph. The API-linked
[exact v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogContentText/DialogContentText.js)
was requested but inaccessible, so implementation-source inspection remains UNVERIFIED. No MUI
source was copied.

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
retains MD3/AndroidX appearance sources; this task does not establish fresh Figma or visual parity.

Focused source type/SSR/composition checks and the dated pre-test inventory are recorded under
`test-results/ui-review/all-slots-2026-12-02/dialog-content-text/`. Fresh CSS extraction, real DOM ref
lifecycle, live dialog accessibility, images, parent motion, hydration, production module boundaries
and independent QA remain parent integration checks and are UNVERIFIED in this component task.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `dialogContentTextClasses` from the component's public entry or the package root.

| Key    | Stable class                  | Target and purpose                                                                      |
| ------ | ----------------------------- | --------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogContentText-root` | Actual Base UI description paragraph, compiled text class, native attributes/events/ref |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
