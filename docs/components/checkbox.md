# Checkbox

`Checkbox` is a standalone form control built on Base UI Checkbox. A selectable
[ListItem](list.md) shares the indicator but remains one listbox option, without a nested
checkbox or an extra tab stop.

Use [`slotProps.root`](../slots/checkbox.md) for the visible control. Set `slotProps.input.id`
to connect an external label to the native input.

```tsx
'use client';

import { useState } from 'react';
import { Checkbox } from '@flaut-travel/react-md3e/checkbox';

export function TravelUpdates() {
  const [checked, setChecked] = useState(false);

  return (
    <label>
      <Checkbox
        name="updates"
        value="yes"
        checked={checked}
        onChange={(_event, nextChecked) => setChecked(nextChecked)}
      />
      Travel updates
    </label>
  );
}
```

| Prop                                | Contract                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `checked`, `defaultChecked`         | Controlled / initial uncontrolled boolean state                                                                  |
| `onChange(event, checked)`          | Native DOM Event and next boolean; event.preventDefault() vetoes the change                                      |
| `indeterminate`                     | Controlled mixed appearance and aria-checked=mixed; the consumer clears this flag after activation               |
| `disabled`, `readOnly`              | Block changes; readOnly keeps the control focusable                                                              |
| `error`                             | Error/onError colors and aria-invalid; supply an error message via aria-describedby                              |
| `required`, `name`, `value`, `form` | Native hidden input validation, association and successful form values                                           |
| `disableRipple`                     | Suppress press ripple; retain keyboard focus feedback                                                            |
| `slotProps.root.ref`, `inputRef`    | Visible HTMLSpanElement / native HTMLInputElement                                                                |
| `slotProps.input.id`                | Label association with the hidden input; slotProps.root events/style/className/ARIA apply to the visible control |

Wrap the checkbox in a `label`, match `htmlFor` to `slotProps.input.id`, or set `aria-label` or
`aria-labelledby` on `slotProps.root`. Unchecked and disabled fields do not appear in `FormData`.
The mixed state changes the appearance and ARIA state. Only `checked` determines submission. An
uncanceled [native form reset](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form)
restores the initial uncontrolled `defaultChecked` (false if omitted) without firing `onChange`.
Controlled `checked` and `indeterminate` remain consumer-owned; update them in `onReset` if needed.

Unlike MUI's callback, `onChange` receives a native `Event`, not a `React.ChangeEvent`.
Call `event.preventDefault()` to cancel the change. Base UI event details stay private.
Checkbox does not accept legacy color, size, icon, or MD2 variant aliases.

The visual box is 18px with 2px corners/outline; its state layer is 40px inside a 48px interaction
target. Selected colors are primary/onPrimary, unselected outline onSurfaceVariant, and disabled
colors onSurface at 38% with surface for the selected mark. Mixed state uses a horizontal mark.
Focus uses secondary. Hover/press layers, check/mixed drawing and transitions compile to CSS.
The shared ripple hook only handles input coordinates/lifetime; reduced motion disables ripple and
transitions, and forced colors use system colors. Theme roles inherit through CSS in light/dark and
nested scopes, without a theme context.

Checkbox is a client boundary for Base UI behavior and ripple. Server HTML includes the styled
control and native input before hydration. Styling adds no runtime CSS engine. The `/selection-controls`
fixture and Components/Checkbox stories cover mixed, checked, error, disabled, readOnly and controlled
examples. Colocated tests exercise labels, Space, event veto, refs, native required validation and
FormData, themes, ripple, accessibility, streaming and pre-hydration HTML.

## Selection motion

When an empty box becomes checked, the checkmark appears from left to right as the box fills.
The mark uses the theme's default spatial spring. The fill and outline use default effects on entry
and fast effects on exit. Clearing the checkbox stops the draw and hides the mark immediately.
The mixed bar and an initially checked box render in full. Reduced motion and forced colors
show the mark without the draw transition.

The draw follows the checkmark, not the layout direction. It does not delay the checked state,
form submission, or another activation. `disableRipple` controls press feedback independently.

## References

- [Material checkbox specifications](https://m3.material.io/components/checkbox/specs) and
  [guidelines](https://m3.material.io/components/checkbox/guidelines), read 2026-12-21.
  They define dimensions and immediate selection feedback but do not specify a draw curve.
- [AndroidX Checkbox.kt](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Checkbox.kt#L530-L671)
  animates the visible path length. The web implementation uses the same spring roles for the mark
  and colors, with CSS clipping instead of a canvas path measurement.
- [m3e CheckboxElement.ts](https://github.com/matraic/m3e/blob/10b8db2fcd0686e2b9c6753616194275fa50bdc8/packages/web/src/checkbox/CheckboxElement.ts#L212-L284)
  reveals the checkmark horizontally while the background changes color and opacity.
  This library uses a transition on the existing SVG instead of a keyframe animation on mount.
  No upstream implementation code was copied.
- [AndroidX CheckboxTokens.kt, revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/CheckboxTokens.kt),
  version 14_1_0, read from the reference captured for List. Values are independently adapted to CSS;
  no AndroidX implementation code is copied.
- [Base UI Checkbox](https://base-ui.com/react/components/checkbox), documentation and version 1.9.0
  source inspected on 2026-11-15. Figma parity is not claimed.

Wrapping-label names are synchronized by Base UI during hydration. Supply explicit aria-label or
aria-labelledby when the custom control must already have its accessible name in server-only HTML.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Checkbox

Export: `checkboxClasses`. [Authoritative slot and class contract](../slots/checkbox.md).

| Key             | Stable class                  | Target, state or fallback                                              |
| --------------- | ----------------------------- | ---------------------------------------------------------------------- |
| `root`          | `md3e-Checkbox-root`          | Visible `slots.root` control.                                          |
| `indicator`     | `md3e-Checkbox-indicator`     | Decorative box/check/mixed `slots.indicator`.                          |
| `ripple`        | `md3e-Checkbox-ripple`        | Decorative `slots.ripple` press-feedback surface.                      |
| `checked`       | `md3e-Checkbox-checked`       | Root when Base UI reports checked and not indeterminate.               |
| `indeterminate` | `md3e-Checkbox-indeterminate` | Root when Base UI reports indeterminate; supersedes the checked class. |
| `disabled`      | `md3e-Checkbox-disabled`      | Root when Base UI reports effective disabled, including field context. |
| `readOnly`      | `md3e-Checkbox-readOnly`      | Root when Base UI reports readOnly.                                    |
| `error`         | `md3e-Checkbox-error`         | Root when the own `error` prop is true.                                |

Export: `checkboxTokens`.

| Key                        | CSS custom property                              | Target, state or fallback                                                                                   |
| -------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `touchTargetSize`          | `--md-comp-checkbox-touch-target-size`           | `touch-target-size` — Both root dimensions; `48px`.                                                         |
| `stateLayerInset`          | `--md-comp-checkbox-state-layer-inset`           | `state-layer-inset` — Shared state-layer and ripple inset; `4px` (40px at default target).                  |
| `indicatorSize`            | `--md-comp-checkbox-indicator-size`              | `indicator-size` — Both box dimensions; `18px`; the SVG mark scales with the box.                           |
| `indicatorBorderRadius`    | `--md-comp-checkbox-indicator-border-radius`     | `indicator-border-radius` — Box corner radius; `2px`.                                                       |
| `indicatorOutlineWidth`    | `--md-comp-checkbox-indicator-outline-width`     | `indicator-outline-width` — Box outline width; `2px`.                                                       |
| `indicatorColor`           | `--md-comp-checkbox-indicator-color`             | `indicator-color` — General outline/selected box color; resting `onSurfaceVariant`.                         |
| `selectedIndicatorColor`   | `--md-comp-checkbox-selected-indicator-color`    | `selected-indicator-color` — Selected box; general indicator color, then `primary`.                         |
| `errorIndicatorColor`      | `--md-comp-checkbox-error-indicator-color`       | `error-indicator-color` — Error outline/selected box; general indicator color, then `error`.                |
| `disabledIndicatorColor`   | `--md-comp-checkbox-disabled-indicator-color`    | `disabled-indicator-color` — Disabled outline/selected box; general indicator color, then onSurface at 38%. |
| `markColor`                | `--md-comp-checkbox-mark-color`                  | `mark-color` — Selected check/mixed mark; `onPrimary`.                                                      |
| `errorMarkColor`           | `--md-comp-checkbox-error-mark-color`            | `error-mark-color` — Error mark; general mark color, then `onError`.                                        |
| `disabledMarkColor`        | `--md-comp-checkbox-disabled-mark-color`         | `disabled-mark-color` — Disabled mark; general mark color, then `surface`.                                  |
| `stateLayerColor`          | `--md-comp-checkbox-state-layer-color`           | `state-layer-color` — General root/ripple/hover color; resting `onSurface`.                                 |
| `selectedStateLayerColor`  | `--md-comp-checkbox-selected-state-layer-color`  | `selected-state-layer-color` — Checked/mixed state layer; general state-layer color, then `primary`.        |
| `errorStateLayerColor`     | `--md-comp-checkbox-error-state-layer-color`     | `error-state-layer-color` — Error state layer; general state-layer color, then `error`.                     |
| `hoverStateLayerOpacity`   | `--md-comp-checkbox-hover-state-layer-opacity`   | `hover-state-layer-opacity` — Enabled hover overlay; `0.08`.                                                |
| `pressedStateLayerOpacity` | `--md-comp-checkbox-pressed-state-layer-opacity` | `pressed-state-layer-opacity` — Enabled fallback press overlay; `0.1`.                                      |
| `focusOutlineColor`        | `--md-comp-checkbox-focus-outline-color`         | `focus-outline-color` — Keyboard outline; `secondary`.                                                      |
| `focusOutlineWidth`        | `--md-comp-checkbox-focus-outline-width`         | `focus-outline-width` — Keyboard outline width; `3px`.                                                      |
| `focusOutlineOffset`       | `--md-comp-checkbox-focus-outline-offset`        | `focus-outline-offset` — Keyboard outline offset; `-3px`.                                                   |

<!-- customization-contract:end -->
