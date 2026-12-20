# TimelineContent slots

The default root is `div`. Use `component` to change its type. If both are set, `slots.root` takes precedence.
Pass native attributes, events, `className`, `style`, and `ref` at the top level or in `slotProps.root`.
A root callback receives `TimelineContentOwnerState`. See [slot precedence](README.md) for merging and ref behavior.
A replacement must forward props, children, and the ref to the native node.

`paragraph` changes the default root to `p`. Use `div` for rich content that cannot go in a paragraph.
[Typography](typography.md) controls the font, tracking, line height, and `noWrap` behavior.
Set `typographyTokens` on the root or an ancestor. Explicit `color` and `align` override positional defaults.

The [MUI TimelineContent API](https://mui.com/material-ui/api/timeline-content/) informed the composition.
See [Timeline](../components/timeline.md) for MUI System and MD3 typography differences.
The component requires no React context, browser hooks, or client boundary.

## CSS customization

Import `timelineContentClasses`, `TimelineContentClassKey`, `timelineContentTokens`, and `TimelineContentTokenKey`
from `@flaut-travel/react-md3e/timeline` or the package root.
See [CSS customization](../customization.md) for layer order and token inheritance.

| Key            | Stable class                        | Target and state                 |
| -------------- | ----------------------------------- | -------------------------------- |
| `root`         | `md3e-TimelineContent-root`         | Root element, `div` by default   |
| `gutterBottom` | `md3e-TimelineContent-gutterBottom` | Root when `gutterBottom` is true |
| `paragraph`    | `md3e-TimelineContent-paragraph`    | Root when `paragraph` is true    |

| Key                | CSS custom property                            | Default and scope                                                  |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------------ |
| `padding`          | `--md-comp-timeline-content-padding`           | 6px 16px content padding, also reserved on an absent opposite side |
| `color`            | `--md-comp-timeline-content-color`             | onSurface text; explicit Typography color wins                     |
| `textAlign`        | `--md-comp-timeline-content-text-align`        | inherited positional alignment; explicit align wins                |
| `gutterBottom`     | `--md-comp-timeline-content-gutter-bottom`     | 0.35em when `gutterBottom` is true                                 |
| `paragraphSpacing` | `--md-comp-timeline-content-paragraph-spacing` | 16px when `paragraph` is true                                      |
