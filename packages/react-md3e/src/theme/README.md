# Theme modules

## Server and build utilities

The [`/theme` entry](index.ts) exports `createTheme`, `themeToCss`, `defaultBreakpoints`, and
`createBreakpointQueries`. Keep the generator and Material Color Utilities out of UI imports.
See [theme options](../../../../docs/theming.md#options) for defaults and examples.

- [createTypography](create-typography.ts) validates font stacks and per-role overrides.
  `TypeScaleRole` names the baseline roles. `TypographyTokenRole` also includes their emphasized counterparts.
  The application [loads the fonts](../../../../docs/fonts.md).
- [createMotion](create-motion.ts) converts [spring parameters](../../../../docs/motion.md) to CSS durations
  and `linear()` curves. The motion scheme is independent of the palette.
- [createBreakpoints](create-breakpoints.ts) validates widths against the [shared scale](../internal/breakpoints.ts).
  CSS variables control dimensions. Use [literal media conditions](../../../../docs/breakpoints.md)
  because `var()` cannot set a native media threshold.

## Server-compatible UI

[ThemeProvider](theme-provider/) renders a CSS scope without hooks or React context.
Its props are `children`, `theme`, `colorScheme`, `slots`, and `slotProps`.
Use [`slotProps.root`](../../../../docs/theming.md#themeprovider-slots) for native scope props.
A replacement `slots.root` must forward props, children, and the ref.

[InitColorSchemeScript](init-color-scheme-script/) restores a saved document preference before paint.
Use `colorScheme="inherit"` to follow the document. The default, `system`, follows the operating system
independently. See [preference initialization](../../../../docs/theming.md#restore-a-saved-preference-before-first-paint).
