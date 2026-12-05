# NavigationItem slots

NavigationItem declares its own destination API: `children`, `label`, `icon`, `selectedIcon`,
`badge`, `disabled`, `disableRipple`, `component`, `href`, the mutually exclusive `value` or
`selected` selection contract, `slots` and `slotProps`. It no longer inherits a native HTML
interface. Generic events, accessible naming, id, dir, className, style and ref belong in
`slotProps.root`; native link target/rel/download also belong there.

`NavigationItemSlots`, `NavigationItemSlotProps` and `NavigationItemOwnerState` describe the API.
They are available through the navigation family entries and package root after integration.

| Slot            | Default                        | Purpose                                                                                 |
| --------------- | ------------------------------ | --------------------------------------------------------------------------------------- |
| root            | button or href-selected anchor | Existing interactive destination, retaining Base UI Button for button behavior.         |
| label           | span                           | Existing inline label wrapper, containing the owned clipping span and destination text. |
| surface         | span                           | Existing pill/content surface containing indicator, icon, label and badge.              |
| indicator       | span                           | Existing decorative current-destination indicator.                                      |
| icon            | span                           | Existing decorative icon wrapper; selectedIcon/icon content follows current selection.  |
| bottomLabel     | span                           | Existing stacked visual label copy, always hidden from assistive technology.            |
| badge           | span                           | Existing authored status-content wrapper; present only when badge is supplied.          |
| ripple          | span                           | Existing decorative ripple host, retaining the internal ripple ref.                     |
| focusRing       | span                           | Existing decorative outer keyboard-focus ring.                                          |
| inlineFocusRing | span                           | Existing decorative inline keyboard-focus ring inside the surface.                      |

Root and label match MUI BottomNavigationAction names. The remaining slots expose existing MD3
anatomy shared by bar, rail and drawer items. They introduce no wrapper or extra focus target.
Label's inner clipping span remains owned; there is no phantom transition or adapter slot.

```tsx
<NavigationItem
  href="/saved"
  selected={pathname === '/saved'}
  icon={<SavedIcon />}
  selectedIcon={<FilledSavedIcon />}
  label="Saved trips"
  slots={{ label: 'strong', badge: 'em' }}
  slotProps={{
    root: { id: 'saved-destination', ref: destinationRef, target: '_self' },
    label: ({ selected }) => ({ 'data-current-copy': selected }),
    indicator: { className: 'destination-indicator' },
  }}
/>
```

Every slot accepts a native-prop object or owner-state callback. Each rendered part resolves its
callback once per render; absent icon/label/bottomLabel/badge parts do not resolve theirs. Owner
state contains the normalized current `selected` value from the existing navigation selection
context or explicit router-selected mode, the supplied `value`, own `disabled`/`disableRipple`,
resolved label (`label ?? children`), icon/selectedIcon/badge/children and component/href/link mode.
It does not add hover, focus, animation progress or a second selection state store. The own
disabled prop controls availability; setting native slot disabled=false cannot enable it, and
slot disabled=true is not a second availability API. Use the own prop to disable an item.

The ordinary classes/styles compose with defaults. Consumer native handlers run before the existing
selection/ripple action; preventing the click cancels selection and native navigation. Native button
type remains button, current-route aria-current and required data markers remain owned, and
disabled links lose href, expose aria-disabled and leave the Tab order. Decorative icon, indicator,
ripple, focus rings and stacked label retain aria-hidden and cannot add independent tab stops.
The inline label and authored badge retain their content. Slots cannot supply children or raw HTML.

Root `slots.root` takes precedence over `component`; own href still chooses navigation mode and
precedes a native href. Compatible router components continue to use `component` plus `href`.
Root slot typing follows `NavigationItemProps<typeof RouterLink>` or the href overload; interior
parts remain span-typed. Replacement-specific required-prop inference from `slots` alone is not
introduced. Replacements must forward native props, children and ref to semantically compatible
nodes and retain valid nesting. Registered own-prop library components use the shared native-slot
bridge within the same React module graph; an arbitrary interactive component is not automatically
a compatible decorative span or anchor.

The existing Base UI Button, navigation context and keyboard reveal helper retain ownership of
interaction. Tab visits enabled destinations. Rail/drawer arrows and Home/End move focus without
selecting; native link modifiers, non-self targets and downloads do not change the current destination
in the original page. Link callbacks, classes, native props/ref and custom root children survive the
bridge. Root and ripple refs preserve their existing composition and React19 cleanup contract.

CSS, finite motion, RTL layout, selection label phases and client boundaries remain those of the
[navigation design contract](../components/navigation.md). This is already an interactive client
entry; slot support adds no client boundary, styling runtime or theme provider. Event/ref/state
callbacks require an appropriate client consumer. Across an RSC boundary, use serializable native
tag strings or client component adapters that forward native props/ref.

## Material UI references and differences

Accessed 2026-12-03:

- [MUI BottomNavigationAction API](https://mui.com/material-ui/api/bottom-navigation-action/), page
  v9.6.0: `root` and `label` slots, state callbacks and destination content conventions.
- [MUI ListItemButton API](https://mui.com/material-ui/api/list-item-button/), page v9.6.0: closest
  drawer-item button/link and selected/disabled composition conventions.
- [MUI component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/):
  root/interior replacements, default native slot typing and owner-state callback pattern.
- API-linked versioned [BottomNavigationAction implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/BottomNavigationAction/BottomNavigationAction.js)
  was requested but inaccessible through the web tool; its contents were not inspected or copied.
- [Base UI Button](https://base-ui.com/react/components/button), installed 1.9.0 source: actual
  native-button adaptation/render/disabled behavior. Base UI internals remain private.

MUI's showLabel, implicit child-index values, arbitrary object values, top-level native forwarding,
theme/classes/sx, MD2 appearance and exact internal DOM are not introduced. The existing explicit
string/number values and optional router-owned selected mode remain. MD3 uses a navigation landmark
with aria-current destinations, not tabs/panels or toggles. No MUI implementation or icon was copied.
Live MD3 text browsing returned a JavaScript-required shell; this migration does not establish
fresh Figma access, pixel parity or native motion equivalence.

## Verification boundaries

Initial dated invariants, original source failures, justified oracle amendments and final scoped
results live under `test-results/ui-review/all-slots-2026-12-02/navigation-item/`. Focused source types
cover own/native separation, default button and anchor refs, router-specific root props, callback
state and valid slot names. Six SSR/native-adapter probes cover default hierarchy, zero-valued/current
selection, all parts/callbacks, native attributes and semantics, icon-only naming, modifiers,
cancellation, disabled links, registered roots and root/ripple ref transport.

Source runtime tests use stub class constants, not compiled CSS. Base UI deliberately omits forwarded
refs in SSR without document; actual Base UI button-root DOM attachment/cleanup remains UNVERIFIED.
Direct anchor/ripple manual ref invocation establishes transport only. Browser keyboard/focus/touch,
real rerenders, form/navigation integration, responsive/RTL geometry, viewed images, normal/reduced
intermediate motion, CSS extraction, emitted declarations, hydration/RSC streaming, independent QA,
Figma parity and unexecuted browser engines remain UNVERIFIED pending parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `navigationItemClasses` from the component's public entry or the package root.

| Key               | Stable class                          | Target and purpose                                                                      |
| ----------------- | ------------------------------------- | --------------------------------------------------------------------------------------- |
| `root`            | `md3e-NavigationItem-root`            | Existing interactive destination, retaining Base UI Button for button behavior.         |
| `label`           | `md3e-NavigationItem-label`           | Existing inline label wrapper, containing the owned clipping span and destination text. |
| `surface`         | `md3e-NavigationItem-surface`         | Existing pill/content surface containing indicator, icon, label and badge.              |
| `indicator`       | `md3e-NavigationItem-indicator`       | Existing decorative current-destination indicator.                                      |
| `icon`            | `md3e-NavigationItem-icon`            | Existing decorative icon wrapper; selectedIcon/icon content follows current selection.  |
| `bottomLabel`     | `md3e-NavigationItem-bottomLabel`     | Existing stacked visual label copy, always hidden from assistive technology.            |
| `badge`           | `md3e-NavigationItem-badge`           | Existing authored status-content wrapper; present only when badge is supplied.          |
| `ripple`          | `md3e-NavigationItem-ripple`          | Existing decorative ripple host, retaining the internal ripple ref.                     |
| `focusRing`       | `md3e-NavigationItem-focusRing`       | Existing decorative outer keyboard-focus ring.                                          |
| `inlineFocusRing` | `md3e-NavigationItem-inlineFocusRing` | Existing decorative inline keyboard-focus ring inside the surface.                      |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
