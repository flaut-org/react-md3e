# Accordion slots

Official [MUI API](https://mui.com/material-ui/api/accordion/), v9.6.0 composition conventions;
[Accordion design notes](../components/accordion.md) document adaptations.

Contract recorded 2026-12-08 before CSS implementation. See the
[design and MUI compatibility notes](../components/accordion.md).

| `Component`        | Slot              | Default | Target                                                             |
| ------------------ | ----------------- | ------- | ------------------------------------------------------------------ |
| `Accordion`        | root              | div     | Group containing the heading and transitioning content             |
| `Accordion`        | heading           | h3      | Semantic heading containing only the summary button                |
| `Accordion`        | transition        | div     | Base UI measured panel; accepts `unmountOnExit` and `mountOnEnter` |
| `Accordion`        | region            | div     | Named content region inside the panel                              |
| `AccordionSummary` | root              | button  | Actual Base UI disclosure control                                  |
| `AccordionSummary` | content           | span    | Summary label; use noninteractive phrasing content                 |
| `AccordionSummary` | expandIconWrapper | span    | Decorative expansion icon, omitted when no icon is supplied        |
| `AccordionDetails` | root              | div     | Body content                                                       |
| `AccordionActions` | root              | div     | Trailing action row                                                |

Every part accepts native root props for MUI compatibility and named `slots`/`slotProps`.
Slot props accept objects or owner-state callbacks. Events, refs, class names and styles compose;
ordinary slot attributes override top-level native attributes. Component-owned expanded/controls,
panel identity and disabled semantics remain authoritative. Replacements forward native props/ref.
`slots.transition` replaces the measured native node, not the disclosure state/measurement primitive;
it is not an arbitrary MUI/RTG transition component. `slotProps.heading.component` supports MUI's
heading-level idiom. Closed kept content is hidden, not an invisible keyboard trap.

## CSS customization

All rules use `@layer md3e`; declare `@layer reset, md3e, app;` before loading styles. Tokens inherit
from each owning root or an ancestor and are consumed through fallbacks, never public defaults on
descendants. An ordinary unlayered application class overrides library rules.

### Accordion

Export `accordionClasses` / `AccordionClassKey` and `accordionTokens` / `AccordionTokenKey`.

| `Key`        | Stable class                | Target and purpose                  |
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

Feedback correction recorded 2026-12-08 before CSS changes: direct sibling runs own their outside
corners. A collapsed first root has rounded top corners only, a middle root is square, and the last
root has rounded bottom corners only. An expanded root is fully rounded without changing the
positional corner ownership of its collapsed neighbors. A non-Accordion sibling breaks the run;
a standalone root is fully rounded. `square` always suppresses rounding.

Closed joins have no generated separator. Adjacent collapsed roots clip only shared-edge shadow
paint so their elevation cannot draw a grey band across a neighbor. Expanded surfaces keep their
complete shadow and unmasked body; closed slots remain naturally hidden. Matching outlined roots
remove their shared horizontal borders instead of drawing doubled internal outlines. The divider
token remains supported on the outside outlined perimeter and the optional Actions row.

Native fractional-coordinate testing found that clipping the entire closed root could itself add
a one-pixel antialiasing seam. The shared-edge clipping therefore applies only to a private `::after`
shadow paint layer; the native root background/content/focus geometry is never clipped. The new
`boxShadow` token controls both ordinary and joined elevation paint without a generated hash
or implementation selector. Outlined surfaces suppress elevation. There is no extra native wrapper
or styling-only React state. This refinement was documented before its CSS implementation.

Settled eligibility follows Base UI's actual native panel lifecycle: a nonhidden transition node
keeps the full elevation, including the frame before an ending-style marker appears. Hidden kept
panels and absent unmounted/lazy panels can participate in closed joins. No hook mirrors that state.

### Smooth shared-edge transition — later user correction, 2026-12-08

The 14:19 source recording exposed a temporal gap in the settled-only rule above. Shared-edge
elevation now begins fading on accepted close, not at native hidden/unmount. Two private registered
number channels use inherited fast effects independently from default-spatial geometry. A stable
shadow-only alpha mask keeps the outside-left/right silhouette fully painted while only the
interior joining edges fade. The native root background/content/hitboxes are never masked.

The channels continue even if content hides/unmounts earlier than the effects duration; initial
closed SSR/hydration has no fade-in or line flash. Outlined borders reserve their geometry and fade
shared-edge color instead of changing border widths at the hidden boundary. Reduced motion makes
these changes immediate. Public props/tokens/classes and Base UI lifecycle/state ownership stay
unchanged; no JS timing, observer, mirrored state or styling client boundary is added.

Shadow-only masks guard the interior shared edge by one CSS pixel to avoid fractional raster
coverage at any layout phase. Outside-left/right strips stay unmasked so the group's outer
elevation contour is continuous rather than notched. This clips only private shadow paint,
never the opaque native surface/content.
Eligibility uses separate native `:has()` predicates (nested `:has()` is invalid CSS).

Panel height, Summary minimum height, gutters and indicator consume the nearest default-spatial
spring duration/easing. Both block margins follow a single private registered length-percentage
so WebKit interpolates the gutters while the shared-edge shadow channels animate on the same root.
The component transition-tail override takes precedence at the consuming
slot; it never shadows inherited system variables with a public default. Reduced motion still wins.

### AccordionSummary

Export `accordionSummaryClasses` / `AccordionSummaryClassKey` and
`accordionSummaryTokens` / `AccordionSummaryTokenKey`.

| `Key`               | Stable class                              | Target and purpose                   |
| ------------------- | ----------------------------------------- | ------------------------------------ |
| `root`              | `md3e-AccordionSummary-root`              | Disclosure button                    |
| `content`           | `md3e-AccordionSummary-content`           | Summary label                        |
| `expandIconWrapper` | `md3e-AccordionSummary-expandIconWrapper` | Decorative icon wrapper              |
| `expanded`          | `md3e-AccordionSummary-expanded`          | Expanded summary and icon wrapper    |
| `disabled`          | `md3e-AccordionSummary-disabled`          | Disabled button                      |
| `gutters`           | `md3e-AccordionSummary-gutters`           | Summary with expanded height enabled |

| Token key           | CSS custom property                               | Consumer and fallback                                 |
| ------------------- | ------------------------------------------------- | ----------------------------------------------------- |
| `minHeight`         | `--md-comp-accordion-summary-min-height`          | Collapsed/header minimum; 48px                        |
| `expandedMinHeight` | `--md-comp-accordion-summary-expanded-min-height` | Expanded minimum; 64px, minHeight when disableGutters |
| `paddingInline`     | `--md-comp-accordion-summary-padding-inline`      | Button inline padding; 24px                           |
| `gap`               | `--md-comp-accordion-summary-gap`                 | Label/icon gap; 8px                                   |
| `iconSize`          | `--md-comp-accordion-summary-icon-size`           | Indicator size; 24px                                  |

Summary typography uses the shared title-medium system tokens. Body text uses body-medium.

### AccordionDetails

Export `accordionDetailsClasses` / `AccordionDetailsClassKey` and
`accordionDetailsTokens` / `AccordionDetailsTokenKey`.

| `Key`  | Stable class                 | Target and purpose |
| ------ | ---------------------------- | ------------------ |
| `root` | `md3e-AccordionDetails-root` | Body container     |

| Token key | CSS custom property                   | Consumer and fallback     |
| --------- | ------------------------------------- | ------------------------- |
| `padding` | `--md-comp-accordion-details-padding` | Body padding; 0 24px 16px |

### AccordionActions

Export `accordionActionsClasses` / `AccordionActionsClassKey` and
`accordionActionsTokens` / `AccordionActionsTokenKey`.

| `Key`     | Stable class                    | Target and purpose              |
| --------- | ------------------------------- | ------------------------------- |
| `root`    | `md3e-AccordionActions-root`    | Trailing flex action row        |
| `spacing` | `md3e-AccordionActions-spacing` | Action row with spacing enabled |

| Token key | CSS custom property                   | Consumer and fallback                     |
| --------- | ------------------------------------- | ----------------------------------------- |
| `padding` | `--md-comp-accordion-actions-padding` | Action padding; 16px 24px                 |
| `spacing` | `--md-comp-accordion-actions-spacing` | Action gap; 8px, zero when disableSpacing |

Actions wrap between controls and align to logical end. Oversized individual controls retain their
intrinsic hitboxes inside a locally scrollable action row with safe alignment. Put interactive
controls here or in Details, never nested in Summary's button.
