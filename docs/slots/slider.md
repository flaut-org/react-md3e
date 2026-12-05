# Slider slots

Slider exposes `slots` replacements and `slotProps` objects or owner-state callbacks for all eight
MUI-named parts. Own props remain explicit; native attributes, styles, DOM events and refs belong
to the relevant slot. No MUI dependency, `.Mui*` selectors, MD2 geometry or interchangeable DOM is promised.

```tsx
<Slider
  label="Volume"
  defaultValue={40}
  marks={[
    { value: 0, label: 'Quiet' },
    { value: 100, label: 'Loud' },
  ]}
  valueLabelDisplay="auto"
  slots={{ root: 'section' }}
  slotProps={{
    root: { id: 'volume', className: 'volume-slider' },
    input: { 'aria-describedby': 'volume-help' },
    thumb: (state) => ({ 'data-current-value': state.value }),
    valueLabel: (state) => ({ title: `Volume ${state.value}` }),
  }}
/>
```

| Slot         | Default | Target and callback state                                                                                                                                                                         |
| ------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`       | `div`   | Base UI group wrapper. `SliderOwnerState` contains resolved variant, size, orientation, disabled, bounds, increments, marks, current `values`, active thumb index, dragging and value-label mode. |
| `rail`       | `span`  | Each inactive split-track segment; adds `index`, `part`, percentage `from`/`to` and `active`. Standard has one, centered/range have two.                                                          |
| `track`      | `span`  | Selected split-track segment; same segment state as `rail`.                                                                                                                                       |
| `thumb`      | `div`   | Each Base UI thumb target; adds `index`, scalar `value`, `active`, `focused` and label `open`.                                                                                                    |
| `input`      | `input` | Each registered native range input inside its thumb; same state as `thumb`.                                                                                                                       |
| `mark`       | `span`  | Step/custom stop dots and Material endpoint dots; adds `index`, `value`, `active`.                                                                                                                |
| `markLabel`  | `span`  | Each supplied mark's decorative label; adds that mark's `index`, `value`, `active`.                                                                                                               |
| `valueLabel` | `span`  | Each thumb's formatted value pill, mounted when display is auto/on; same state as `thumb`.                                                                                                        |

`rail`/`track` customize the actual visible segments, not an inert wrapper. The shared track canvas,
control, visible field label, handle line, stop container and inset icon remain private anatomy.
Owner-rendered contents are preserved. `slotProps` cannot supply `children` or raw HTML. Endpoint
stop indices include implicit min/max dots where present; mark-label indices refer to resolved marks.

Root native props normally go to `slotProps.root`; input attributes, input handlers and input refs
go to `slotProps.input`. `aria-label`, `aria-labelledby` and `aria-describedby` belong there too.
For migration, the root's three labeling attributes also supply fallback input labeling; an explicit
input label takes precedence. `label` creates the visible association, while `getAriaLabel` remains
required for a range and takes precedence over input labels. `getAriaValueText` takes precedence over
input `aria-valuetext`. Input labels can be provided through a callback without a visible label.

Own props: `label`, `variant`, `size`, `icon`, `value`, `defaultValue`, `disabled`, `min`, `max`, `step`,
`shiftStep`, `minStepsBetweenValues` (range only), `orientation`, `marks`, `valueLabelDisplay`,
`valueLabelFormat`, `getAriaLabel`, `getAriaValueText`, `locale`, `format`, `name`, `form`, `inputRef`,
`slots`, and `slotProps`. There is no top-level native HTML prop inheritance or root `ref`.
`inputRef` still targets the first native input; `slotProps.input.ref` applies to every input, so a
callback keyed by owner-state index can retain both range refs.

Classes concatenate, styles merge with consumer values taking precedence, handlers compose
consumer-first, and refs preserve Base UI registration and React 19 cleanup. Slot callbacks run
with current resolved state and are never forwarded to DOM. Required group role, input registration
id, native type/value/bounds/increments/disabled/name/form, computed label/value semantics and
structural `data-*` attributes stay component-owned. These attributes cannot be overridden to
contradict own props. Decorative marks/value labels retain `aria-hidden`. Consumer presentation
styles may intentionally alter geometry.

For horizontal auto/on feedback, the owned visible field label reserves the complete default value
pill height before focus. Transparent native/forwarding slot replacements keep this CSS relation,
including larger theme typography; the indicator's native animation and handle gap are unchanged.
Custom presentation that changes the value pill's line-height, padding or dimensions independently
must retain readable spacing in the consumer.

Base UI 1.9.0 has no Slider input render prop. The private Thumb render adapter replaces its generated
range element while retaining its exact input props, merged registration ref and event handlers;
it does not mount a second form input or replace the interactive primitive. Replacements must
forward props, children and ref to the actual matching native node (`input type="range"` for input).
The adapter depends on the versioned generated-input shape and is covered by server and browser
regressions. Replacement-specific required props and inferred polymorphic refs are not supported.

This remains a client component for interaction; slots add no styling runtime or provider. RSC
callers must pass serializable configuration; callback slot props, event handlers and refs belong
in consumer client code. Extracted default CSS, RTL, reduced motion and value-label lifecycle remain
owned by Slider. Replacements that swallow props/refs or add wrappers cannot preserve that contract.

Sources accessed 2026-12-02:

- [Official MUI Slider API](https://mui.com/material-ui/api/slider/), current page reporting v9.6.0,
  supplies the eight semantic names and object/callback convention.
- [MUI v9.6.0 Slider types](https://raw.githubusercontent.com/mui/material-ui/v9.6.0/packages/mui-material/src/Slider/Slider.d.ts)
  and [current Slider implementation](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Slider/Slider.js)
  were inspected for replacement/owner-state composition. No implementation was copied.
- [Base UI Slider](https://base-ui.com/react/components/slider), installed `@base-ui/react` 1.9.0
  `slider/thumb/SliderThumb.mjs`, supplies native registration and render behavior.
- [Slider design contract](../components/slider.md) retains exact MD3/AndroidX sources and adaptations.
  Material's live accessibility page returned JavaScript-only content; new Figma parity was not verified.

MUI features outside the existing component contract (inverted/absent track, arbitrary thumb counts,
mark-only snapping, theme system/classes/sx and MUI's value-label wrapper API) are not introduced.
The value pill is a sibling of the native input inside the thumb, and label display follows the
existing Material 3 press/focus contract rather than MUI hover behavior.

Verification inventory: `test-results/ui-review/all-slots-2026-12-02/slider/initial-invariants.md`.
Colocated source type tests cover own-prop exclusion, callback inference and all slot names. Node
regressions cover rendered anatomy, resolved identities, form/disabled semantics and labeling;
the Slider Slots Storybook browser regression covers registered-input keyboard updates, external
form entries, owner-state updates and ref cleanup. Aggregate package/browser/image/motion and
independent QA checks are coordinated by the parent; unexecuted checks remain UNVERIFIED.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `sliderClasses` from the component's public entry or the package root.

| Key          | Stable class             | Target and purpose                                                                                                                                                                            |
| ------------ | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`       | `md3e-Slider-root`       | Base UI group wrapper. SliderOwnerState contains resolved variant, size, orientation, disabled, bounds, increments, marks, current values, active thumb index, dragging and value-label mode. |
| `rail`       | `md3e-Slider-rail`       | Each inactive split-track segment; adds index, part, percentage from/to and active. Standard has one, centered/range have two.                                                                |
| `track`      | `md3e-Slider-track`      | Selected split-track segment; same segment state as rail.                                                                                                                                     |
| `thumb`      | `md3e-Slider-thumb`      | Each Base UI thumb target; adds index, scalar value, active, focused and label open.                                                                                                          |
| `input`      | `md3e-Slider-input`      | Each registered native range input inside its thumb; same state as thumb.                                                                                                                     |
| `mark`       | `md3e-Slider-mark`       | Step/custom stop dots and Material endpoint dots; adds index, value, active.                                                                                                                  |
| `markLabel`  | `md3e-Slider-markLabel`  | Each supplied mark's decorative label; adds that mark's index, value, active.                                                                                                                 |
| `valueLabel` | `md3e-Slider-valueLabel` | Each thumb's formatted value pill, mounted when display is auto/on; same state as thumb.                                                                                                      |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
