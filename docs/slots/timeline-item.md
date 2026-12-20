# TimelineItem slots

The default root is `li`. Use `component` to change its type. If both are set, `slots.root` takes precedence.
Pass native attributes, events, `className`, `style`, and `ref` at the top level or in `slotProps.root`.
A root callback receives `TimelineItemOwnerState`. See [slot precedence](README.md) for merging and ref behavior.
A replacement must forward props, children, and the ref to the native node.

An explicit item position overrides the position set by [Timeline](timeline.md).
CSS uses `:has()` on the rendered DOM to detect missing opposite content, including content in fragments or
server components. To style the empty column, target `::before` on `timelineItemClasses.root`.
There is no `missingOppositeContent` class.

The [MUI TimelineItem API](https://mui.com/material-ui/api/timeline-item/) informed the composition.
See [Timeline](../components/timeline.md) for MUI System and MD3 typography differences.
The component requires no React context, browser hooks, or client boundary.

## CSS customization

Import `timelineItemClasses`, `TimelineItemClassKey`, `timelineItemTokens`, and `TimelineItemTokenKey`
from `@flaut-travel/react-md3e/timeline` or the package root.
See [CSS customization](../customization.md) for layer order and token inheritance.

| Key                        | Stable class                                 | Target and state                                 |
| -------------------------- | -------------------------------------------- | ------------------------------------------------ |
| `root`                     | `md3e-TimelineItem-root`                     | Root element, `li` by default                    |
| `positionRight`            | `md3e-TimelineItem-positionRight`            | Root for explicit `position="right"`             |
| `positionLeft`             | `md3e-TimelineItem-positionLeft`             | Root for explicit `position="left"`              |
| `positionAlternate`        | `md3e-TimelineItem-positionAlternate`        | Root for explicit `position="alternate"`         |
| `positionAlternateReverse` | `md3e-TimelineItem-positionAlternateReverse` | Root for explicit `position="alternate-reverse"` |

| Key         | CSS custom property                  | Default and scope        |
| ----------- | ------------------------------------ | ------------------------ |
| `minHeight` | `--md-comp-timeline-item-min-height` | 70px minimum item height |
