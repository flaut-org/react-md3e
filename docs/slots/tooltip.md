# Tooltip slots

Implemented 2026-12-03. Native attributes, DOM events, `className`, `style` and `ref` belong to
`slotProps`. Tooltip's default native-prop target is **`slotProps.tooltip`**, the popup surface.
`children` stays the trigger element; native trigger attributes can be added through
`slotProps.trigger` without replacing that element or dropping its original children/ref/handlers.

```tsx
<Tooltip
  title="Changes apply to this journey"
  slots={{ tooltip: 'aside', body: 'section' }}
  slotProps={{
    tooltip: (state) => ({ 'className': 'journey-hint', 'data-open': state.open }),
    trigger: { 'aria-label': 'Journey settings' },
    arrow: { className: 'hint-caret' },
  }}
  arrow
>
  <IconButton>…</IconButton>
</Tooltip>
```

| Slot                   | Default native element                  | Responsibility / availability                                           |
| ---------------------- | --------------------------------------- | ----------------------------------------------------------------------- |
| `root`                 | `div`                                   | Actual portal wrapper; mounts with Base UI presence.                    |
| `popper`               | `div`                                   | Actual fixed Base UI positioner; retains collision/anchor tracking.     |
| `tooltip`              | `div`                                   | Actual Base UI popup, compiled surface/motion and plain/rich semantics. |
| `arrow`                | `div`                                   | Base UI positioned Material caret, rendered only when `arrow` is true.  |
| `headline`             | `div`                                   | Rich-only nonempty `headline`, used as the default dialog name.         |
| `body`                 | `div`                                   | `title` content in both variants.                                       |
| `actions`              | `div`                                   | Rich-only nonempty `actions`.                                           |
| `trigger` (props only) | child element; button native-prop types | The child is already the replacement API.                               |

All replacement components must forward native props and refs. Base UI interaction parts remain
mounted as primitives and customize their actual DOM using `render`; passive content wrappers use
the same registered-library-component bridge. Our Button/IconButton triggers therefore receive
primitive props through their native slots. Original and slot trigger handlers compose, callback refs
retain React 19 cleanup, and existing `aria-describedby` IDs survive adding the plain popup's ID.

`slotProps` entries accept objects or owner-state callbacks. `TooltipOwnerState` exposes current
accepted `open`, effective `disabled` (including structurally empty title), resolved `variant`,
`placement`, `offset`, `arrow`, timing/interactivity/persistence defaults and other own content/state
props. Each callback resolves once per Tooltip render, including when its optional part is absent.
The state is never sent to DOM. Classes/styles merge with defaults. Popup roles, fixed positioning,
required family data attributes, descriptive/control relationships, and decorative caret semantics
stay owned by Tooltip/Base UI.

Rich naming uses `headline`, or raw ARIA on `slotProps.tooltip`:

```tsx
<Tooltip variant="rich" title="Carry-on baggage: 8 kg." slotProps={{ tooltip: { 'aria-label': 'Baggage allowance' } }}>
  <Button>Allowance details</Button>
</Tooltip>
```

The rich union requires a headline or a named tooltip slot at the type boundary; runtime validation
rejects structurally empty naming values. A supplied headline slot `id` is used by the dialog's
default `aria-labelledby`. An explicit `slotProps.tooltip['aria-labelledby']` takes precedence.

Own props remain `children`, `title`, `variant`, `headline`, `actions`, `persistent`, `open`,
`defaultOpen`, `onOpenChange`, `placement`, `enterDelay`, `leaveDelay`, `enterTouchDelay`,
`leaveTouchDelay`, `disableTouchListener`, `disableInteractive`, `disableHoverablePopup`, `arrow`,
`offset`, `disabled`, `container`, `slots` and `slotProps`. The variant-specific restrictions in the
Tooltip design contract continue to apply. Raw `id`, `dir`, ARIA and DOM callbacks are nested.

## MUI correspondence and limits

Official references accessed 2026-12-03:

- [MUI Tooltip API](https://mui.com/material-ui/api/tooltip/) (served v9.6.0).
- [MUI Tooltip current source](https://github.com/mui/material-ui/blob/master/packages/mui-material/src/Tooltip/Tooltip.js)
  ([raw source](https://raw.githubusercontent.com/mui/material-ui/master/packages/mui-material/src/Tooltip/Tooltip.js)).
- [Base UI Tooltip](https://base-ui.com/react/components/tooltip) and
  [Base UI Popover](https://base-ui.com/react/components/popover), installed 1.9.0.
- [WAI-ARIA tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) and
  [WCAG content on hover or focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).

MUI's `tooltip`, `popper` and `arrow` names map to the corresponding real parts above. `popper`
accepts native div props, not MUI Popper options/modifiers/refs; the existing Tooltip placement,
offset and container own props control our Base UI positioning. MUI's default arrow is a span;
ours remains the existing Base UI div with Material caret geometry.

MUI's `transition` is a separate Grow lifecycle component. Our scale/opacity transitions and exit
presence belong to Base UI Popup and extracted CSS, with shared theme motion and reduced-motion
rules. There is no separate transition DOM/lifecycle to replace, so `slots.transition` and
`slotProps.transition` are intentionally unsupported; they are rejected rather than accepted inertly.
Native transition events/styles can be supplied to `slotProps.tooltip`; MUI `in`, `timeout`,
`onEnter` and `onExited` lifecycle props are not implemented. No extra wrapper is added.

`root` names the actual portal, not Base UI's non-DOM state root. `headline`, `body` and `actions`
expose existing MD3 rich-content wrappers beyond MUI's anatomy. Supplying their slots does not
create content: plain ignores rich-only parts, rich empty headline/actions remain absent, and an
arrow replacement remains absent when `arrow` is false. No MD2 styles or `.Mui*` class promises
are introduced; plain continues description semantics and rich continues named nonmodal dialog
semantics. The existing [Tooltip design contract](../components/tooltip.md) supplies the Material
provenance and all retained browser adaptations.

## Verification scope

Pre-test discovery: `test-results/ui-review/all-slots-2026-12-02/tooltip/invariants.initial.md`.
Colocated source type checks reject top-level native props and unsupported/inert parts; browser
checks cover actual custom portal/positioner/popup/caret/content nodes, existing Button description
and event/ref composition, rich action focus, cancellation, disabled/empty/zero/default states,
narrow viewport and reduced motion. Source bundles reuse existing extracted CSS without changing
dist or any visual baselines. Actual results and image-review limits are recorded in the review
artifacts; passing types alone do not establish visual, motion or accessibility conformance.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `tooltipClasses` from the component's public entry or the package root.

| Key        | Stable class            | Target and purpose                                                      |
| ---------- | ----------------------- | ----------------------------------------------------------------------- |
| `root`     | `md3e-Tooltip-root`     | Actual portal wrapper; mounts with Base UI presence.                    |
| `popper`   | `md3e-Tooltip-popper`   | Actual fixed Base UI positioner; retains collision/anchor tracking.     |
| `tooltip`  | `md3e-Tooltip-tooltip`  | Actual Base UI popup, compiled surface/motion and plain/rich semantics. |
| `arrow`    | `md3e-Tooltip-arrow`    | Base UI positioned Material caret, rendered only when arrow is true.    |
| `headline` | `md3e-Tooltip-headline` | Rich-only nonempty headline, used as the default dialog name.           |
| `body`     | `md3e-Tooltip-body`     | title content in both variants.                                         |
| `actions`  | `md3e-Tooltip-actions`  | Rich-only nonempty actions.                                             |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
