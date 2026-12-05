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
control, visible field label, handle line, stop container and inset icon have stable styling classes
but remain owner-rendered anatomy rather than replacement slots.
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
tokens and stable semantic classes. Import `sliderClasses`, `SliderClassKey`, `sliderTokens` and
`SliderTokenKey` from the component's public entry or the package root. Classes are mounted on the
actual native parts, including forwarding slot replacements; class/token maps are readonly literals.

| Key                                                                        | Stable class                   | Target and purpose                                                                                                                                                                            |
| -------------------------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`                                                                     | `md3e-Slider-root`             | Base UI group wrapper. SliderOwnerState contains resolved variant, size, orientation, disabled, bounds, increments, marks, current values, active thumb index, dragging and value-label mode. |
| `rail`                                                                     | `md3e-Slider-rail`             | Each inactive split-track segment; adds index, part, percentage from/to and active. Standard has one, centered/range have two.                                                                |
| `track`                                                                    | `md3e-Slider-track`            | Selected split-track segment; same segment state as rail.                                                                                                                                     |
| `thumb`                                                                    | `md3e-Slider-thumb`            | Each Base UI thumb target; adds index, scalar value, active, focused and label open.                                                                                                          |
| `input`                                                                    | `md3e-Slider-input`            | Each registered native range input inside its thumb; same state as thumb.                                                                                                                     |
| `mark`                                                                     | `md3e-Slider-mark`             | Step/custom stop dots and Material endpoint dots; adds index, value, active.                                                                                                                  |
| `markLabel`                                                                | `md3e-Slider-markLabel`        | Each supplied mark's decorative label; adds that mark's index, value, active.                                                                                                                 |
| `valueLabel`                                                               | `md3e-Slider-valueLabel`       | Each thumb's formatted value pill, mounted when display is auto/on; same state as thumb.                                                                                                      |
| `label`                                                                    | `md3e-Slider-label`            | Owned visible field label, when `label` is supplied.                                                                                                                                          |
| `control`                                                                  | `md3e-Slider-control`          | Native Base UI pointer/keyboard control containing the track and thumb targets.                                                                                                               |
| `trackContainer`                                                           | `md3e-Slider-trackContainer`   | Shared absolute canvas containing all visible track segments and mark labels.                                                                                                                 |
| `stops`                                                                    | `md3e-Slider-stops`            | Clipped stop-dot container inside each rail/track segment.                                                                                                                                    |
| `handle`                                                                   | `md3e-Slider-handle`           | Visible handle line inside each thumb target.                                                                                                                                                 |
| `insetIcon`                                                                | `md3e-Slider-insetIcon`        | Active and inactive copies of the optional decorative icon.                                                                                                                                   |
| `markLabelContent`                                                         | `md3e-Slider-markLabelContent` | Owned text span inside each supplied mark label.                                                                                                                                              |
| `standard`, `centered`, `range`                                            | `md3e-Slider-<key>`            | Root matching the resolved `variant`.                                                                                                                                                         |
| `sizeExtraSmall`, `sizeSmall`, `sizeMedium`, `sizeLarge`, `sizeExtraLarge` | `md3e-Slider-<key>`            | Root matching the resolved `size`.                                                                                                                                                            |
| `horizontal`, `vertical`                                                   | `md3e-Slider-<key>`            | Root matching the resolved orientation.                                                                                                                                                       |
| `disabled`                                                                 | `md3e-Slider-disabled`         | Root when the primitive reports disabled. Native input and Base UI disabled attributes remain authoritative.                                                                                  |
| `marked`                                                                   | `md3e-Slider-marked`           | Root when at least one resolved mark has a label.                                                                                                                                             |
| `rtl`                                                                      | `md3e-Slider-rtl`              | Root when the existing direction resolver reports RTL, including `slotProps.root.dir`.                                                                                                        |

Focus, dragging, active segments/stops, current thumb and value-label presence remain CSS/native or
Base UI-owned state inputs, not independently mirrored class state. Inset-icon `svg` sizing applies
to consumer-projected SVG content, not to an owned structural part.

### Component tokens

All names below have the prefix `--md-comp-slider-`; the map keys identify the complete exported
names. Tokens are read where consumed, never declared as public defaults by the library. Each read
tries its public controls first, then their matching private composition defaults, then the exact
previous system/literal default. An ancestor override therefore survives component composition.
Unavailable-state controls take precedence over the ordinary color controls.

| Key                         | CSS suffix                     | Fallback and scope                                                                                                                                            |
| --------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trackSize`                 | `track-size`                   | Root-coupled thickness, 16/24/40/56/96px for extraSmall/small/medium/large/extraLarge; applies in both orientations.                                          |
| `handleSize`                | `handle-size`                  | Root-coupled handle length, 44/44/52/68/108px by size; also controls target cross-size, value/mark-label placement and field-label clearance.                 |
| `targetSize`                | `target-size`                  | 48px. Shared native target/control minimum, root end space and thumb centering; keep at least 48px for accessible targets.                                    |
| `trackShape`                | `track-shape`                  | Outer track corners use system small/medium/large/extra-large (8/12/16/28px); inner handle-facing corners remain fixed 2px.                                   |
| `handleThickness`           | `handle-thickness`             | 4px resting handle, both orientations. The track gap includes half this thickness.                                                                            |
| `activeHandleThickness`     | `active-handle-thickness`      | 2px focused/pressed handle, both orientations. Native focus and existing primitive state select it.                                                           |
| `handleGap`                 | `handle-gap`                   | 6px clearance from the resting handle edge to split track ends; coupled to resting thickness.                                                                 |
| `markSize`                  | `mark-size`                    | 4px stop-dot width/height; centering uses the same effective size.                                                                                            |
| `activeColor`               | `active-color`                 | System primary for active track and, absent `handleColor`, handle.                                                                                            |
| `inactiveColor`             | `inactive-color`               | System secondaryContainer for inactive segments.                                                                                                              |
| `activeMarkColor`           | `active-mark-color`            | System onPrimary for active stop dots.                                                                                                                        |
| `inactiveMarkColor`         | `inactive-mark-color`          | System onSecondaryContainer for inactive stop dots.                                                                                                           |
| `handleColor`               | `handle-color`                 | `activeColor`, then system primary.                                                                                                                           |
| `disabledActiveColor`       | `disabled-active-color`        | `activeColor`, then 38% system onSurface for disabled active segments and handle.                                                                             |
| `disabledInactiveColor`     | `disabled-inactive-color`      | `inactiveColor`, then 12% system onSurface for disabled inactive segments.                                                                                    |
| `disabledActiveMarkColor`   | `disabled-active-mark-color`   | `activeMarkColor`, then system inverseOnSurface.                                                                                                              |
| `disabledInactiveMarkColor` | `disabled-inactive-mark-color` | `inactiveMarkColor`, then system onSurface.                                                                                                                   |
| `disabledHandleColor`       | `disabled-handle-color`        | `disabledActiveColor`, `handleColor`, `activeColor`, then 38% system onSurface.                                                                               |
| `labelColor`                | `label-color`                  | System onSurface for the owned visible field label.                                                                                                           |
| `labelGap`                  | `label-gap`                    | 8px compact field-label gap and readable clearance above a horizontal value pill.                                                                             |
| `markLabelColor`            | `mark-label-color`             | System onSurfaceVariant for decorative mark labels.                                                                                                           |
| `valueLabelContainerColor`  | `value-label-container-color`  | System inverseSurface for the value pill.                                                                                                                     |
| `valueLabelColor`           | `value-label-color`            | System inverseOnSurface for value-pill text.                                                                                                                  |
| `valueLabelFontFamily`      | `value-label-font-family`      | System labelLarge font family.                                                                                                                                |
| `valueLabelFontSize`        | `value-label-font-size`        | System labelLarge font size.                                                                                                                                  |
| `valueLabelLineHeight`      | `value-label-line-height`      | System labelLarge line-height; shared with the horizontal field-label clearance calculation.                                                                  |
| `valueLabelFontWeight`      | `value-label-font-weight`      | System labelLarge font weight.                                                                                                                                |
| `valueLabelLetterSpacing`   | `value-label-letter-spacing`   | System labelLarge letter spacing.                                                                                                                             |
| `valueLabelMinBlockSize`    | `value-label-min-block-size`   | 44px minimum pill height; shared with clearance. The inline minimum remains 48px.                                                                             |
| `valueLabelPaddingBlock`    | `value-label-padding-block`    | 8px per block edge, a single CSS length; shared with clearance.                                                                                               |
| `valueLabelPaddingInline`   | `value-label-padding-inline`   | 12px per inline edge.                                                                                                                                         |
| `valueLabelOffset`          | `value-label-offset`           | 12px from the handle end to the pill, both orientations; shared with horizontal clearance. The scale-origin offset remains 6px beyond the pill's facing edge. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
All parts are physical descendants of the root; there is no portal boundary. Set coupled dimension
and value-label typography tokens on the root or an ancestor so reservation and visible content
resolve the same values. Slot-only value-label token/CSS changes cannot resize a sibling field
label's reservation, and remain the application's responsibility. Forced colors retain system
contrast instead of ordinary color overrides. Size/icon container-query thresholds and animation
samples stay implementation details, not independent geometry tokens.
<!-- customization-contract:end -->
