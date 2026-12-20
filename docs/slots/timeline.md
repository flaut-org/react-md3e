# Timeline slots

The default root is `ul`. Use `component` to change its type. If both are set, `slots.root` takes precedence.
Pass native attributes, events, `className`, `style`, and `ref` at the top level or in `slotProps.root`.
A root callback receives `TimelineOwnerState`. See [slot precedence](README.md) for merging and ref behavior.
A replacement must forward props, children, and the ref to the native node.

The list uses `role="list"` even when CSS removes the list markers. The `position` prop defaults to `right`.
Nested timelines reset their layout and do not inherit the outer position. Right and left mirror in RTL.

The [MUI Timeline API](https://mui.com/material-ui/api/timeline/) informed the composition.
See [Timeline](../components/timeline.md) for MUI System and MD3 typography differences.
The component requires no React context, browser hooks, or client boundary.

## CSS customization

Import `timelineClasses`, `TimelineClassKey`, `timelineTokens`, and `TimelineTokenKey`
from `@flaut-travel/react-md3e/timeline` or the package root.
See [CSS customization](../customization.md) for layer order and token inheritance.

| Key                        | Stable class                             | Target and state                                   |
| -------------------------- | ---------------------------------------- | -------------------------------------------------- |
| `root`                     | `md3e-Timeline-root`                     | Root element, `ul` by default                      |
| `positionRight`            | `md3e-Timeline-positionRight`            | Root for `position="right"`, including the default |
| `positionLeft`             | `md3e-Timeline-positionLeft`             | Root for `position="left"`                         |
| `positionAlternate`        | `md3e-Timeline-positionAlternate`        | Root for `position="alternate"`                    |
| `positionAlternateReverse` | `md3e-Timeline-positionAlternateReverse` | Root for `position="alternate-reverse"`            |

| Key       | CSS custom property          | Default and scope     |
| --------- | ---------------------------- | --------------------- |
| `padding` | `--md-comp-timeline-padding` | 6px 16px root padding |
