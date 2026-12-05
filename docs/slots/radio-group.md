# RadioGroup slots

Read 2026-12-03 against the official [MUI RadioGroup API](https://mui.com/material-ui/api/radio-group/)
(page reporting v9.6.0), [FormGroup API](https://mui.com/material-ui/api/form-group/) (page reporting
v9.5.0), [structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
and [RadioGroup implementation at v9.6.0](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/RadioGroup/RadioGroup.js).
The API/source identify one root and row layout; this component applies the shared slot convention
to that existing root. There are no interior group parts or separate label/input slots to replace.
No MUI implementation code was copied.

| Slot   | Default | Purpose                                                                                       |
| ------ | ------- | --------------------------------------------------------------------------------------------- |
| `root` | `div`   | Actual Base UI radio group container, native attributes/events, class/style/ref and direction |

Own props are `children`, `value`, `defaultValue`, `onChange`, `name`, `form`, `disabled`, `readOnly`,
`required`, `row`, `slots` and `slotProps`. Generic HTML props, native `id`, `dir`, ARIA/data attributes,
`className`, `style`, `ref` and generic DOM events belong in `slotProps.root`. Unlike MUI, native props
are not inherited or forwarded from the component top level. The selected string/null state and
native form submission remain owned by Base UI and the existing Radio composition.

```tsx
<RadioGroup
  name="cabin"
  defaultValue="economy"
  row
  slots={{ root: 'section' }}
  slotProps={{ root: { 'id': 'cabin', 'dir': 'rtl', 'aria-label': 'Cabin' } }}
>
  <Radio value="economy" slotProps={{ root: { 'aria-label': 'Economy' } }} />
  <Radio value="business" slotProps={{ root: { 'aria-label': 'Business' } }} />
</RadioGroup>
```

`RadioGroupSlotProps.root` accepts an object or a callback with `RadioGroupOwnerState`. State reports
**supplied configuration**: `children`, `value`, `defaultValue`, `onChange`, `name`, `form`, and normalized
boolean `row`, `disabled`, `readOnly`, `required`. `value` is the supplied controlled prop (including
null), and omitted value remains undefined; `defaultValue` is the supplied initial configuration.
These fields do not claim the current uncontrolled checked value. Base UI's public render state does
not expose that value, so this component does not mirror selection or reset state just for slot
callbacks. Use controlled `value` when callback decoration needs the currently selected value.
Callbacks resolve once per RadioGroup render before Base UI, allowing callback `dir` to configure the
DirectionProvider around the actual composite keyboard primitive. No callback/state object leaks to DOM.

The layout class merges with native custom classes; custom styles take precedence. Native handlers
and refs pass through the primitive's normal composition path. `role="radiogroup"`, own row/structural
markers and primitive-derived disabled/readOnly/required ARIA remain protected. Explicit native
root naming takes precedence over inferred label association; label the group separately from each
Radio. Root `dir="rtl"`/`"ltr"` configures both DOM direction and keyboard direction. Replacement roots
must forward native props, children and ref to a semantically compatible actual node. Registered
own-prop-only library roots receive native decorations through their nested native slot. Default
slot types remain div-native; extra required custom props and automatic polymorphic ref inference
are not supplied.

MUI's arbitrary value types, fabricated React.ChangeEvent shape, generated name fallback, classes,
sx/theme overrides and standalone checked Radio state are not added. This library keeps string/null
values, the existing native Event cancellation API and Base UI form/keyboard behavior. It adds no
styling runtime or new theme provider. The existing client boundary remains justified by interaction;
static slot configuration can cross RSC boundaries, while event handlers/refs/callbacks must respect
React serialization rules. The [Radio design notes](../components/radio.md) retain MD3/AndroidX sources.

Focused source types/SSR/composition checks and the pre-test inventory are recorded under
`test-results/ui-review/all-slots-2026-12-02/radio-group/`. Actual browser selection/reset/ref/focus,
RTL keyboard input, CSS extraction, images, hydration, built RSC and independent QA remain parent
integration checks; source class stubs do not establish those claims.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component tokens
and stable semantic classes. This contract was extended before CSS changes on 2026-12-05.
Import `radioGroupClasses`, `RadioGroupClassKey`, `radioGroupTokens` and `RadioGroupTokenKey` from
`@flaut-travel/react-md3e/radio-group` or the package root. The maps are readonly literal constants.

| Key    | Stable class           | Target and purpose                                                                    |
| ------ | ---------------------- | ------------------------------------------------------------------------------------- |
| `root` | `md3e-RadioGroup-root` | Actual Base UI group container, including forwarding and registered replacement roots |
| `row`  | `md3e-RadioGroup-row`  | The same native root only when `row` is true; selects horizontal layout with wrapping |

The root retains its private extracted class and any consumer class. `data-md3-radio-group` and
`data-row` remain compatibility markers, but library row layout uses the stable `row` class.
Disabled/readOnly/required state, checked state, focus and keyboard navigation remain owned by
Base UI and native semantics; no React styling state or mirrored selection is introduced.

| Token key | CSS custom property         | Consumed property and exact fallback                                     |
| --------- | --------------------------- | ------------------------------------------------------------------------ |
| `gap`     | `--md-comp-radio-group-gap` | Root `gap`, falling back to `8px` for vertical, row and wrapped row gaps |

RadioGroup owns only the group layout. Its default root is a column flex container; `row` changes
it to a wrapping row. It does not own a separate container color, label, indicator, focus ring or
state layer. [Radio](radio.md) and its shared control presentation own each radio's visual skin.
Those parts are not RadioGroup slots, and this token does not change radio hit targets or drawings.

The gap token inherits physically from the root or an ancestor; the library does not set public
token defaults inline or on children. A nearer root value overrides an inherited value, and nested
groups inherit until explicitly overridden. There are no group-owned portals. Dimensions supplied
through custom properties require CSS units. An ordinary native-slot class in the app layer (or
unlayered application CSS) can override layout without generated hashes, repeated classes or
`!important`.

```tsx
<RadioGroup
  row
  slotProps={{
    root: {
      'aria-label': 'Cabin',
      'className': 'cabin-choices',
      'style': { [radioGroupTokens.gap]: '1rem' },
    },
  }}
>
  <Radio value="economy" slotProps={{ root: { 'aria-label': 'Economy' } }} />
  <Radio value="business" slotProps={{ root: { 'aria-label': 'Business' } }} />
</RadioGroup>
```

Pre-test invariants and scoped source checks are recorded under
`test-results/ui-review/css-customization/radio-group/`. Source SSR uses nonvisual style stubs;
fresh extracted CSS, browser layout/cascade/keyboard/form behavior, production RSC/hydration and
independent image review remain parent integration checks until actually executed.
<!-- customization-contract:end -->
