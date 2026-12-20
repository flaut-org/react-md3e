# TimelineSeparator slots

The default root is `div`. Use `component` to change its type. If both are set, `slots.root` takes precedence.
Pass native attributes, events, `className`, `style`, and `ref` at the top level or in `slotProps.root`.
A root callback receives `TimelineSeparatorOwnerState`. See [slot precedence](README.md) for merging and ref behavior.
A replacement must forward props, children, and the ref to the native node.

The axis column reserves the dot's full width. Put a [TimelineDot](timeline-dot.md) between optional
[TimelineConnector](timeline-connector.md) elements. The dot keeps its intrinsic height and block margins.
Connector rows share the remaining height, with `gap` between rows. A lone connector fills the item height.
Custom parts must keep the native dot and connector roots as direct children and forward their classes.

The [MUI TimelineSeparator API](https://mui.com/material-ui/api/timeline-separator/) informed the composition.
See [Timeline](../components/timeline.md) for MUI System and MD3 typography differences.
The component requires no React context, browser hooks, or client boundary.

## CSS customization

Import `timelineSeparatorClasses`, `TimelineSeparatorClassKey`, `timelineSeparatorTokens`, and `TimelineSeparatorTokenKey`
from `@flaut-travel/react-md3e/timeline` or the package root.
See [CSS customization](../customization.md) for layer order and token inheritance.

| Key    | Stable class                  | Target and state               |
| ------ | ----------------------------- | ------------------------------ |
| `root` | `md3e-TimelineSeparator-root` | Root element, `div` by default |

| Key   | CSS custom property                | Default and scope       |
| ----- | ---------------------------------- | ----------------------- |
| `gap` | `--md-comp-timeline-separator-gap` | 0px between axis pieces |
