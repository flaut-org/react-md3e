# Accordion

Design and API contract recorded 2026-12-08 before implementation.

`Accordion`, `AccordionSummary`, `AccordionDetails` and `AccordionActions` provide a styled
expansion panel, not a second name for the unstyled Collapsible utility. Import the family from
the package root or `/accordion`. Parts also have individual subpath entries.

```tsx
<Accordion defaultExpanded>
  <AccordionSummary expandIcon={<ExpandMoreIcon />} id="baggage-header" aria-controls="baggage-content">
    Baggage allowance
  </AccordionSummary>
  <AccordionDetails>One cabin bag is included.</AccordionDetails>
  <AccordionActions>
    <Button variant="text">Change baggage</Button>
  </AccordionActions>
</Accordion>
```

## Sources and adaptations

- [MUI Accordion guide](https://mui.com/material-ui/react-accordion/) and
  [API](https://mui.com/material-ui/api/accordion/), with API declarations inspected at
  [v9.6.0](https://github.com/mui/material-ui/tree/v9.6.0/packages/mui-material/src/Accordion).
  Summary, Details and Actions declarations at that same tag define the composition contract.
  No MUI source is copied; there is no MUI, Emotion or react-transition-group dependency.
- [WAI-ARIA APG Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/),
  accessed 2026-12-08: heading containing a button, expanded/controls relationships, optional
  named region, Enter/Space and ordinary sequential Tab navigation.
- User-supplied [M3E expansion panel](https://matraic.github.io/m3e/#/components/expansion-panel.html),
  accessed 2026-12-08. Readable examples and live component styles establish the visual reference:
  title-medium header, 48px collapsed / 64px expanded header, 24px inline padding, 24px indicator,
  and content padding of 0 24px 16px. These are a third-party web adaptation, not official Google
  MD3 component tokens. No source is copied.
- Official [Material 3 typography](https://m3.material.io/styles/typography/type-scale-tokens),
  [shape](https://m3.material.io/styles/shape/corner-radius-scale) and existing library
  [motion](../motion.md) provide system roles. MD3 has no dedicated Accordion catalog entry.
  Figma access/parity and exact Android component parity are **UNVERIFIED**; no AndroidX
  Accordion implementation is claimed as an official visual source.

## MUI compatibility

One `Accordion` is one panel, as in MUI. Sibling panels are independently expandable; control their
`expanded` props to coordinate single expansion. `onChange(event, expanded)` preserves MUI's event-first
signature. `defaultExpanded`, `disabled`, `disableGutters`, `square`, `expandIcon` and
`disableSpacing` retain their familiar meanings. Content stays mounted by default for SSR/SEO
and local state preservation; `slotProps.transition.unmountOnExit` opts into unmounting.

Inherited surface controls include `variant="elevation" | "outlined"` and `elevation={0..5}`,
the existing Material 3 elevation scale (default 1), rather than MUI's MD2 0..24 range.
`classes` decorates the exported semantic class keys without relying on MUI class names.

This family intentionally accepts native root attributes, events, `className`, `style` and `ref`
alongside `slotProps` for MUI consumer compatibility. Root `component` and heading
`slotProps.heading.component` customize native semantics. Summary `id` and `aria-controls`
name the region; missing identities are generated without consumer setup.

MUI theme context, `sx`, Emotion classes, legacy `TransitionComponent`/`TransitionProps`, arbitrary
react-transition-group transition implementations and MD2 elevation levels are not promised.
Compiled component tokens, stable classes and native slots are the customization API. See the
[slot contract](../slots/accordion.md) for supported parts and lifecycle controls.

## Behavior and motion

Base UI owns accepted controlled/uncontrolled state, disclosure activation, measurement and panel
mount lifecycle. Disabled summaries cannot toggle. Enter/Space toggle the focused summary, Tab
follows the document, and closing hides content from focus and accessibility navigation.
Summary click handlers compose before the toggle; a prevented click cancels activation.
Details and Actions are passive, RSC-compatible presentation parts. Accordion and Summary are client
entries because they own interactive disclosure/context, never because of styling.

Headers grow to fit wrapping text; 48/64px are minimums, not clipping heights. Normal motion changes
panel height, header minimum height, sibling gutters and icon rotation using generated shared spring
tokens. Positive height overshoot is permitted; negative visible panel height, header occlusion,
horizontal movement or overlap with following panels is not. The region remains directly beneath
its heading, and following siblings track the root's actual block extent. Reduced motion removes
finite transitions. All styling is precompiled in the `md3e` layer, with logical RTL geometry and
forced-color focus/disabled treatment.

### Connected-surface correction

User feedback on 2026-12-08 supersedes the initial all-rounded sibling treatment. The supplied two
screenshots and 5.986667s, 1418×962 screen recording were inspected; sampled native frames show
collapsed-only hover feedback and positional outside corners around an independently rounded open
panel. Live M3E accordion styles were also inspected on that date. Direct sibling runs now share
outside corner ownership, with no artificial separator or overlapping elevation at closed joins.
Outlined runs remove both shared horizontal borders. Standalone/square and token overrides remain
supported. Shadow clipping is limited to settled closed joins; expanded bodies and their complete
elevations remain unmasked, including while closing animation is still active.

Expanded Summary hover never adds background tint. Collapsed hover, visible keyboard focus and
deliberate pressed ripple remain distinct interactions. Both motion schemes inherit the nearest
default-spatial tokens for height/header/gutters/icon and fast-effects for state-layer opacity.
System-token and component-tail overrides are verified separately; reduced motion remains authoritative.

The later 14:19 user recording supersedes the full-shadow-until-hidden rule for shared edges:
joining shadow/color fades on accepted close through inherited fast effects, independent of the
height/hidden lifecycle. Outside contour remains continuously painted. See the
[controlled-switch inventory](../testing/accordion-switch-invariants.md).

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Accordion

Export: `accordionClasses`. [Authoritative slot and class contract](../slots/accordion.md).

| Key          | Stable class                | Target, state or fallback           |
| ------------ | --------------------------- | ----------------------------------- |
| `root`       | `md3e-Accordion-root`       | Grouping root                       |
| `heading`    | `md3e-Accordion-heading`    | Heading containing Summary          |
| `transition` | `md3e-Accordion-transition` | Measured transitioning panel        |
| `region`     | `md3e-Accordion-region`     | Named content region                |
| `expanded`   | `md3e-Accordion-expanded`   | Expanded root                       |
| `disabled`   | `md3e-Accordion-disabled`   | Disabled root                       |
| `gutters`    | `md3e-Accordion-gutters`    | Root with expansion spacing enabled |
| `rounded`    | `md3e-Accordion-rounded`    | Root without square corners         |

Export: `accordionTokens`.

| Key                | CSS custom property                     | Target, state or fallback                                           |
| ------------------ | --------------------------------------- | ------------------------------------------------------------------- |
| `containerColor`   | `--md-comp-accordion-container-color`   | Root background; surface-container-low                              |
| `contentColor`     | `--md-comp-accordion-content-color`     | Root foreground; on-surface                                         |
| `shape`            | `--md-comp-accordion-shape`             | Outside group/expanded radius; medium system corner                 |
| `expandedSpacing`  | `--md-comp-accordion-expanded-spacing`  | Expanded block margin; 16px, disabled by disableGutters             |
| `dividerColor`     | `--md-comp-accordion-divider-color`     | Outlined perimeter and Actions divider; outline-variant             |
| `heightTransition` | `--md-comp-accordion-height-transition` | Measured panel/header/gutters timing; default spatial spring        |
| `boxShadow`        | `--md-comp-accordion-box-shadow`        | Elevation surface shadow; selected MD3 elevation, none for outlined |

### AccordionSummary

Export: `accordionSummaryClasses`. [Authoritative slot and class contract](../slots/accordion-summary.md).

| Key                 | Stable class                              | Target, state or fallback            |
| ------------------- | ----------------------------------------- | ------------------------------------ |
| `root`              | `md3e-AccordionSummary-root`              | Disclosure button                    |
| `content`           | `md3e-AccordionSummary-content`           | Summary label                        |
| `expandIconWrapper` | `md3e-AccordionSummary-expandIconWrapper` | Decorative icon wrapper              |
| `expanded`          | `md3e-AccordionSummary-expanded`          | Expanded summary and icon wrapper    |
| `disabled`          | `md3e-AccordionSummary-disabled`          | Disabled button                      |
| `gutters`           | `md3e-AccordionSummary-gutters`           | Summary with expanded height enabled |

Export: `accordionSummaryTokens`.

| Key                 | CSS custom property                               | Target, state or fallback                             |
| ------------------- | ------------------------------------------------- | ----------------------------------------------------- |
| `minHeight`         | `--md-comp-accordion-summary-min-height`          | Collapsed/header minimum; 48px                        |
| `expandedMinHeight` | `--md-comp-accordion-summary-expanded-min-height` | Expanded minimum; 64px, minHeight when disableGutters |
| `paddingInline`     | `--md-comp-accordion-summary-padding-inline`      | Button inline padding; 24px                           |
| `gap`               | `--md-comp-accordion-summary-gap`                 | Label/icon gap; 8px                                   |
| `iconSize`          | `--md-comp-accordion-summary-icon-size`           | Indicator size; 24px                                  |

### AccordionDetails

Export: `accordionDetailsClasses`. [Authoritative slot and class contract](../slots/accordion-details.md).

| Key    | Stable class                 | Target, state or fallback |
| ------ | ---------------------------- | ------------------------- |
| `root` | `md3e-AccordionDetails-root` | Body container            |

Export: `accordionDetailsTokens`.

| Key       | CSS custom property                   | Target, state or fallback |
| --------- | ------------------------------------- | ------------------------- |
| `padding` | `--md-comp-accordion-details-padding` | Body padding; 0 24px 16px |

### AccordionActions

Export: `accordionActionsClasses`. [Authoritative slot and class contract](../slots/accordion-actions.md).

| Key       | Stable class                    | Target, state or fallback       |
| --------- | ------------------------------- | ------------------------------- |
| `root`    | `md3e-AccordionActions-root`    | Trailing flex action row        |
| `spacing` | `md3e-AccordionActions-spacing` | Action row with spacing enabled |

Export: `accordionActionsTokens`.

| Key       | CSS custom property                   | Target, state or fallback                 |
| --------- | ------------------------------------- | ----------------------------------------- |
| `padding` | `--md-comp-accordion-actions-padding` | Action padding; 16px 24px                 |
| `spacing` | `--md-comp-accordion-actions-spacing` | Action gap; 8px, zero when disableSpacing |

<!-- customization-contract:end -->
