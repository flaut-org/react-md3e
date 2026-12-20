# 0004: Base UI Button, ripple, and typed object styles

Accepted 2026-11-15. Amends [ADR 0002](0002-styling-engine.md) and [ADR 0003](0003-theme-and-button.md).
[ADR 0005](0005-extensionless-source-imports.md) supersedes the original use of relative `.js` extensions in source.

## Decisions

- Compose Base UI Button instead of maintaining separate native behavior. Its hooks and press ripple
  require a client entry for Button. Keep the root, ThemeProvider, and style modules server-compatible.
- Preserve native button behavior, ref forwarding, form submission, and controlled selection.
  Render decorative `startIcon` and `endIcon` in logical DOM order. See [Button slots](../slots/button.md)
  for the current placement of native props.
- Check component, theme, and ripple style objects with `satisfies StyleObject`.
  Use Linaria tags to mark whole objects for extraction, not to write CSS strings.
- Use a private controller for ripple geometry, temporary ink nodes, and timers.
  Keep keyframes and transitions in static CSS. Support mouse input, delayed and cancelled touches,
  keyboard and assistive activation, cleanup, and `disableRipple`.
  Preserve static focus and state feedback under reduced motion and forced colors.

## Verification

Production Next.js and Storybook checks cover server rendering, streaming, Base UI interaction,
icon order in RTL, pointer-origin growth, centered keyboard feedback, touch cancellation, and ripple opt-out.
Type tests reject misspelled CSS properties and invalid modeled values, including nested rules.

Package inspection checks client directives and keeps theme and style generation out of UI imports.
Native Node.js with `react-server` does not implement client references. Use it for server-compatible
modules and Next.js for mixed root exports.
