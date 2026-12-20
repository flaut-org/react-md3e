# Accordion slots

Accordion wraps the first child, normally [AccordionSummary](accordion-summary.md), in a heading.
The remaining children form the panel content.

The [MUI Accordion API](https://mui.com/material-ui/api/accordion/) informed the composition. See the
[Accordion design guide](../components/accordion.md) for adaptations to MUI v9.6.0, documented on 2026-12-08.

| Component          | Slot                | Default  | Target                                                             |
| ------------------ | ------------------- | -------- | ------------------------------------------------------------------ |
| `Accordion`        | `root`              | `div`    | Group containing the heading and transitioning content             |
| `Accordion`        | `heading`           | `h3`     | Semantic heading containing only the summary button                |
| `Accordion`        | `transition`        | `div`    | Base UI measured panel; accepts `unmountOnExit` and `mountOnEnter` |
| `Accordion`        | `region`            | `div`    | Named content region inside the panel                              |
| `AccordionSummary` | `root`              | `button` | Actual Base UI disclosure control                                  |
| `AccordionSummary` | `content`           | `span`   | Summary label; use noninteractive phrasing content                 |
| `AccordionSummary` | `expandIconWrapper` | `span`   | Decorative expansion icon, omitted when no icon is supplied        |
| `AccordionDetails` | `root`              | `div`    | Body content                                                       |
| `AccordionActions` | `root`              | `div`    | Trailing action row                                                |

Every part accepts native root props at the top level or in `slotProps.root`.
Slot props accept objects or callbacks. Ordinary slot attributes override top-level attributes.
Handlers and refs compose. Classes and styles merge. Replacements must forward props, children, and the ref.
The component retains control of `aria-expanded`, `aria-controls`, panel identity, and the disabled state.

Use `slotProps.heading.component` to choose the heading level. An explicit `slots.heading` takes precedence.
`slots.transition` replaces the measured node, not Base UI's disclosure behavior or measurement logic.
It does not accept a React Transition Group lifecycle component.
By default, the closed panel stays mounted and hidden. Set `mountOnEnter` to defer mounting until first expansion.
Set `unmountOnExit` to remove the content after each exit.

## CSS customization

All rules use `@layer md3e`; declare `@layer reset, md3e, app;` before loading styles. Tokens inherit
from each owning root or an ancestor and are consumed through fallbacks, never public defaults on
descendants. An ordinary unlayered application class overrides library rules.

### Accordion

Import `accordionClasses`, `AccordionClassKey`, `accordionTokens`, and `AccordionTokenKey`
from `@flaut-travel/react-md3e/accordion` or the package root.

| Key          | Stable class                | Target and purpose                  |
| ------------ | --------------------------- | ----------------------------------- |
| `root`       | `md3e-Accordion-root`       | Grouping root                       |
| `heading`    | `md3e-Accordion-heading`    | Heading containing Summary          |
| `transition` | `md3e-Accordion-transition` | Measured transitioning panel        |
| `region`     | `md3e-Accordion-region`     | Named content region                |
| `expanded`   | `md3e-Accordion-expanded`   | Expanded root                       |
| `disabled`   | `md3e-Accordion-disabled`   | Disabled root                       |
| `gutters`    | `md3e-Accordion-gutters`    | Root with expansion spacing enabled |
| `rounded`    | `md3e-Accordion-rounded`    | Root without square corners         |

| Token key          | CSS custom property                     | Consumer and fallback                                               |
| ------------------ | --------------------------------------- | ------------------------------------------------------------------- |
| `containerColor`   | `--md-comp-accordion-container-color`   | Root background; surface-container-low                              |
| `contentColor`     | `--md-comp-accordion-content-color`     | Root foreground; on-surface                                         |
| `shape`            | `--md-comp-accordion-shape`             | Outside group/expanded radius; medium system corner                 |
| `expandedSpacing`  | `--md-comp-accordion-expanded-spacing`  | Expanded block margin; 16px, disabled by disableGutters             |
| `dividerColor`     | `--md-comp-accordion-divider-color`     | Outlined perimeter and Actions divider; outline-variant             |
| `heightTransition` | `--md-comp-accordion-height-transition` | Measured panel/header/gutters timing; default spatial spring        |
| `boxShadow`        | `--md-comp-accordion-box-shadow`        | Elevation surface shadow; selected MD3 elevation, none for outlined |

### Shared corners and shadows

Adjacent Accordion roots form a group. A different sibling starts a new group.
When collapsed, the first root has rounded top corners, the last has rounded bottom corners, and middle roots are square.
Standalone and expanded roots have four rounded corners. Expansion does not change a neighbor's position in the group.
`square` disables all rounding.

Collapsed neighbors hide the shadow along their shared edge. A one-pixel buffer prevents an antialiasing seam
at fractional coordinates. The mask affects only the private `::after` shadow, not the outer side edges, background,
content, focus outline, or hit targets. The `boxShadow` token applies to joined and standalone elevation.
Outlined roots have no shadow. Their shared border fades without changing width.
The `dividerColor` token also controls the outside outlined border and the action row divider.

### Motion

The shadow starts to fade when both neighbors accept the collapsed state.
It does not wait for the panel to hide or unmount. The fade continues if the content disappears first.
The two shared edges use independent registered CSS numbers and the fast effects spring.
Initially closed groups have no entry fade.

Panel height, summary height, gutters, and the expansion icon use the default spatial spring.
Both block margins share a registered length so WebKit interpolates them while the shadow changes.
The `heightTransition` token overrides the spatial transition. Reduced motion makes the changes immediate.

### Other parts

See [AccordionSummary](accordion-summary.md), [AccordionDetails](accordion-details.md), and
[AccordionActions](accordion-actions.md) for their class names, tokens, and defaults.
