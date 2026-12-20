# TimelineDot slots

The default root is `span`. Use `component` to change its type. If both are set, `slots.root` takes precedence.
Pass native attributes, events, `className`, `style`, and `ref` at the top level or in `slotProps.root`.
A root callback receives `TimelineDotOwnerState`. See [slot precedence](README.md) for merging and ref behavior.
A replacement must forward props, children, and the ref to the native node.

The default marker is a filled grey circle. Its diameter is at least `size` and grows to fit the larger
content dimension plus the border and padding. A 24px square icon needs a 36px circle with the default insets.
The marker preserves icon proportions and text line height. Multiple children stay centered in source order.
Explicit `width`, `height`, or `aspect-ratio` styles can change the shape.

The [MUI TimelineDot API](https://mui.com/material-ui/api/timeline-dot/) informed the composition.
See [Timeline](../components/timeline.md) for MUI System and MD3 typography differences.
The component requires no React context, browser hooks, or client boundary.

## CSS customization

Import `timelineDotClasses`, `TimelineDotClassKey`, `timelineDotTokens`, and `TimelineDotTokenKey`
from `@flaut-travel/react-md3e/timeline` or the package root.
See [CSS customization](../customization.md) for layer order and token inheritance.

| Key                 | Stable class                         | Target and state                                      |
| ------------------- | ------------------------------------ | ----------------------------------------------------- |
| `root`              | `md3e-TimelineDot-root`              | Root element, `span` by default                       |
| `filled`            | `md3e-TimelineDot-filled`            | Root for `variant="filled"`                           |
| `outlined`          | `md3e-TimelineDot-outlined`          | Root for `variant="outlined"`                         |
| `filledGrey`        | `md3e-TimelineDot-filledGrey`        | Root for `variant="filled"` and `color="grey"`        |
| `filledPrimary`     | `md3e-TimelineDot-filledPrimary`     | Root for `variant="filled"` and `color="primary"`     |
| `filledSecondary`   | `md3e-TimelineDot-filledSecondary`   | Root for `variant="filled"` and `color="secondary"`   |
| `outlinedGrey`      | `md3e-TimelineDot-outlinedGrey`      | Root for `variant="outlined"` and `color="grey"`      |
| `outlinedPrimary`   | `md3e-TimelineDot-outlinedPrimary`   | Root for `variant="outlined"` and `color="primary"`   |
| `outlinedSecondary` | `md3e-TimelineDot-outlinedSecondary` | Root for `variant="outlined"` and `color="secondary"` |
| `colorGrey`         | `md3e-TimelineDot-colorGrey`         | Root for `color="grey"`                               |
| `colorInherit`      | `md3e-TimelineDot-colorInherit`      | Root for `color="inherit"`                            |
| `colorPrimary`      | `md3e-TimelineDot-colorPrimary`      | Root for `color="primary"`                            |
| `colorSecondary`    | `md3e-TimelineDot-colorSecondary`    | Root for `color="secondary"`                          |
| `colorError`        | `md3e-TimelineDot-colorError`        | Root for `color="error"`                              |
| `colorInfo`         | `md3e-TimelineDot-colorInfo`         | Root for `color="info"`                               |
| `colorSuccess`      | `md3e-TimelineDot-colorSuccess`      | Root for `color="success"`                            |
| `colorWarning`      | `md3e-TimelineDot-colorWarning`      | Root for `color="warning"`                            |

| Key               | CSS custom property                       | Default and scope                                                         |
| ----------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| `size`            | `--md-comp-timeline-dot-size`             | 12px minimum diameter including the border                                |
| `padding`         | `--md-comp-timeline-dot-padding`          | 4px interior padding; the larger content axis increases circular diameter |
| `borderWidth`     | `--md-comp-timeline-dot-border-width`     | 2px dot border                                                            |
| `blockMargin`     | `--md-comp-timeline-dot-block-margin`     | 11px space above and below dot                                            |
| `backgroundColor` | `--md-comp-timeline-dot-background-color` | Filled background; color-specific theme role; transparent when outlined   |
| `color`           | `--md-comp-timeline-dot-color`            | Paired on-color when filled; color-specific role when outlined            |
| `borderColor`     | `--md-comp-timeline-dot-border-color`     | Transparent when filled; color-specific role when outlined                |
| `shadow`          | `--md-comp-timeline-dot-shadow`           | none; optional marker elevation                                           |

The `inherit` color uses a transparent background and a `currentColor` border, even when filled.
The `info`, `success`, and `warning` colors use static web status pairs, not additional MD3 roles.
The `backgroundColor`, `color`, and `borderColor` tokens apply to every variant.
Include status information in the event text. The dot does not hide its content from assistive technology.

In forced colors, every variant uses a `CanvasText` border. Filled markers use a `CanvasText` background and a
`Canvas` foreground. They set `forced-color-adjust: none` so browser text backplates do not cover nested glyphs.
Outlined and `inherit` markers use a `Canvas` background and a `CanvasText` foreground with automatic color adjustment.
Check the contrast of any multicolor artwork you supply.
