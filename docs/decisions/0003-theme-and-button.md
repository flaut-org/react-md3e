# 0003: Material 3 theme and first Button

Accepted 2026-11-15. This decision ended the empty-package phase of
[ADR 0001](0001-foundation.md). [ADR 0004](0004-button-behavior-and-object-styles.md)
supersedes the original native-only Button and adds the press ripple.

## Decisions

- Follow the Material Theme Builder model with source and key colors, semantic light and dark roles,
  tonal palettes, optional extra-color harmonization, typography, and static tokens.
- Use Material Color Utilities 0.4.0 with the 2025 color specification.
  Return serializable data rather than utility instances.
- Bundle `/theme` separately. Native Node.js cannot resolve the upstream extensionless ESM paths.
  The bundler can resolve them. Keep the color utilities and Linaria out of the distributed UI imports.
- Render `ThemeProvider` as a CSS variable scope without React context.
  Use `light-dark()` and `color-scheme` to select the mode. Support static CSS export.
- Implement the first Button with native HTML, five Expressive sizes, two shapes, Material 3 variants,
  and controlled toggle selection. The original implementation needed neither hooks nor a client boundary.
- Use the built package and precomputed themes in Storybook with React and Vite.
  Keep Next.js as the production fixture for React Server Components and streaming.

## Evidence and limits

Unit checks covered token generation, contrast, overrides, harmonization, immutability, and CSS export.
Browser checks covered dimensions, nested and system themes, keyboard and form behavior,
streamed CSS, Storybook, and accessibility.

The original API excluded image color extraction, emphasized type styles, arbitrary MUI theme fields,
pointer-origin ripples, and velocity-preserving springs. For current behavior, see
[theming](../theming.md), [Button](../components/button.md), and [motion](../motion.md).
