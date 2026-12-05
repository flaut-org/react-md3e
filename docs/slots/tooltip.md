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
tokens and stable semantic classes. Import `tooltipClasses` / `TooltipClassKey` and
`tooltipTokens` / `TooltipTokenKey` from the component's public entry or the package root.
Every structural class targets the actual native element, including native, forwarding and
registered-library slot replacements. Classes supplied by the child and `slotProps` remain merged.

| Key              | Stable class                              | Target and purpose                                                                                               |
| ---------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-Tooltip-root`                       | Actual portal wrapper; mounts with Base UI presence.                                                             |
| `popper`         | `md3e-Tooltip-popper`                     | Actual fixed Base UI positioner; retains collision/anchor tracking.                                              |
| `tooltip`        | `md3e-Tooltip-tooltip`                    | Actual Base UI popup, compiled surface/motion and plain/rich semantics.                                          |
| `arrow`          | `md3e-Tooltip-arrow`                      | Base UI positioned Material caret, rendered only when arrow is true.                                             |
| `headline`       | `md3e-Tooltip-headline`                   | Rich-only nonempty headline, used as the default dialog name.                                                    |
| `body`           | `md3e-Tooltip-body`                       | title content in both variants.                                                                                  |
| `actions`        | `md3e-Tooltip-actions`                    | Rich-only nonempty actions.                                                                                      |
| `trigger`        | `md3e-Tooltip-trigger`                    | Existing native trigger child, including Button/IconButton's native root.                                        |
| `plain`, `rich`  | `md3e-Tooltip-plain`, `md3e-Tooltip-rich` | Resolved variant on portal root, trigger, popper, popup and optional caret.                                      |
| `open`           | `md3e-Tooltip-open`                       | Accepted open state on portal root, trigger and popup; removed when state closes, even if exit presence remains. |
| `disabled`       | `md3e-Tooltip-disabled`                   | Effective disabled/empty-title state on portal root, trigger and popup; never disables the child action.         |
| `persistent`     | `md3e-Tooltip-persistent`                 | Persistent rich mode on portal root, trigger and popup.                                                          |
| `noninteractive` | `md3e-Tooltip-noninteractive`             | Resolved plain-only disableInteractive/alias on portal root, trigger and popup.                                  |
| `withArrow`      | `md3e-Tooltip-withArrow`                  | Arrow prop enabled on portal root, trigger and popup. The optional caret still mounts only with popup presence.  |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Base UI owns actual collision side, transition presence, hover and focus; no mirrored styling state
is introduced. Variant and noninteractive structural rules use the stable class constants.

### Component tokens

Token names use `--md-comp-tooltip-<kebab-case-key>`. All are readonly exported names, consumed with
the exact existing system/literal fallback; the library never declares public defaults on a root,
child or inline style. General controls apply in both variants. A rich-specific control takes
precedence over its general counterpart, then that variant's original fallback.

| Token keys                                                                                                    | CSS target / exact default fallback                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `zIndex`                                                                                                      | Portal root and popper stacking: `1700`.                                                                                                                              |
| `maxWidth`, `richMaxWidth`                                                                                    | Popper inline limit: plain `200px`; rich `richMaxWidth` → `maxWidth` → `320px`. Both retain available-width/viewport constraints.                                     |
| `minWidth`, `minHeight`                                                                                       | Popup minimum inline/block sizes: `40px` (still limited by available width) / `24px`.                                                                                 |
| `padding`, `richPadding`                                                                                      | Popup padding: plain `4px 8px`; rich `richPadding` → `padding` → `12px 16px 8px`.                                                                                     |
| `borderRadius`, `richBorderRadius`                                                                            | Popup corners: plain extraSmall (`4px`); rich-specific → general → medium (`12px`).                                                                                   |
| `containerColor`, `richContainerColor`                                                                        | Shared popup/caret background: plain inverseSurface; rich-specific → general → surfaceContainer.                                                                      |
| `color`, `richColor`                                                                                          | Popup foreground: plain inverseOnSurface; rich-specific → general → onSurfaceVariant.                                                                                 |
| `boxShadow`, `richBoxShadow`                                                                                  | Popup elevation: plain `none`; rich-specific → general → existing elevation 2.                                                                                        |
| `fontFamily`, `fontSize`, `lineHeight`, `fontWeight`, `letterSpacing`                                         | Popup typography, inherited by body: bodySmall for plain, bodyMedium for rich; each uses its matching existing system font/size/line-height/weight/tracking fallback. |
| `headlineFontFamily`, `headlineFontSize`, `headlineLineHeight`, `headlineFontWeight`, `headlineLetterSpacing` | Rich headline typography: corresponding titleSmall system properties.                                                                                                 |
| `headlineGap`                                                                                                 | Headline bottom margin: `4px`.                                                                                                                                        |
| `linkColor`                                                                                                   | Links within body content: primary. This styles user-authored native links, not a library structural slot.                                                            |
| `actionsFontFamily`, `actionsFontSize`, `actionsLineHeight`, `actionsFontWeight`, `actionsLetterSpacing`      | Rich action-row typography: corresponding labelLarge system properties. Child components retain their own typography contract.                                        |
| `actionsGap`, `actionsMinHeight`, `actionsSpacing`, `actionsColor`                                            | Rich row gap `8px`, minimum block size `36px`, top margin `16px`, foreground primary.                                                                                 |

Tokens follow **physical DOM inheritance**: popup controls belong on a shared theme/portal host,
`slotProps.root`, `slotProps.popper` or `slotProps.tooltip`; a token only on the trigger cannot reach
the separate portal subtree. Put `zIndex` or `maxWidth` on an ancestor of the popper (or that slot),
not solely on the popup, and put caret-coupled `containerColor` on the popup or an ancestor. Part-local
headline/actions tokens may be set on those parts or ancestors. The library does not copy styles
between trigger and portal. Forced colors retains its system border/surface and reduced motion
retains transition removal. The fixed 16×8 caret, its side offsets and the own `offset` prop remain
coupled and are deliberately not exposed as independent geometry tokens.

For example, `slotProps={{ root: { style: { [tooltipTokens.containerColor]: '#17324d' } } }}`
changes the plain popup and caret through ordinary inherited custom properties. A plain application
class on `slotProps.tooltip` can override library styling from the documented app cascade layer.

Pre-test CSS discovery: `test-results/ui-review/css-customization/tooltip/invariants.initial.md`.
Source/type checks do not establish compiled/browser, visual, motion or accessibility signoff;
fresh built-package integration and independent QA are coordinated at the catalog level.
<!-- customization-contract:end -->
