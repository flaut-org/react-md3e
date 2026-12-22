# Radio and RadioGroup

`RadioGroup` manages a single selection among its `Radio` children. Both use Base UI form controls.
[List](list.md) shares the radio indicator but keeps listbox semantics and keyboard behavior.

See [Radio slots](../slots/radio.md) and [RadioGroup slots](../slots/radio-group.md).
Use `slotProps.root` for the visible control and `slotProps.input.id` on Radio for an external label.

```tsx
'use client';

import { useState } from 'react';
import { Radio } from '@flaut-travel/react-md3e/radio';
import { RadioGroup } from '@flaut-travel/react-md3e/radio-group';

export function Cabin() {
  const [value, setValue] = useState('economy');

  return (
    <RadioGroup
      name="cabin"
      value={value}
      onChange={(_event, next) => setValue(next)}
      slotProps={{
        root: {
          'aria-label': 'Cabin',
        },
      }}
    >
      <label>
        <Radio value="economy" /> Economy
      </label>
      <label>
        <Radio value="business" /> Business
      </label>
    </RadioGroup>
  );
}
```

| RadioGroup prop              | Contract                                                                     |
| ---------------------------- | ---------------------------------------------------------------------------- |
| `value`, `defaultValue`      | Controlled string or null (nothing selected) / initial uncontrolled string   |
| `onChange(event, value)`     | Native Event and selected string; event.preventDefault() cancels the change  |
| `name`, `form`, `required`   | Shared native form field name/association and required validation            |
| `disabled`, `readOnly`       | Group restrictions apply to all descendant radios                            |
| `row`                        | Horizontal wrapping layout; default is vertical                              |
| `slotProps.root.dir`         | Explicit ltr/rtl synchronizes layout and Base UI horizontal arrow navigation |
| `children`, `slotProps.root` | Visible div root; provide aria-label or aria-labelledby                      |

| Radio prop                             | Contract                                                                     |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| `value`                                | Required string, unique within its RadioGroup                                |
| `disabled`, `readOnly`, `required`     | Per-control restrictions, in addition to group restrictions                  |
| `error`                                | Error role and aria-invalid; associate supporting text with aria-describedby |
| `disableRipple`                        | Suppress press ink while retaining focus feedback                            |
| `slotProps.root.ref`, `inputRef`       | Visible HTMLSpanElement / native HTMLInputElement                            |
| `slotProps.input.id`, `slotProps.root` | Label association / visible control props                                    |

Give each `Radio` a unique string `value` inside its `RadioGroup`. The group's `value` identifies the selected
option. Use `defaultValue` for an initial uncontrolled selection. Only the group accepts `onChange`.
The callback receives a native `Event`, not a `React.ChangeEvent`. An uncanceled
[native form reset](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form)
restores the initial uncontrolled `defaultValue` (no selection if omitted), including native checkedness,
validation and the group's Tab entry, without firing `onChange`. Controlled selection stays with the
consumer; update `value` in the form's `onReset` to change it.

Label each Radio and name the group separately. Wrap each control in a `label`, match `htmlFor`
to `slotProps.input.id`, or set `aria-label` or `aria-labelledby` on the root slot. Base UI resolves
wrapping labels during hydration. For a name in the initial server HTML, use an explicit ARIA label.

The group has one Tab stop. Tab and Shift+Tab enter at the checked, enabled radio. Arrow keys select
and focus the next enabled option. A read-only radio can receive focus without changing the selection.
When you leave and return, focus goes back to the checked radio. Space selects an editable option
without clearing the current choice. In contrast, List arrows only move focus. Base UI's hidden
radio inputs provide native validation. `FormData` includes the selected enabled value under the
group name.

The ring is 20px with a 10px dot, within a 40px state layer and a 48px hit target. Colors inherit
primary, onSurfaceVariant, secondary focus and disabled onSurface at 38%. Error uses the theme error
role. Compiled hover/press layers, focus, dot transitions, ripple geometry CSS, reduced motion and
system forced colors follow the same control presentation as Checkbox. No theme context or runtime
CSS rule insertion is needed. Radio/RadioGroup hydrate for interaction; server HTML is already styled.

Components/Radio and Components/RadioGroup stories include controlled, disabled, readOnly, horizontal
and RTL examples. `/selection-controls` adds form values/validation, forwarded refs, server-created
light/dark themes and nested image/avatar examples. Colocated browser tests cover arrow selection,
skipping, group restrictions, one tab stop, RTL, ripple opt-outs through reduced motion, accessible
names, Storybook, pre-hydration and streaming output. Checkbox's form test also submits RadioGroup.

## References

- [Material radio button specifications](https://m3.material.io/components/radio-button/specs).
- [AndroidX RadioButtonTokens.kt, revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/RadioButtonTokens.kt),
  v0_117 from the captured List reference; independently adapted to CSS, without implementation copying.
- [Base UI Radio Group](https://base-ui.com/react/components/radio-group), documentation and version 1.9.0 source read on 2026-11-15. Figma parity is not claimed.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Radio

Export: `radioClasses`. [Authoritative slot and class contract](../slots/radio.md).

| Key         | Stable class           | Target, state or fallback                                                 |
| ----------- | ---------------------- | ------------------------------------------------------------------------- |
| `root`      | `md3e-Radio-root`      | Visible `slots.root` radio control.                                       |
| `indicator` | `md3e-Radio-indicator` | Decorative ring/dot `slots.indicator`; the dot is its CSS pseudo-element. |
| `ripple`    | `md3e-Radio-ripple`    | Decorative `slots.ripple` press-feedback surface.                         |
| `checked`   | `md3e-Radio-checked`   | Root when Base UI reports the group's actual checked item.                |
| `disabled`  | `md3e-Radio-disabled`  | Root when Base UI reports effective disabled, including group context.    |
| `readOnly`  | `md3e-Radio-readOnly`  | Root when Base UI reports effective readOnly, including group context.    |
| `error`     | `md3e-Radio-error`     | Root when the own `error` prop is true.                                   |

Export: `radioTokens`.

| Key                        | CSS custom property                           | Target, state or fallback                                                                       |
| -------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `touchTargetSize`          | `--md-comp-radio-touch-target-size`           | `touch-target-size` — Both root dimensions; `48px`.                                             |
| `stateLayerInset`          | `--md-comp-radio-state-layer-inset`           | `state-layer-inset` — Shared state-layer/ripple inset; `4px` (40px at default target).          |
| `indicatorSize`            | `--md-comp-radio-indicator-size`              | `indicator-size` — Both circular ring dimensions; `20px`.                                       |
| `indicatorOutlineWidth`    | `--md-comp-radio-indicator-outline-width`     | `indicator-outline-width` — Ring outline width; `2px`.                                          |
| `dotSize`                  | `--md-comp-radio-dot-size`                    | `dot-size` — Both selected-dot dimensions; `10px`.                                              |
| `indicatorColor`           | `--md-comp-radio-indicator-color`             | `indicator-color` — General ring/dot color; resting ring `onSurfaceVariant`.                    |
| `selectedIndicatorColor`   | `--md-comp-radio-selected-indicator-color`    | `selected-indicator-color` — Selected ring/dot; general indicator color, then `primary`.        |
| `errorIndicatorColor`      | `--md-comp-radio-error-indicator-color`       | `error-indicator-color` — Error ring/dot; general indicator color, then `error`.                |
| `disabledIndicatorColor`   | `--md-comp-radio-disabled-indicator-color`    | `disabled-indicator-color` — Disabled ring/dot; general indicator color, then onSurface at 38%. |
| `stateLayerColor`          | `--md-comp-radio-state-layer-color`           | `state-layer-color` — General root/ripple/hover color; resting `onSurface`.                     |
| `selectedStateLayerColor`  | `--md-comp-radio-selected-state-layer-color`  | `selected-state-layer-color` — Selected state layer; general state-layer color, then `primary`. |
| `errorStateLayerColor`     | `--md-comp-radio-error-state-layer-color`     | `error-state-layer-color` — Error state layer; general state-layer color, then `error`.         |
| `hoverStateLayerOpacity`   | `--md-comp-radio-hover-state-layer-opacity`   | `hover-state-layer-opacity` — Enabled hover overlay; `0.08`.                                    |
| `pressedStateLayerOpacity` | `--md-comp-radio-pressed-state-layer-opacity` | `pressed-state-layer-opacity` — Enabled fallback press overlay; `0.1`.                          |
| `focusOutlineColor`        | `--md-comp-radio-focus-outline-color`         | `focus-outline-color` — Keyboard outline; `secondary`.                                          |
| `focusOutlineWidth`        | `--md-comp-radio-focus-outline-width`         | `focus-outline-width` — Keyboard outline width; `3px`.                                          |
| `focusOutlineOffset`       | `--md-comp-radio-focus-outline-offset`        | `focus-outline-offset` — Keyboard outline offset; `-3px`.                                       |

### RadioGroup

Export: `radioGroupClasses`. [Authoritative slot and class contract](../slots/radio-group.md).

| Key    | Stable class           | Target, state or fallback                                                             |
| ------ | ---------------------- | ------------------------------------------------------------------------------------- |
| `root` | `md3e-RadioGroup-root` | Actual Base UI group container, including forwarding and registered replacement roots |
| `row`  | `md3e-RadioGroup-row`  | The same native root only when `row` is true; selects horizontal layout with wrapping |

Export: `radioGroupTokens`.

| Key   | CSS custom property         | Target, state or fallback                                                |
| ----- | --------------------------- | ------------------------------------------------------------------------ |
| `gap` | `--md-comp-radio-group-gap` | Root `gap`, falling back to `8px` for vertical, row and wrapped row gaps |

<!-- customization-contract:end -->
