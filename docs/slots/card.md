# Card slots

Card exposes one semantic `root` slot on its actual Surface element. The default tag follows
`component` (`div` by default); `slots.root` takes precedence. CardContent, CardActions, CardMedia
and CardActionArea remain independent public composition parts supplied through children, rather
than implicit interior wrappers. Their own slot contracts are documented separately.

```tsx
<Card
  component="article"
  variant="elevated"
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ variant, dragged }) => ({
      'id': 'trip-card',
      'aria-labelledby': 'trip-heading',
      'className': `trip-card-${variant}`,
      'data-dragging': dragged,
      'style': { padding: 16 },
    }),
  }}
>
  <h2 id="trip-heading">Mountain escape</h2>
</Card>
```

Own props are `component`, `variant`, `shape`, `dragged`, `children`, `slots` and `slotProps`.
Native attributes, ARIA/data attributes, `id`, `dir`, generic DOM events, `className`, `style` and
`ref` belong in `slotProps.root`. Card does not inherit the whole native element prop interface.
Card retains control of color/elevation/clipping through its MD3 variant; use Surface when these
need independent control.

`CardSlots`, `CardSlotProps` and `CardOwnerState` describe the slot API. `CardProps<C>` and
`CardSlotProps<C>` retain native event/ref types for the selected structural `component`, following
Surface's existing native tag union. A `slots.root` replacement retains that default prop contract;
its extra required props and polymorphic ref types are not inferred. Consumer adapters must forward
native props, children and ref to the actual element.

The root callback resolves once per render with `{ component, variant, shape, dragged }`. Defaults
are `{ component: 'div', variant: 'filled', shape: 'medium', dragged: false }`. It receives Card's
`elevated` variant rather than Surface's underlying `filled` presentation. Owner state and slot
configuration never become DOM attributes. Children and raw HTML are excluded from slot props.

Card classes merge with root classes, while native styles/events/ref flow through Surface to the
same node. Required Card and Surface data markers stay component-owned. Default filled/elevated/
outlined color and elevation, clipping, medium shape, controlled dragged appearance and default DOM
remain unchanged. Root replacement must preserve valid HTML and can deliberately alter appearance;
its own styles are the replacement author's responsibility.

Card is registered with the private native-slot composition bridge. A primitive or passive parent
can inject native decorations into its root while retaining the Card own API, child content,
consumer-first handler composition and both React 19 ref cleanup functions. Registered strict
own-prop-only root replacements receive native decorations through their own registered target.

No hook, client directive, event controller or runtime styling system is added. Static Card remains
RSC-compatible; native handlers and callback refs belong in consumer client code. Slot callbacks do
not use hooks, but functions must still respect server/client serialization boundaries.

## Official counterparts and adaptations

Accessed 2026-12-03:

- [MUI Card API](https://mui.com/material-ui/api/card/), reporting Material UI v9.6.0, describes a
  root part with Paper inheritance. It has no explicit interior slot table. This migration applies
  MUI's general root-slot convention to the existing Card container.
- [MUI structural customization](https://mui.com/material-ui/customization/overriding-component-structure/)
  guides replacement naming, slot callbacks and default-element prop typing. This package's explicit
  own-prop-only policy intentionally replaces MUI's additional top-level native forwarding.
- The API's exact linked [v9.6.0 Card implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Card/Card.js)
  and [versioned types](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Card/Card.d.ts)
  were requested but unavailable through the source browser. Implementation-source inspection is
  UNVERIFIED; no upstream code was copied and no source-level parity is claimed.
- [The Card design contract](../components/card.md) retains official MD3 sources, exact AndroidX
  revisions and the web adaptations for variant/state appearance and independent actions.

MUI `raised`, Paper elevation variants, `sx`, theme overrides, `.MuiCard-*` selectors and identical
DOM are outside this API. No action, content or media feature is invented solely to add a slot.

## Focused evidence

Initial discovery is retained in
`test-results/ui-review/all-slots-2026-12-02/card/invariants-initial-2026-12-03.md`.
Source type tests cover own-prop exclusion, callback state, replacement names and native ref typing.
Eight focused source SSR/runtime tests cover one-root variant composition, native attributes,
protected markers, replacement/child ordering, callbacks, composed handlers/ref cleanup, exact
Card/Surface native class forwarding and inherited/local token declarations.
Their source bundle substitutes class-name strings for style modules and does not establish CSS
extraction or visual conformance. Production builds, hydration, real browser input/image/motion,
forced colors, RTL and independent QA remain UNVERIFIED pending parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `cardClasses` / `CardClassKey` and `cardTokens` /
`CardTokenKey` from `/card` or the package root. All classes target the same existing native
Surface root, including polymorphic and replacement roots; consumer classes merge on that node.

| Key        | Stable class         | Target and condition                                                     |
| ---------- | -------------------- | ------------------------------------------------------------------------ |
| `root`     | `md3e-Card-root`     | Actual native Surface container; no extra Card wrapper.                  |
| `filled`   | `md3e-Card-filled`   | Root when variant=filled, including the default.                         |
| `elevated` | `md3e-Card-elevated` | Root when variant=elevated; Surface's underlying variant remains filled. |
| `outlined` | `md3e-Card-outlined` | Root when variant=outlined.                                              |
| `dragged`  | `md3e-Card-dragged`  | Root only while the controlled dragged prop is true.                     |

Surface's root/shape/color/elevation/variant/clip classes remain on the **same native element**.
Card's own variant classes distinguish the three Card appearances from Surface's two variants.
Direct-child primary-action selectors use `cardActionAreaClasses.root`; native `:disabled`,
`aria-disabled`, hover, active and focus-visible remain CSS inputs, not mirrored React state.
Compatibility data markers remain but are not public structural selectors.

### Component tokens

Declare these custom properties on the Card root or a physical ancestor. No public defaults are
written inline or redeclared on descendants. State-specific controls override delegated Surface
shadow controls only in their documented state. Omitted tokens preserve existing appearance.

| Key                        | CSS custom property                          | Consumption and fallback                                                                                                                                                        |
| -------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `disabledContainerColor`   | `--md-comp-card-disabled-container-color`    | Background inherited privately by a disabled primary action: surfaceContainerHighest for filled; surface for elevated/outlined. Does not disable Card or sibling controls.      |
| `focusOutlineColor`        | `--md-comp-card-focus-outline-color`         | Outlined Card border while a direct enabled primary action is focus-visible; then Surface outlineColor, then onSurface. The action's inset focus ring remains separately owned. |
| `hoverBoxShadow`           | `--md-comp-card-hover-box-shadow`            | Shadow while a direct enabled primary action is hovered and not focus-visible. Filled/outlined fall back to delegated Surface level1 shadow; elevated falls back to level2.     |
| `elevatedHoverBoxShadow`   | `--md-comp-card-elevated-hover-box-shadow`   | Elevated-only hover shadow, then hoverBoxShadow, then delegated Surface level2 shadow.                                                                                          |
| `draggedBoxShadow`         | `--md-comp-card-dragged-box-shadow`          | Controlled dragged shadow for filled/outlined; then delegated Surface level3 shadow. Also acts as the general elevated dragged override.                                        |
| `elevatedDraggedBoxShadow` | `--md-comp-card-elevated-dragged-box-shadow` | Elevated-only dragged shadow, then draggedBoxShadow, then delegated Surface level4 shadow.                                                                                      |

### Delegated Surface controls

Card does not duplicate Surface tokens for its resting skin. Import `surfaceTokens` from `/surface`:

- `containerColor` / `color` customize the selected variant's resting container/foreground;
  `outlinedContainerColor` / `outlinedColor` take precedence on outlined cards.
- `borderRadius` overrides the selected shape; `outlineWidth` / `outlineColor` control the border.
  Outlined keyboard focus uses Card focusOutlineColor first, then Surface outlineColor.
- `boxShadow` is the general shadow override. Surface `elevation0Shadow` through
  `elevation4Shadow` take precedence for the actual state level: resting and focus/press use 0
  (filled/outlined) or 1 (elevated); hover uses 1 or 2; dragged uses 3 or 4. A Card state-specific
  shadow token takes precedence over those Surface controls in that state.

Every delegated level falls back to Surface boxShadow and then the original MD3 shadow. Root and
ancestor values inherit normally, including through public child parts. Card's disabled-action
background remains a separate control; changing the resting container does not implicitly change
disabled presentation. Forced colors intentionally keeps Canvas/CanvasText boundaries and no
shadow, even when Card is dragged or custom shadows are supplied. Reduced motion removes Card's
finite shadow transition. Use one ordinary `slotProps.root.className` for local overrides; do not
target private hashes or repeat classes for specificity.

```css
@layer app {
  .trip-card-scope {
    --md-comp-surface-border-radius: 20px;
    --md-comp-surface-container-color: #f2ecff;
    --md-comp-card-hover-box-shadow: 0 3px 12px #27134a33;
    --md-comp-card-dragged-box-shadow: 0 8px 24px #27134a44;
    --md-comp-card-disabled-container-color: #e5ddef;
  }
}
```

The dated initial invariants and scoped verification report live under
`test-results/ui-review/css-customization/card/`. Source SSR/types cannot establish fresh CSS
extraction, browser state/cascade/geometry, image review, RSC or independent QA. Root state-style
integration additionally requires CardActionArea to attach its declared stable native root class
on both button and link branches; that public part has a separate implementation owner.
<!-- customization-contract:end -->
