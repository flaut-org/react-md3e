# Application breakpoints

Use `theme.breakpoints` for layout widths. The [default scale](../packages/react-md3e/src/internal/breakpoints.ts)
uses familiar Material UI names. These widths are library conventions, not Material 3 component variants.

| Name | Default (CSS px) | CSS variable         |
| ---- | ---------------- | -------------------- |
| xs   | 0                | `--md-breakpoint-xs` |
| sm   | 600              | `--md-breakpoint-sm` |
| md   | 900              | `--md-breakpoint-md` |
| lg   | 1200             | `--md-breakpoint-lg` |
| xl   | 1536             | `--md-breakpoint-xl` |

## Configure a theme

Create the theme on the server or during the application build:

```tsx
import type { ReactNode } from 'react';
import { ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({ breakpoints: { sm: 640, md: 1024 } });

export default function Layout({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
```

`createTheme` merges partial overrides with the defaults. Use finite, nonnegative widths in CSS pixels.
Unknown keys and invalid widths throw `TypeError`. If the merged scale violates `xs < sm < md < lg < xl`,
the generator throws `RangeError`.

`theme.breakpoints` is immutable and serializable. `theme.cssVariables` contains all five widths.
Use `themeToCss(theme, { selector: '.brand' })` to export them with the other tokens.

A provider without `theme` resets the scale to the compiled defaults. A portal inherits variables from
its physical container. If you mount the portal outside the scope, the container's theme applies.

## Use and override from CSS

Use a variable for a layout dimension. To override the scale in a stylesheet, assign `brand` through
`slotProps.root.className` on a provider without an inline theme:

```css
.content {
  max-inline-size: var(--md-breakpoint-lg);
  margin-inline: auto;
}

.brand {
  --md-breakpoint-sm: 640px;
  --md-breakpoint-md: 1024px;
}
```

Put the overrides in [the app layer](customization.md#cascade-guarantee) or leave them unlayered.
Inline theme values take precedence. The generator cannot validate CSS overrides, so preserve valid
lengths and increasing order in your stylesheet.

[Dialog](components/dialog.md) reads these variables for named `maxWidth` values.
Omit `maxWidth` for the default 560px cap or use `maxWidth={false}` for the available width.
The `xs` cap uses the greater of 444px and the `xs` variable because the default `xs` starts at zero.
The available viewport still limits the panel.

## Responsive rules at build time

A [native media query cannot read CSS variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties).
Changing `--md-breakpoint-md` changes dimensions, not a compiled media threshold.
Use the server or build entry to generate literal conditions:

```ts
import { createBreakpointQueries, createTheme } from '@flaut-travel/react-md3e/theme';

const theme = createTheme({ breakpoints: { md: 1024 } });
const queries = createBreakpointQueries(theme.breakpoints);
const styles = {
  [`@media ${queries.up.md}`]: { display: 'flex' },
};
```

`queries.up.md` is `(width >= 1024px)`. `queries.down.md` is `(width < 1024px)`.
The inclusive and exclusive conditions leave no fractional-pixel gap.
`createBreakpointQueries()` validates the scale and returns frozen data for all five names.
Omit the argument for `defaultBreakpoints`. Rebuild the stylesheet after changing a threshold.

For plain CSS or CSS Modules, generate `@custom-media --md-up-md (width >= 1024px);` and compile
`@media (--md-up-md)` with [PostCSS Custom Media](https://github.com/csstools/postcss-plugins/tree/main/plugins/postcss-custom-media).
Use [PostCSS Global Data](https://github.com/csstools/postcss-plugins/tree/main/plugins/postcss-global-data)
to share definitions across CSS Modules. Both plugins belong in the application's build.

## Picker behavior

[Date pickers](components/date-pickers.md) use [`matchMedia`](../packages/react-md3e/src/internal/hooks/use-picker-media.hook.ts)
to choose an interaction mode. A responsive picker starts with modal behavior on the server.
After hydration, docking requires a fine pointer, hover support, at least 600px of width, and at least 480px of height.
The width uses the default `sm` value, not a runtime theme override.

An explicit docked variant bypasses the pointer and default viewport thresholds, not the fit check.
If the months, actions, and gutters cannot fit, the picker uses a modal.
It can switch to full screen or input mode instead of compressing the grid.

The [Next.js fixture](../apps/next-fixture/app/breakpoints/) covers server HTML, Dialog widths, nested
defaults, CSS overrides, live changes, full-screen precedence, and viewport bounds.
