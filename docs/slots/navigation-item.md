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
tokens and stable semantic classes. Import readonly `navigationItemClasses` / `NavigationItemClassKey`
and `navigationItemTokens` / `NavigationItemTokenKey` from any navigation family entry or the package
root. Every class below targets an existing native element; replacements must forward it there.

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
| `selected`        | `md3e-NavigationItem-selected`        | Root when its actual context-derived or explicit selection is current.                  |
| `disabled`        | `md3e-NavigationItem-disabled`        | Root when own `disabled` is true; native disabled/ARIA semantics remain authoritative.  |
| `withIcon`        | `md3e-NavigationItem-withIcon`        | Root when either icon prop is non-null.                                                 |
| `withLabel`       | `md3e-NavigationItem-withLabel`       | Root when `label ?? children` is non-null.                                              |
| `link`            | `md3e-NavigationItem-link`            | Root in the existing href/anchor mode, including a disabled link without href.          |
| `rippleDisabled`  | `md3e-NavigationItem-rippleDisabled`  | Root when own `disableRipple` is true; keyboard focus feedback remains.                 |

Hover, pressed and focus-visible are browser-owned CSS states, not mirrored React state or additional
class keys. Existing diagnostic attributes remain for compatibility, not structural customization.
The private inline clipping span is still owned; replacing the label wrapper does not remove its
clipping/wrapping behavior. No public token is declared as a default on descendants.

### Component tokens

Each map value is `--md-comp-navigation-item-` plus the suffix below. Tokens inherit physically from
an ancestor/root or a particular native slot. Root tokens are recommended for coupled geometry and
both label copies; a local label style cannot update its sibling stacked copy. Bar/Rail/Drawer
tokens supply contextual defaults only: Item public specific/general values always precede private
composition defaults and the original system/literal fallback. Disabled-specific colors precede
general colors and never consume selected-specific colors.

| Key                       | CSS suffix                   | Meaning and unchanged fallback                                                                                                                 |
| ------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`                   | `color`                      | Inherited destination foreground: `onSurfaceVariant`; Drawer enabled unselected interaction uses its contextual `onSurface`.                   |
| `selectedColor`           | `selected-color`             | Selected destination foreground: specific, then `color`, then the parent's active-label role.                                                  |
| `disabledColor`           | `disabled-color`             | Disabled foreground: specific, then `color`, then `onSurface` at 38% opacity.                                                                  |
| `iconColor`               | `icon-color`                 | Icon foreground, `onSurfaceVariant`; Drawer enabled unselected interaction follows the destination foreground.                                 |
| `selectedIconColor`       | `selected-icon-color`        | Selected icon: specific, then `iconColor`, then the parent's active-icon role.                                                                 |
| `disabledIconColor`       | `disabled-icon-color`        | Disabled icon: specific, then `iconColor`, then inherited destination foreground.                                                              |
| `labelFontFamily`         | `label-font-family`          | General text family for both label copies, and general fallback below badge-specific family. Original labels use `labelMedium`.                |
| `labelFontSize`           | `label-font-size`            | General label size, also the badge-specific size fallback. Original labels use `labelMedium`.                                                  |
| `labelLineHeight`         | `label-line-height`          | General label line height, also the badge-specific line-height fallback. Original labels use `labelMedium`.                                    |
| `labelFontWeight`         | `label-font-weight`          | General label weight, also the badge-specific weight fallback. Original labels use `labelMedium`.                                              |
| `labelLetterSpacing`      | `label-letter-spacing`       | General label tracking, also the badge-specific tracking fallback. Original labels use `labelMedium`.                                          |
| `selectedLabelFontWeight` | `selected-label-font-weight` | Selected inline/stacked label weight, then general weight. Baseline Bar/Rail stacked labels retain contextual `700`; inline role is unchanged. |
| `badgeFontFamily`         | `badge-font-family`          | Badge-specific family, then general label family, then original `labelSmall` (`labelLarge` inside Drawer).                                     |
| `badgeFontSize`           | `badge-font-size`            | Badge-specific size, then general label size, then original badge role.                                                                        |
| `badgeLineHeight`         | `badge-line-height`          | Badge-specific line height, then general label line height, then original badge role.                                                          |
| `badgeFontWeight`         | `badge-font-weight`          | Badge-specific weight, then general label weight, then original badge role.                                                                    |
| `badgeLetterSpacing`      | `badge-letter-spacing`       | Badge-specific tracking, then general label tracking, then original badge role.                                                                |
| `badgeGap`                | `badge-gap`                  | Expanded Rail inline badge margin (`8px`) or Drawer leading badge padding (`12px`). Stacked badge placement remains separate.                  |
| `minHeight`               | `min-height`                 | Destination minimum block size, retaining a native `48px` floor; otherwise parent's item height.                                               |
| `paddingBlockStart`       | `padding-block-start`        | Destination top padding, otherwise parent's original item padding. Icon-only items retain zero block padding.                                  |
| `paddingBlockEnd`         | `padding-block-end`          | Destination bottom padding, otherwise parent's original item padding. Icon-only items retain zero block padding.                               |
| `paddingInline`           | `padding-inline`             | Destination inline padding, otherwise parent's inset/expansion channel.                                                                        |
| `indicatorMinWidth`       | `indicator-min-width`        | Surface/pill minimum inline size, otherwise parent's original minimum width.                                                                   |
| `indicatorHeight`         | `indicator-height`           | Surface/pill minimum block size, otherwise parent's original height.                                                                           |
| `indicatorPaddingInline`  | `indicator-padding-inline`   | Surface inline padding, otherwise parent's original padding; also positions stacked badges.                                                    |
| `indicatorShape`          | `indicator-shape`            | Surface/indicator and inline focus-ring corners, full (`9999px`).                                                                              |
| `iconSize`                | `icon-size`                  | Icon flex basis and both dimensions (`24px`); stacked badge offset retains three-quarters of the icon width beyond surface padding.            |
| `inlineLabelGap`          | `inline-label-gap`           | Inline label leading margin, otherwise parent's reveal/gap channel, including zero for iconless Drawer.                                        |
| `bottomLabelGap`          | `bottom-label-gap`           | Stacked label top margin, otherwise parent's reveal/gap channel.                                                                               |
| `indicatorColor`          | `indicator-color`            | Decorative current indicator fill, `secondaryContainer`; disabled indicator remains hidden.                                                    |
| `stateLayerColor`         | `state-layer-color`          | Surface hover/focus/press layer fill, otherwise parent's state-layer role. Existing 8%/10% opacity remains.                                    |
| `selectedStateLayerColor` | `selected-state-layer-color` | Selected surface state layer: specific, then general, then parent's state-layer role.                                                          |
| `focusColor`              | `focus-color`                | Both keyboard focus frames, `secondary`. Forced colors retain `Highlight`.                                                                     |
| `focusWidth`              | `focus-width`                | Resting focus stroke, `3px`; the existing 500ms pulse doubles it at its midpoint.                                                              |
| `focusShape`              | `focus-shape`                | Stacked outer focus-frame corners, medium (`12px`); inline frame follows `indicatorShape`.                                                     |
| `inlineFocusOffset`       | `inline-focus-offset`        | Inline focus outline gap, `2px`.                                                                                                               |

The five inline label typography values resolve on the actual label wrapper, not the root: expanded
Rail/Drawer retain `labelLarge` while the hidden stacked copy retains `labelMedium`. Badge typography
likewise resolves on the actual badge, preserving Drawer context below all public values. Baseline
selected stacked weight and Drawer interactive foreground/icon resolve on their actual consumers.
These effective aliases are private implementation details, not additional public controls.

General tokens work from nested ancestors without a theme provider. Portaled items inherit only from
their physical portal/theme ancestors or native slots; no computed styles are copied from triggers.
Ordinary unlayered application slot classes, or classes in a layer after `md3e`, override library
rules in either stylesheet order without repeated selectors or important declarations. Custom
typography/geometry may exceed Material defaults; consumers own the readability of such overrides.
<!-- customization-contract:end -->
