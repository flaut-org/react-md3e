# ChipSet slots

ChipSet declares `children`, `disabled`, `orientation`, `loopFocus`, `slots` and `slotProps`.
Native HTML attributes, generic DOM handlers, id, dir, className, style, ARIA/data and ref belong in
`slotProps.root`. That required slot must provide a nonempty `aria-label` or `aria-labelledby`.

| Slot | Default | Purpose                                                                 |
| ---- | ------- | ----------------------------------------------------------------------- |
| root | div     | The existing actual Base UI Toolbar root containing the authored chips. |

There is no additional label, item, action, selected-icon or removal host in ChipSet. Each Chip
owns its parts and their [separate slot contract](chip.md). The existing hidden direction anchor
remains an internal implementation detail; replacing it is not a public feature.

`ChipSetSlots`, `ChipSetSlotProps`, `ChipSetRootSlotProps` and `ChipSetOwnerState` describe this API.
Root props accept an object or an owner-state callback. The callback resolves once per render and
receives normalized `disabled=false`, `orientation='horizontal'` and `loopFocus=true`, or the supplied
own configuration. ChipSet does not own chip selection, open state or an additional state mirror.

```tsx
<ChipSet
  orientation="horizontal"
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ disabled }) => ({
      'aria-label': 'Flight filters',
      'id': 'flight-filters',
      'dir': 'rtl',
      'className': 'flight-filters',
      'data-disabled-copy': disabled,
    }),
  }}
>
  <Chip kind="filter" label="Nonstop" defaultSelected />
  <Chip kind="filter" label="Baggage" />
</ChipSet>
```

The resolved native root direction is supplied before the existing DirectionProvider and toolbar
primitive. Inherited HTML direction remains supported by the existing hidden anchor. Base UI stays
the actual roving-focus primitive, preserving orientation, loopFocus and disabled context. Home/End
continue to select the first/last enabled primary or removal control belonging to this group, skipping
nested ChipSets. Grouping does not select chips or create form fields.

Classes/styles compose with the compiled group class. Native handlers compose consumer-first;
preventDefault retains the existing cancellation behavior. Root ref reaches the primitive's native
host through its render composition, including a registered own-prop-only library root. Required
role=toolbar, orientation, disabled state and structural data attributes remain component-owned.
Authored children remain unchanged; slot props cannot replace them or inject raw HTML.

Replacements must forward native props, children and ref to a semantically compatible container.
The root's props/ref remain div-typed by default, rather than inferring arbitrary replacement-specific
required props or polymorphic ref types. Define a consumer adapter for extra required configuration.
No host wrapper, CSS rule, runtime styling provider, effect, selection store or client boundary was
added. ChipSet retains its existing client boundary because keyboard interaction and inherited
direction require browser behavior. Function-valued slots/props must obey React serialization rules.
The [Chip design document](../components/chip.md) retains MD3 geometry, motion and source provenance.

## Material UI comparison and sources

Reviewed 2026-12-03:

- [MUI Chip API](https://mui.com/material-ui/api/chip/), current v9.6.0: individual Chip root/label
  slots and native decoration. MUI does not expose a standalone ChipSet in its component catalog.
- [MUI Toolbar API](https://mui.com/material-ui/api/toolbar/), current v9.6.0: the closest grouping
  root anatomy, ordinary children and native root semantics. Its dense/regular/gutters entries are
  styling rules, not extra host nodes.
- [MUI component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  root replacement, native slot props, default-host typing and forwarding responsibilities.
- [Base UI Toolbar](https://base-ui.com/react/components/toolbar), installed 1.9.0: actual toolbar
  primitive, orientation, disabled state, render composition and loopFocus.
- [WAI-ARIA toolbar pattern](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): named toolbar,
  roving tab sequence and orientation-specific navigation. The library keeps its documented
  ChipSet behavior for small groups; the APG recommends three or more controls for a toolbar.

The API-linked [MUI v9.6.0 Toolbar implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Toolbar/Toolbar.js)
returned an access error in the web tool and was not inspected. The accessible official API and
structure guide establish the comparison; no MUI source was copied. ChipSet's root slot extends
that pattern rather than claiming a matching standalone MUI API. MD2 variants, MUI classes/sx,
theme context, top-level native forwarding and inert child slots are not added.

## Verification boundaries

Dated initial invariants, retained first-run diagnostics, justified oracle amendments and scoped
results live under `test-results/ui-review/all-slots-2026-12-02/chip-set/`. Strict local-source types
and five source SSR/native-adapter checks cover named roots, default anatomy, individual chip
composition, normalized callbacks, registered/native replacements, direction, handler veto and ref
transport. The source harness stubs extracted class strings; it does not establish CSS extraction
or geometry. Base UI intentionally omits forwarded-ref merging during SSR, so manual SSR-native ref
attachment is not a browser lifecycle oracle. Actual native attachment/cleanup remains a browser
check. No image was captured or inspected in this component task.

Production declarations, final CSS/package builds, actual keyboard/focus/removal/refs, responsive/RTL
geometry, normal/reduced intermediate motion, viewed images, hydration/RSC integration and independent
QA remain UNVERIFIED pending parent integration. Figma parity, physical devices, assistive technology
and unexecuted browser engines are not claimed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `chipSetClasses`, `ChipSetClassKey`, `chipSetTokens` and
`ChipSetTokenKey` from the Chip family entry or the package root. Both maps are readonly literals;
their key types are finite unions. Styling adds no DOM, runtime CSS, hooks or client boundary.

| Key    | Stable class        | Target and purpose                                                      |
| ------ | ------------------- | ----------------------------------------------------------------------- |
| `root` | `md3e-ChipSet-root` | The existing actual Base UI Toolbar root containing the authored chips. |

The root class is mounted on the actual Toolbar host, including native, forwarding and registered
library replacements; consumer classes compose with it. Orientation and disabled state remain
Base UI/ARIA-owned CSS inputs, not speculative styling state or extra public class keys. The root
also scopes Chip's inherited disabled presentation, including passive/readOnly chips.

### Component tokens

Set these properties on `slotProps.root.style`, a root class or a physical DOM ancestor. Every
default is a consumption-site fallback, never a public-property declaration that shadows an
ancestor. Root-local values override inherited values. Dimensions require CSS units.

| Token key              | CSS custom property                         | Control and fallback                                                |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------- |
| `columnGap`            | `--md-comp-chip-set-column-gap`             | Flex column gap, 8px.                                               |
| `rowGap`               | `--md-comp-chip-set-row-gap`                | Flex row gap, 16px; also the main-axis gap in vertical orientation. |
| `paddingBlock`         | `--md-comp-chip-set-padding-block`          | Block-axis padding, 8px.                                            |
| `focusIndicatorColor`  | `--md-comp-chip-set-focus-indicator-color`  | Toolbar root keyboard-focus outline, system secondary color.        |
| `focusIndicatorWidth`  | `--md-comp-chip-set-focus-indicator-width`  | Toolbar root focus outline width, 3px.                              |
| `focusIndicatorOffset` | `--md-comp-chip-set-focus-indicator-offset` | Toolbar root focus outline offset, 3px.                             |

Horizontal groups wrap and center their chips; vertical groups stack and align at inline start.
These tokens change spacing, not the orientation prop or its keyboard axis. Child Chip appearance,
selection, typography and touch targets use [Chip's contract](chip.md), not child defaults declared
by ChipSet. The default 32px Chip with a 48px touch target uses the 16px row gap and 8px block padding
to avoid overlapping adjacent rows and contain block-axis hit expansion. If increasing
`chipTokens.touchTargetSize`, increase row gap and block padding as needed for the authored content;
ChipSet does not read or copy child styles at runtime.

Use `slotProps.root.className` for ordinary layout/focus overrides; the `md3e` layer allows a single
consumer class to override the library regardless of stylesheet arrival order. The root outline is
shown on `:focus-visible` (for example after all removable children disappear), not whenever a child
has focus. Chip owns the focused child outline. Browser forced colors remain native; ChipSet adds
no animation, and reduced motion does not alter group layout.
<!-- customization-contract:end -->
