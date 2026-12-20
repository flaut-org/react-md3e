# Slider

`Slider` selects one value or a range. The standard and centered variants use one handle.
The range variant uses two. Import Slider and its types from the package root or `/slider`.
Component imports load the compiled CSS.

```tsx
import { Slider } from '@flaut-travel/react-md3e/slider';

<Slider label="Volume" defaultValue={40} step={5} marks valueLabelDisplay="auto" />;
```

You can render this example in a Server Component. For a controlled range, keep state, event handlers,
and formatting functions in a Client Component:

```tsx
'use client';

import { useState } from 'react';
import { Slider } from '@flaut-travel/react-md3e/slider';

export function PriceRange() {
  const [price, setPrice] = useState<[number, number]>([20, 80]);

  return (
    <Slider
      label="Price range"
      variant="range"
      value={price}
      onChange={(_event, next) => setPrice(next)}
      getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
    />
  );
}
```

## Values and interaction

`variant="standard"` is the default and fills the track from min to the selected scalar value.
`centered` fills from the midpoint of min/max to a scalar value on either side. Its initial value
defaults to the midpoint; use a symmetric negative/positive range when the midpoint represents zero.
`range` uses exactly two values, defaults to [min,max], and fills between its two handles.
Range inputs accept a readonly pair; change callbacks receive a mutable [number,number] pair.

Use `value` for controlled state or `defaultValue` for initial state. The defaults are
`min={0}`, `max={100}`, `step={1}`, and `shiftStep={10}`. Bounds and their difference must be finite,
and `max` must exceed `min`. Both increments must be positive and finite. Base UI clamps values
to the bounds and sorts range values. Choose initial values on the step grid.

Range handles cannot cross. `minStepsBetweenValues` sets their minimum separation in steps.
It defaults to 0 and must fit the bounds and initial selection.

`onChange(event,value,activeThumb)` runs during pointer movement, track selection and keyboard input.
Returning false or newly preventing that event cancels the change. `onChangeCommitted(event,value)`
runs when an accepted change commits: after releasing a pointer, or for a keyboard/input change.
Canceled or unchanged interactions do not commit. These callbacks expose native DOM events rather
than Base UI event details; the commit event is not necessarily an input change event.

Tab visits each native range input in document order. Arrows change by step, Shift+Arrows and Page
Up/Down use shiftStep, and Home/End select the allowed extremes. RTL reverses horizontal arrows and
pointer mapping; vertical sliders increase upward. A track press selects the closest handle and
dragging updates immediately. Keyboard large-step bindings follow the Base UI/MUI web convention
instead of Material's Space+Arrow platform binding.

## Presentation

| `size`                 | Track thickness | Handle length | Outer track corner |
| ---------------------- | --------------- | ------------- | ------------------ |
| `extraSmall` (default) | 16px            | 44px          | small / 8px        |
| `small`                | 24px            | 44px          | small / 8px        |
| `medium`               | 40px            | 52px          | medium / 12px      |
| `large`                | 56px            | 68px          | large / 16px       |
| `extraLarge`           | 96px            | 108px         | extraLarge / 28px  |

The handle is 4px thick, narrowing to 2px on focus/press; each target is at least 48×48px. Separate
track segments leave a minimum 6px gap beside the handle and use fixed 2px inner corners, including
at min/max. Only container-facing edges use the outer corner token; moving a handle to a bound does
not change or animate its track corner. End stop dots
identify the inactive track's bounds. Colors are primary/onPrimary for active track/stops and
secondaryContainer/onSecondaryContainer for inactive track/stops. Disabled active content uses
38% onSurface and the inactive track 12%, without fading the whole component.

`orientation` is horizontal (default) or vertical. Horizontal sliders fill their container, including
24px target space at each end; vertical sliders default to 240px and accept a CSS height through
`slotProps.root.style`/className. Material recommends horizontal range sliders to reduce cognitive load.
Native div attributes, style, className and ref belong in `slotProps.root`. Existing native parts
are customizable through the [slot API](../slots/slider.md); Base UI primitives remain private.

`marks` is false by default, true for every step, or an array of `{ value, label? }` entries. Custom
marks are visual references; step still controls snapping. Avoid crowded stop scales. Automatic
and custom marks are limited to 1001 positions; use a sparse array for fine-grained values. Custom
values must be finite and within min/max; duplicate values are deduplicated. Mark labels are
decorative and do not replace the slider's accessible name.

`valueLabelDisplay` is off by default, auto during a pointer press/drag or keyboard focus, or on for persistent
labels. Auto shows one range label at a time; on intentionally allows both. The label has a 48×44px
minimum pill and inverseSurface/inverseOnSurface colors. `valueLabelFormat(value,index)` customizes
its content. `locale` (default en-US) and `format` provide deterministic Intl.NumberFormat output.
Use getAriaValueText(value,index) to customize the spoken value independently of visible JSX.

Horizontal sliders with an owned visible `label` reserve the value pill's full block space between
that label and the control in auto/on modes. The reservation includes the 44px minimum or a larger
themed label line-height plus padding, so the pill cannot cover its own label. Auto reserves the
same space while hidden; focusing the control does not shift its layout. Off mode and vertical
side pills retain their existing layout. Consumer-authored value-label geometry remains the
application's responsibility.

An optional decorative `icon` is supported only by standard medium/large/extraLarge sliders, with
24/24/32px sizes. CSS container queries move it to the inactive segment when the active segment is
too short. No application icon catalog or JavaScript layout observer is added.

## Accessibility, forms and rendering

Supply `label`, `getAriaLabel`, or a name through `slotProps.root` using `aria-label` or
`aria-labelledby`. A range requires `getAriaLabel` to distinguish the two handles.
Visible labels and native range inputs are associated before hydration. The inputs provide slider
roles, values, orientation, and focus. `inputRef` points to the first input. A disabled slider
retains its selected appearance but cannot receive input or submit values.

Set `name` and optionally `form` on Slider to submit native inputs, including to an external form.
A range submits two entries under the same name. Read them with `formData.getAll(name)`. Reset
controlled values in `onReset`. Remount uncontrolled sliders to restore `defaultValue`.
Slider has no separate hidden inputs or required-field validation.

Base UI Slider handles pointer, touch, and keyboard input, focus, native values, and commits.
Compiled CSS respects inherited direction before hydration. JavaScript supplies geometry and
formats labels. Handle size and label
transforms use fast spatial springs; colors use fast effects. Pointer positions update
directly. Reduced motion disables finite motion. Forced colors retain track outlines, handles,
stop dots and keyboard focus using system colors. ThemeProvider stays an RSC-compatible CSS scope.

Automatic value indicators use native focus and Base UI's dragging state as well as its active
index, so pressing the same focused handle again reopens its label without requiring a value change.
They scale from a point 6px beyond the handle-facing edge (bottom center for horizontal sliders,
the corresponding side for vertical sliders). A registered CSS number keeps scale within 0–1
without mirroring at a spring overshoot. A native CSSAnimation plays the extracted scale keyframes
forward on open and backward on close, retaining the current playhead when interrupted. The label
stays present until the reverse animation finishes. Reduced motion removes this animation and
settles immediately, including when the preference changes during interaction. JavaScript only
controls playback and presence; no animation timer, spring solver or runtime stylesheet is added.

## Value-indicator video analysis

The [Google reference video](https://firebasestorage.googleapis.com/v0/b/design-spec/o/projects%2Fgoogle-material-3%2Fimages%2Flx2tddmn-GM3-Components-Sliders-4-1-v01.mp4?alt=media)
was decoded frame by frame in Chromium: 599 frames at 60fps, 656×600px, 9.9833 seconds.
SHA-256: `473d6a9ffa151bb2a0dd94d5796398cd666475dd903a0209ac4fe77524c5f185`.

| Frame | Time   | Dark indicator bounds in source pixels |
| ----- | ------ | -------------------------------------- |
| 98    | 1.633s | Absent                                 |
| 99    | 1.650s | x=340, y=253, 6×3                      |
| 102   | 1.700s | x=308, y=187, 70×63                    |
| 115   | 1.917s | x=295, y=159, 96×88                    |
| 255   | 4.250s | x=504, y=181, 74×69 during close       |
| 262   | 4.367s | x=540, y=257, 1×1 before disappearing  |
| 263   | 4.383s | Absent                                 |

The opening center stays at x≈343 while the bottom moves upward from ≈256 to ≈247; closing moves
back toward the handle. Measurements use a dark-fill threshold and have pixel/antialiasing tolerance.
The 96×88px settled pill corresponds to the 48×44 CSS-pixel indicator. Its anchor informed the 6px
offset beyond the bottom edge. Geometry and the enter/exit lifecycle follow the reference; easing
and duration still inherit the library's selected theme springs rather than reproducing a fixed
video timeline or claiming pixel-perfect parity.

## Sources and verification

Read on 2026-11-19:

- Official rendered [overview](https://m3.material.io/components/sliders/overview),
  [specs](https://m3.material.io/components/sliders/specs),
  [guidelines](https://m3.material.io/components/sliders/guidelines) and
  [accessibility](https://m3.material.io/components/sliders/accessibility). Living references supply
  the three variants, five sizes, inset-icon restrictions and interaction guidance.
- AndroidX [SliderTokens.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SliderTokens.kt),
  version v2_3_5, and [Slider.kt](https://github.com/androidx/androidx/blob/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Slider.kt).
  Numerical/color roles inform XS geometry, handle gaps, inner corners, disabled states and value
  indicators. Larger dimensions come from the official rendered size table.
- [M3E Slider](https://matraic.github.io/m3e/#/components/slider.html), inspected through
  [SliderElement.ts](https://github.com/matraic/m3e/blob/f5bf147ce86c68ee7f8aec15767042a907028a22/packages/web/src/slider/SliderElement.ts)
  and [SliderThumbElement.ts](https://github.com/matraic/m3e/blob/f5bf147ce86c68ee7f8aec15767042a907028a22/packages/web/src/slider/SliderThumbElement.ts).
  Split tracks, handle feedback, value pills, ticks and vertical layout informed this independent
  React/CSS implementation. No upstream implementation or icon asset was copied.
- [Base UI Slider](https://base-ui.com/react/components/slider), version 1.9.0 source/types;
  MUI-style value, callback, marks, shiftStep and value-label prop conventions are adapted without
  a MUI dependency. Google's [Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit)
  was not accessible for node inspection; Figma parity is not claimed.

Web adaptations include CSS pixels for dp, equal cross-axis targets, clipped CSS track segments,
CSS container-query icon placement, native range inputs and the shared precomputed spring curves.
The library does not claim platform haptics, velocity-preserving springs or pixel-perfect parity.

Storybook Components/Slider and the Next `/sliders` fixture demonstrate all variants and sizes.
Colocated type, Node and browser checks cover values, validation, forms, controlled state, change
vetoes, pointer/touch, keyboard, RTL, labels, extracted CSS, RSC/streaming and accessibility preferences.
Browser verification is Chromium.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Slider

Export: `sliderClasses`. [Authoritative slot and class contract](../slots/slider.md).

| Key                | Stable class                   | Target, state or fallback                                                                                                                                                                     |
| ------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Slider-root`             | Base UI group wrapper. SliderOwnerState contains resolved variant, size, orientation, disabled, bounds, increments, marks, current values, active thumb index, dragging and value-label mode. |
| `rail`             | `md3e-Slider-rail`             | Each inactive split-track segment; adds index, part, percentage from/to and active. Standard has one, centered/range have two.                                                                |
| `track`            | `md3e-Slider-track`            | Selected split-track segment; same segment state as rail.                                                                                                                                     |
| `thumb`            | `md3e-Slider-thumb`            | Each Base UI thumb target; adds index, scalar value, active, focused and label open.                                                                                                          |
| `input`            | `md3e-Slider-input`            | Each registered native range input inside its thumb; same state as thumb.                                                                                                                     |
| `mark`             | `md3e-Slider-mark`             | Step/custom stop dots and Material endpoint dots; adds index, value, active.                                                                                                                  |
| `markLabel`        | `md3e-Slider-markLabel`        | Each supplied mark's decorative label; adds that mark's index, value, active.                                                                                                                 |
| `valueLabel`       | `md3e-Slider-valueLabel`       | Each thumb's formatted value pill, mounted when display is auto/on; same state as thumb.                                                                                                      |
| `label`            | `md3e-Slider-label`            | Owned visible field label, when `label` is supplied.                                                                                                                                          |
| `control`          | `md3e-Slider-control`          | Native Base UI pointer/keyboard control containing the track and thumb targets.                                                                                                               |
| `trackContainer`   | `md3e-Slider-trackContainer`   | Shared absolute canvas containing all visible track segments and mark labels.                                                                                                                 |
| `stops`            | `md3e-Slider-stops`            | Clipped stop-dot container inside each rail/track segment.                                                                                                                                    |
| `handle`           | `md3e-Slider-handle`           | Visible handle line inside each thumb target.                                                                                                                                                 |
| `insetIcon`        | `md3e-Slider-insetIcon`        | Active and inactive copies of the optional decorative icon.                                                                                                                                   |
| `markLabelContent` | `md3e-Slider-markLabelContent` | Owned text span inside each supplied mark label.                                                                                                                                              |
| `standard`         | `md3e-Slider-standard`         | `md3e-Slider-<key>` — Root matching the resolved `variant`.                                                                                                                                   |
| `centered`         | `md3e-Slider-centered`         | `md3e-Slider-<key>` — Root matching the resolved `variant`.                                                                                                                                   |
| `range`            | `md3e-Slider-range`            | `md3e-Slider-<key>` — Root matching the resolved `variant`.                                                                                                                                   |
| `sizeExtraSmall`   | `md3e-Slider-sizeExtraSmall`   | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeSmall`        | `md3e-Slider-sizeSmall`        | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeMedium`       | `md3e-Slider-sizeMedium`       | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeLarge`        | `md3e-Slider-sizeLarge`        | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `sizeExtraLarge`   | `md3e-Slider-sizeExtraLarge`   | `md3e-Slider-<key>` — Root matching the resolved `size`.                                                                                                                                      |
| `horizontal`       | `md3e-Slider-horizontal`       | `md3e-Slider-<key>` — Root matching the resolved orientation.                                                                                                                                 |
| `vertical`         | `md3e-Slider-vertical`         | `md3e-Slider-<key>` — Root matching the resolved orientation.                                                                                                                                 |
| `disabled`         | `md3e-Slider-disabled`         | Root when the primitive reports disabled. Native input and Base UI disabled attributes remain authoritative.                                                                                  |
| `marked`           | `md3e-Slider-marked`           | Root when at least one resolved mark has a label.                                                                                                                                             |
| `rtl`              | `md3e-Slider-rtl`              | Root when the existing direction resolver reports RTL, including `slotProps.root.dir`.                                                                                                        |

Export: `sliderTokens`.

| Key                         | CSS custom property                             | Target, state or fallback                                                                                                                                                            |
| --------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `trackSize`                 | `--md-comp-slider-track-size`                   | `track-size` — Root-coupled thickness, 16/24/40/56/96px for extraSmall/small/medium/large/extraLarge; applies in both orientations.                                                  |
| `handleSize`                | `--md-comp-slider-handle-size`                  | `handle-size` — Root-coupled handle length, 44/44/52/68/108px by size; also controls target cross-size, value/mark-label placement and field-label clearance.                        |
| `targetSize`                | `--md-comp-slider-target-size`                  | `target-size` — 48px. Shared native target/control minimum, root end space and thumb centering; keep at least 48px for accessible targets.                                           |
| `trackShape`                | `--md-comp-slider-track-shape`                  | `track-shape` — Outer track corners use system small/medium/large/extra-large (8/12/16/28px); inner handle-facing corners remain fixed 2px.                                          |
| `handleThickness`           | `--md-comp-slider-handle-thickness`             | `handle-thickness` — 4px resting handle, both orientations. The track gap includes half this thickness.                                                                              |
| `activeHandleThickness`     | `--md-comp-slider-active-handle-thickness`      | `active-handle-thickness` — 2px focused/pressed handle, both orientations. Native focus and existing primitive state select it.                                                      |
| `handleGap`                 | `--md-comp-slider-handle-gap`                   | `handle-gap` — 6px clearance from the resting handle edge to split track ends; coupled to resting thickness.                                                                         |
| `markSize`                  | `--md-comp-slider-mark-size`                    | `mark-size` — 4px stop-dot width/height; centering uses the same effective size.                                                                                                     |
| `activeColor`               | `--md-comp-slider-active-color`                 | `active-color` — System primary for active track and, absent `handleColor`, handle.                                                                                                  |
| `inactiveColor`             | `--md-comp-slider-inactive-color`               | `inactive-color` — System secondaryContainer for inactive segments.                                                                                                                  |
| `activeMarkColor`           | `--md-comp-slider-active-mark-color`            | `active-mark-color` — System onPrimary for active stop dots.                                                                                                                         |
| `inactiveMarkColor`         | `--md-comp-slider-inactive-mark-color`          | `inactive-mark-color` — System onSecondaryContainer for inactive stop dots.                                                                                                          |
| `handleColor`               | `--md-comp-slider-handle-color`                 | `handle-color` — `activeColor`, then system primary.                                                                                                                                 |
| `disabledActiveColor`       | `--md-comp-slider-disabled-active-color`        | `disabled-active-color` — `activeColor`, then 38% system onSurface for disabled active segments and handle.                                                                          |
| `disabledInactiveColor`     | `--md-comp-slider-disabled-inactive-color`      | `disabled-inactive-color` — `inactiveColor`, then 12% system onSurface for disabled inactive segments.                                                                               |
| `disabledActiveMarkColor`   | `--md-comp-slider-disabled-active-mark-color`   | `disabled-active-mark-color` — `activeMarkColor`, then system inverseOnSurface.                                                                                                      |
| `disabledInactiveMarkColor` | `--md-comp-slider-disabled-inactive-mark-color` | `disabled-inactive-mark-color` — `inactiveMarkColor`, then system onSurface.                                                                                                         |
| `disabledHandleColor`       | `--md-comp-slider-disabled-handle-color`        | `disabled-handle-color` — `disabledActiveColor`, `handleColor`, `activeColor`, then 38% system onSurface.                                                                            |
| `labelColor`                | `--md-comp-slider-label-color`                  | `label-color` — System onSurface for the owned visible field label.                                                                                                                  |
| `labelGap`                  | `--md-comp-slider-label-gap`                    | `label-gap` — 8px compact field-label gap and readable clearance above a horizontal value pill.                                                                                      |
| `markLabelColor`            | `--md-comp-slider-mark-label-color`             | `mark-label-color` — System onSurfaceVariant for decorative mark labels.                                                                                                             |
| `valueLabelContainerColor`  | `--md-comp-slider-value-label-container-color`  | `value-label-container-color` — System inverseSurface for the value pill.                                                                                                            |
| `valueLabelColor`           | `--md-comp-slider-value-label-color`            | `value-label-color` — System inverseOnSurface for value-pill text.                                                                                                                   |
| `valueLabelFontFamily`      | `--md-comp-slider-value-label-font-family`      | `value-label-font-family` — System labelLarge font family.                                                                                                                           |
| `valueLabelFontSize`        | `--md-comp-slider-value-label-font-size`        | `value-label-font-size` — System labelLarge font size.                                                                                                                               |
| `valueLabelLineHeight`      | `--md-comp-slider-value-label-line-height`      | `value-label-line-height` — System labelLarge line-height; shared with the horizontal field-label clearance calculation.                                                             |
| `valueLabelFontWeight`      | `--md-comp-slider-value-label-font-weight`      | `value-label-font-weight` — System labelLarge font weight.                                                                                                                           |
| `valueLabelLetterSpacing`   | `--md-comp-slider-value-label-letter-spacing`   | `value-label-letter-spacing` — System labelLarge letter spacing.                                                                                                                     |
| `valueLabelMinBlockSize`    | `--md-comp-slider-value-label-min-block-size`   | `value-label-min-block-size` — 44px minimum pill height; shared with clearance. The inline minimum remains 48px.                                                                     |
| `valueLabelPaddingBlock`    | `--md-comp-slider-value-label-padding-block`    | `value-label-padding-block` — 8px per block edge, a single CSS length; shared with clearance.                                                                                        |
| `valueLabelPaddingInline`   | `--md-comp-slider-value-label-padding-inline`   | `value-label-padding-inline` — 12px per inline edge.                                                                                                                                 |
| `valueLabelOffset`          | `--md-comp-slider-value-label-offset`           | `value-label-offset` — 12px from the handle end to the pill, both orientations; shared with horizontal clearance. The scale-origin offset remains 6px beyond the pill's facing edge. |

<!-- customization-contract:end -->
