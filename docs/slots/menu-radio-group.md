# MenuRadioGroup slots

`MenuRadioGroup` exposes only its explicit own props: `children`, `label`, `value`, `defaultValue`,
`disabled`, `onChange`, `slots` and `slotProps`. Move native attributes, ARIA/data attributes, generic
DOM events, `className`, `style`, `id`, `dir` and `ref` into `slotProps.root`.

| Slot    | Default | Native target                                                                                  |
| ------- | ------- | ---------------------------------------------------------------------------------------------- |
| `root`  | `div`   | The actual Base UI radio-menu group, retaining `role="group"` and inherited disabled semantics |
| `label` | `div`   | The optional Base UI GroupLabel; its existing private text-compensation span remains inside    |

Both slots accept replacement element types and static native props or owner-state callbacks.
`MenuRadioGroupSlots`, `MenuRadioGroupSlotProps` and `MenuRadioGroupOwnerState` describe these APIs.
Owner state contains own content/configuration, the accepted current `value` (or `undefined` before
selection) and the effective boolean `disabled`, including the parent menu. Both callbacks receive
the same state object. The primitive still owns actual selection; a small accepted-value mirror
lets callbacks observe uncontrolled changes. Returning `false` or newly preventing the event in
`onChange(event, value)` cancels selection and leaves that callback value unchanged. Controlled
values remain controlled. Switching between controlled/uncontrolled modes is not introduced.

```tsx
<MenuRadioGroup
  label="Sort journeys"
  defaultValue="date"
  slotProps={{
    root: ({ value }) => ({ 'id': 'sort-settings', 'data-selected-sort': value }),
    label: { id: 'sort-heading', className: 'settings-heading' },
  }}
>
  <MenuRadioItem value="date">Departure date</MenuRadioItem>
  <MenuRadioItem value="price">Price</MenuRadioItem>
</MenuRadioGroup>
```

The label mounts only for a non-nullish `label`; its native ID is given to the real GroupLabel
primitive so its automatic naming association survives replacement and hydration. Explicit root
`aria-labelledby` takes precedence over root `aria-label`; an explicit root `aria-label` suppresses
an inferred visible-label association. With neither explicit name, Base UI supplies its visible-label
association. As before, Base UI registers that automatic association during its layout effect;
use an explicit `slotProps.root['aria-labelledby']` or `aria-label` for a named group in initial
server HTML.

Classes and styles merge with defaults; native handlers and refs retain Base UI's composition.
Role, effective `aria-disabled`, `data-md3-menu-group`, the label's decorative `aria-hidden` and
component-owned children remain protected. Slot props cannot replace children or raw HTML. A root
replacement must preserve valid menu/group markup, native forwarding and refs. Registered own-only
library components receive decorations through their native slot bridge. Replacement-specific
required props and polymorphic ref inference are not supplied; configure extra props in a consumer
forwarding adapter.

`label` is an extension for the existing MD3 menu anatomy. Its inner compensation span remains private
because it participates in parent Menu unfolding. No new surface, transition, form input, popup or
MUI theme/style runtime is added. Styling remains extracted and the component retains its existing
client boundary for selection and context. RSC callers must keep callbacks, event handlers and refs
inside consumer client boundaries; slot objects alone do not add another boundary.

## Official references and compatibility

Inspected 2026-12-03:

- [MUI RadioGroup API](https://mui.com/material-ui/api/radio-group/) reports Material UI v9.6.0 and
  supplies familiar value/defaultValue/onChange conventions. It has a root CSS rule but no formal
  per-part slot map in this API page. This library's menu-specific grouping is not MUI's native
  form-radio composition; its existing string-valued selection and Event callback remain explicit.
- [MUI v9.6.0 RadioGroup implementation](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/RadioGroup/RadioGroup.js)
  was inspected for that distinction. No implementation code was copied. The matching raw `.d.ts`
  URL was unavailable through the web tool; no inspection of that file is claimed.
- [MUI Menu API](https://mui.com/material-ui/api/menu/) distinguishes popup parts from its children;
  its root/paper/list/backdrop/transition names do not describe this nested group.
- [MUI structural slot guidance](https://mui.com/material-ui/customization/overriding-component-structure/)
  supplies the root/replacement/object-or-callback pattern. Unlike MUI, this library intentionally
  rejects top-level native inheritance.
- [Base UI Menu](https://base-ui.com/react/components/menu) and installed `@base-ui/react` 1.9.0
  RadioGroup/GroupLabel sources supply the preserved interaction and label association primitives.
  [The Menu design](../components/menu.md) retains exact MD3/AndroidX visual provenance and adaptations.

No MUI `name`, row form layout, `.Mui*` classes, `sx`, MUI context, MD2 DOM, Figma parity or additional
component catalog is promised. The `root` name follows the common structural pattern; `label` is the
explicit adaptation for this existing nested menu part.

## Verification

The dated pre-test invariant inventory, retained initial attribute-order oracle correction and report
live under `test-results/ui-review/all-slots-2026-12-02/menu-radio-group/`. Focused source types and
source-bundled SSR/composition cover default anatomy, both callbacks, initial controlled/uncontrolled
selection, inherited disabled state, explicit naming, custom registered parts and top-level native
exclusion. Runtime checks use built CSS-free class-name modules and do not establish fresh extraction.
Real keyboard/pointer selection/cancellation, ref lifecycle, automatic label hydration, intermediate
normal/reduced motion, viewed browser images, package declarations, RSC/hydration and independent QA
remain UNVERIFIED until parent integration evidence supplies them.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, inherited component
tokens and stable semantic classes. Import `menuRadioGroupClasses`, `MenuRadioGroupClassKey`,
`menuRadioGroupTokens` and `MenuRadioGroupTokenKey` from `/menu` or the package root.

| Key     | Stable class                | Target and purpose                                                                           |
| ------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| `root`  | `md3e-MenuRadioGroup-root`  | The actual Base UI radio-menu group, retaining role="group" and inherited disabled semantics |
| `label` | `md3e-MenuRadioGroup-label` | The optional Base UI GroupLabel; its existing private text-compensation span remains inside  |

Both classes merge with the private extracted class and consumer classes on the actual native
slots, including native, forwarding and registered own-prop-only replacements. The optional label
keeps its private inverse-text-scaling span. There are no selection or disabled styling classes:
Base UI owns item selection and disabled state; browser/primitive attributes remain CSS inputs.
Ordinary application classes override the layered skin without repeated selectors or `!important`.

### Delegated visual controls

`menuRadioGroupTokens` is an empty readonly map and `MenuRadioGroupTokenKey` is `never`.
MenuRadioGroup adds selection/context behavior, not an independent visual skin. Its root and caption
reuse the [MenuGroup visual owner](menu-group.md#component-tokens), so use `menuGroupTokens` for
all 13 shared controls: `gap`, `groupedPadding`, `groupedContainerColor`, `groupedInnerShape`,
`groupedOuterShape`, `labelFontFamily`, `labelFontSize`, `labelLineHeight`, `labelFontWeight`,
`labelLetterSpacing`, `labelPaddingBlock`, `labelPaddingInline` and `labelColor`. No duplicate
`--md-comp-menu-radio-group-*` aliases or unused controls are introduced.

The shared skin reads these public properties with its existing fallbacks; it never declares public
defaults. In both layouts, child gap defaults to `2px`. A direct group in a grouped Menu retains
`4px` uniform padding, the parent Menu's standard/vibrant surface color, small/`8px` inner corners,
and first/last outer corners coupled to Menu's effective active/inactive shape. The uniform padding
and outer shape also govern the outer item corners. The caption keeps system labelMedium typography,
`8px` block / `16px` inline insets and the parent Menu's supporting-text color. A standard group adds
no surface or inset. Menu's own grouped-gap token controls the gap between surfaces; MenuRadioItem
owns item typography, geometry and checked/disabled visuals.

Set shared tokens on the radio-group root or a physical ancestor; caption-only tokens may also be
set on its label. A group-root override does not affect sibling groups. Menu content is portaled:
trigger-only tokens do not inherit into it. Use Menu's portal/paper slot or a common physical ancestor.
Reduced-motion transition removal, forced-color outlines, native naming/registration, callbacks,
selection and text compensation are unchanged. No public token is copied through JavaScript.
<!-- customization-contract:end -->
