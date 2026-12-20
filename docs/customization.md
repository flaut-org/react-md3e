# CSS customization

Use a component token to change a design value, a stable class to target a part or state, or a slot to style one instance.
See the [class and token reference](customization-classes.md) for the exported names.
The [slot guides](slots/README.md) explain when each part renders and where to set tokens.

| API             | Example                         | Purpose                                                                              |
| --------------- | ------------------------------- | ------------------------------------------------------------------------------------ |
| Component token | `textFieldTokens.labelFontSize` | Set a CSS custom property without depending on the component's DOM.                  |
| Stable class    | `textFieldClasses.inputLabel`   | Target a native part or a state with a versioned selector.                           |
| Slot            | `slotProps.inputLabel`          | Apply a local `className` or `style`. Use `slots.inputLabel` to replace the element. |

Import the readonly class and token maps and their key types from the component's public entry or the package root.
For example, `textFieldClasses.inputLabel` is `md3e-TextField-inputLabel`.
The `textFieldTokens.labelFontSize` token is `--md-comp-text-field-label-font-size`.
The corresponding key types are `TextFieldClassKey` and `TextFieldTokenKey`.

Generated Linaria classes, diagnostic `data-md3-*` attributes, and properties with the `--_` prefix are private.
Use CSS for browser states such as `:focus-visible` and autofill. The library does not expose a class for every browser state.

## Cascade guarantee

All [library CSS](css-loading.md) uses the `md3e` layer, including automatic imports, compatibility entries, and the
aggregate stylesheet. Declare the layer order before any library stylesheet loads:

```css
@layer reset, md3e, app;
```

In a Next.js root layout, import your global CSS before `InitColorSchemeScript`, which also loads a stylesheet.
Declaring the order later cannot move an existing layer.

Place resets in `reset`. For example, an unlayered `button, input, textarea, select { font: inherit; }` overrides
library typography. Place intentional overrides in `app` or leave them unlayered.
For normal declarations, either option outranks more specific library selectors regardless of chunk order.
You do not need to repeat a selector or add `!important`.

Inline styles still take precedence over normal stylesheet declarations. Important declarations reverse layer priority.
Animations and transitions also affect computed values. Check the final value after the transition ends.

## TextField example

This filled field uses a local class for the field and label. The CSS sets inherited tokens on the field and targets
the label through its stable class.

```tsx
import { TextField } from '@flaut-travel/react-md3e/text-field';

<TextField
  variant="filled"
  label="Destination"
  slotProps={{ root: { className: 'flight-field' }, inputLabel: { className: 'flight-label' } }}
/>;
```

```css
@layer app {
  .flight-field {
    --md-comp-text-field-label-font-size: 11px;
    --md-comp-text-field-label-line-height: 12px;
    --md-comp-text-field-label-font-weight: 500;
  }

  .flight-label {
    text-transform: uppercase;
  }

  .flight-field .md3e-TextField-inputLabel {
    letter-spacing: 0.08em;
  }
}
```

General label tokens apply to resting and floating labels. A floating label token overrides its general counterpart.
The [outlined TextField](slots/text-field.md) uses the same floating typography for its label and notch.
A class on the label alone cannot style the sibling legend. To keep the notch width in sync with the label,
set the tracking and transform tokens on the field as well:

```tsx
import { TextField, textFieldTokens } from '@flaut-travel/react-md3e/text-field';

<TextField
  variant="outlined"
  label="Destination"
  slotProps={{
    root: {
      style: {
        [textFieldTokens.labelLetterSpacing]: '0.08em',
        [textFieldTokens.labelTextTransform]: 'uppercase',
      },
    },
  }}
/>;
```

The public `ComponentStyle` type accepts React CSS properties and custom properties with string or number values.
Include units on dimensions. Native slot styles accept computed token keys without a type assertion.

Plain CSS requires no styling compiler. With Linaria, interpolate `${textFieldTokens.labelFontSize}: 11px` and
`.${textFieldClasses.inputLabel}` in your own extracted styles. The library does not resolve `sx` at runtime.

## Token scope and precedence

Tokens inherit through the DOM, not the React tree. A popup rendered in a portal does not inherit tokens from
its trigger. Set popup tokens on an ancestor shared by both nodes or on the documented popup slot.

For a property with state and composition defaults, CSS uses the first available value in this order:

1. The specific public token, such as a disabled color.
2. The general public token for the same property.
3. A private default supplied by the enclosing component, specific before general.
4. The original system token or literal value.

A disabled toggle uses its disabled token even when a selected or unselected token is set.
Components read public tokens with `var()` fallbacks. They do not redeclare public defaults on descendants.
See the [implementation guide](customization-implementation.md) for selector rules, generation, and verification.

## References and provenance

The [accepted decision](decisions/0006-component-customization.md) dates to 2026-12-05. Its design references are:

- The [Plasma TextField tokens](https://github.com/salute-developers/plasma/blob/064c6916ea299db8e9c41b69d20a3cc622083d6b/packages/plasma-new-hope/src/components/TextField/TextField.tokens.ts)
  and [label states](https://github.com/salute-developers/plasma/blob/064c6916ea299db8e9c41b69d20a3cc622083d6b/packages/plasma-new-hope/src/components/TextField/variations/_label-placement/base.ts)
  informed the component tokens. The library copies no Plasma implementation.
- [MUI CSS classes](https://mui.com/material-ui/customization/how-to-customize/#overriding-nested-component-styles)
  informed the class maps. The package does not depend on MUI's styling engine or expose MD2 aliases.
- [CSS cascade layer ordering](https://www.w3.org/TR/css-cascade-5/#layer-order) defines override priority.
