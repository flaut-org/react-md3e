# Navigation bar, rail and drawer

Use `NavigationBar`, `NavigationRail`, or `NavigationDrawer` to present destinations. All three
accept `NavigationItem` children. Import from the package root, `/navigation-bar`,
`/navigation-rail`, or `/navigation-drawer`. Each subpath exports NavigationItem and its types
and loads its compiled CSS. The examples use icons supplied by the application.

Pass native attributes, the accessible name, direction, and ref through `slotProps.root`.
See the slot guides for [NavigationBar](../slots/navigation-bar.md),
[NavigationRail](../slots/navigation-rail.md), [NavigationDrawer](../slots/navigation-drawer.md),
and [NavigationItem](../slots/navigation-item.md).

```tsx
import { NavigationBar, NavigationItem } from '@flaut-travel/react-md3e/navigation-bar';

<NavigationBar
  defaultValue="home"
  slotProps={{
    root: {
      'aria-label': 'Main destinations',
    },
  }}
>
  <NavigationItem value="home" icon={<HomeIcon />} selectedIcon={<FilledHomeIcon />}>
    Home
  </NavigationItem>
  <NavigationItem value="saved" icon={<SavedIcon />}>
    Saved
  </NavigationItem>
  <NavigationItem value="account" icon={<AccountIcon />}>
    Account
  </NavigationItem>
</NavigationBar>;
```

## Selection and destination semantics

Every root requires a nonempty `aria-label` or `aria-labelledby` in `slotProps.root`. `value`, `defaultValue` and
`onChange(event, value)` support controlled/uncontrolled string or number values; null means no
current destination. With neither value supplied, selection starts empty. Prefer an explicit
initial value for the current route. Activating the current item does not deselect it or notify
again. Changes can be canceled by returning false or newly preventing the native event. Preventing
the item's own click also cancels selection. Filtering a destination does not clear its value.

Alternatively, supply `selected` on items without `value` to let the router own current-route
presentation. Types reject combining the two selection contracts on one item. Unique values and
the application's routing policy belong to the consumer.

NavigationItem uses a native button by default and always has type=button. `href` renders a native
anchor; `component` supports compatible router components that forward native props and refs.
Links keep native context menus, Enter activation, downloads and new-tab behavior. Modified clicks,
download links and non-self targets do not change current-destination state in the original page.
Canceled root selection also prevents link navigation. Disabled links have no href and leave the
Tab order. Disabled buttons use Base UI Button semantics.
For a non-link destination, a custom `component` or `slots.root` must forward its attributes, events and ref
to the same DOM node. On hydration, the actual host determines button behavior: a `button` stays native,
while a forwarded `div` gets the same button role, Enter/Space activation and disabled state as `component="div"`.

Navigation is a named navigation landmark; the current item has `aria-current="page"`. These are
destinations, without tab/panel, listbox or toggle semantics. Tab visits each enabled item. Rail and
drawer also support Up/Down and Home/End, skipping disabled items, wrapping at the ends and
moving focus without selection. Space/Enter activate buttons; links preserve native Enter behavior
and native Space scrolling. Arrow reveal scrolls only the owning navigation container.

`label` takes precedence over inline children. `icon`, `selectedIcon` and `badge` provide decorative
icon and consumer-owned status slots. If there is no visible label, supply an accessible name;
official guidance recommends short visible labels for all destinations. Keep slots noninteractive.
The ordinary inline label supplies the accessible text; a separate aria-hidden visual copy is used
for stacked labels so cross-fading does not announce the destination twice. Badge content can supply
additional accessible text; the separate Badge component's indicator is decorative, so include its
meaning in the item's name when appropriate with automatically loaded Badge CSS.
`disableRipple` keeps focus feedback. Native attributes, className, style and element refs belong
in the relevant native slot; use `slotProps.root` for an item's actual button/link.

## NavigationBar

| Prop           | Default / behavior                                     |
| -------------- | ------------------------------------------------------ |
| `variant`      | flexible; baseline retains the taller Material You bar |
| `iconPosition` | auto; top stacks labels, start places them inline      |
| `position`     | static; fixed/sticky pin to the logical bottom edge    |

The flexible container is 64px high before the safe-area inset. Vertical items use a 56×32px pill,
24px icons, 4px indicator-to-label gap, labelMedium and 6px top/bottom space. Horizontal items use
40px pills, 20px inline padding, 4px icon-label gap and 12px top/bottom space. Vertical targets divide
the available width; horizontal items hug their content with 8px outer item insets. They center
when they fit and align to the logical start when they overflow, so native scrolling and keyboard
focus can reveal both ends in LTR and RTL. When a browser leaves a keyboard-focused destination
partially clipped, NavigationItem scrolls only the bar to reveal it. This does not change selection
or reposition a target during a pointer press. Bar labels stay on one line without ellipses.
Use short labels and the recommended 3–5 destinations.

The baseline bar is 80px high, with 64×32px pills, 12px top/16px bottom spacing and an onSurface,
bold selected label. It always uses vertical items. Flexible selected labels use secondary when
stacked and onSecondaryContainer when inline. Both use secondaryContainer indicators,
onSecondaryContainer active icons, onSurfaceVariant inactive content and surfaceContainer surfaces.

Auto uses a native media query generated through createBreakpointQueries from the default theme's
sm=600px breakpoint. Runtime breakpoint-variable overrides do not rewrite that compiled condition;
explicitly control iconPosition when the application has different responsive rules. No client
media/style observer is installed. Fixed/sticky positioning is opt-in, with safe-area bottom padding.

## NavigationRail

In a Client Component, store the expanded state in `expanded` and the selected value in `destination`.
The two states change independently:

```tsx
<NavigationRail
  expanded={expanded}
  value={destination}
  onChange={(_event, next) => setDestination(next)}
  header={
    <IconButton
      slotProps={{
        root: {
          'aria-label': 'Toggle navigation',
          'aria-controls': 'main-rail',
          'aria-expanded': expanded,
          'onClick': () => setExpanded(!expanded),
        },
      }}
    >
      <MenuIcon />
    </IconButton>
  }
  slotProps={{
    root: {
      'id': 'main-rail',
      'aria-label': 'Main destinations',
    },
  }}
>
  <NavigationItem value="home" icon={<HomeIcon />}>
    Home
  </NavigationItem>
  <NavigationItem value="saved" icon={<SavedIcon />}>
    Saved
  </NavigationItem>
</NavigationRail>
```

The Expressive rail defaults to 96px when collapsed. The expanded rail fits its contents between
220px and 360px. Set `--md-comp-navigation-rail-expanded-width` on the rail or an ancestor to
choose a width within those limits. Standard expansion is controlled by `expanded`, keeping the same DOM,
selection and focus. Native intrinsic-size interpolation animates width without an observer.
Expanded labels can wrap and increase row height. Wrapping is enabled after expansion settles so
words stay on one line during the reveal. Type is never shrunk and labels are not replaced with
ellipses. Use short one-word labels, or an
intentional line break when needed.

Collapsed rows have a 64px minimum height and 4px between items, 56×32px indicators, 24px icons,
labelMedium, 4px indicator-label gap and secondary selected labels. Expanded rows have a 56px
minimum height, labelLarge, 8px icon-label gap, onSecondaryContainer selected labels and 20px outer
item insets; icons start at 36px. `indicator="content"` (default) hugs icon/label/status;
`fullWidth` fills the width inside those insets. Collapsed targets span the rail; expanded content
targets hug their pills, so the unused row space neither highlights nor activates a destination.
The same expansion progress moves the outer inset from target padding to margin, keeping icons
and stacked labels anchored. Shared navigation defaults use zero-specificity selectors so loading
another family's CSS later cannot reset those insets or alignment. Badges move
from the upper icon corner to after the inline label, with an 8px web spacing adaptation.

Top padding is 44px, bottom padding 8px. Optional header/footer accept application controls; the
header has 8px between controls and 40px before destinations. Its 4px menu-button inset centers this
library's 48px interactive target on the destination icons. Embedded FABs use level-0 elevation,
or level 1 on hover. Compose ExtendedFab with
`extended={expanded}` if desired. `alignment` is start (default), center or end, applying to the
destination block while the header stays above it. Give the rail a bounded parent height to fill.
The standard rail defaults to the `surface` role. Set `--md-comp-navigation-rail-container-color`
to use `surfaceContainer` instead. The legacy `--md-navigation-rail-expanded-width` and
`--md-navigation-rail-container-color` properties remain fallbacks.

`appearance="baseline"` keeps the Material You 80px rail, 56px minimum targets, 4px block padding
and bold onSurface selected labels. It cannot expand. `hideWhenCollapsed` hides a standard expressive
rail when expanded is false; keep a menu trigger available elsewhere in that composition.

`variant="modal"` renders a hidden-when-closed expanded rail. It uses open/defaultOpen and the modal
contract below; expanded is not a separate modal state. Its surface is surfaceContainer, inward
corners are 16px and elevation is level 2. A persistent collapsed rail behind a modal can be composed
by the application with shared controlled selection. Automatic responsive rail/drawer replacement
is application layout policy and is not inferred from viewport observers.

## NavigationDrawer and modal contract

Google retains navigation drawer as a baseline component and recommends expanded rail after the
Expressive update. This library preserves that distinction.

```tsx
<NavigationDrawer
  trigger={<button type="button">Open navigation</button>}
  header="Mail"
  defaultValue="inbox"
  slotProps={{
    root: {
      'aria-label': 'Mail navigation',
    },
  }}
>
  <NavigationItem value="inbox" icon={<InboxIcon />} badge="24">
    Inbox
  </NavigationItem>
  <NavigationItem value="outbox" icon={<OutboxIcon />}>
    Outbox
  </NavigationItem>
</NavigationDrawer>
```

Drawer variant is modal by default; standard renders inline on the server, without a dialog or
focus trap. Both use 360px width, 16px logical end corners, 12px outer row insets, full-width 336×56px
indicators at the default width, 16px internal insets, 24px icons, 12px icon-label gaps and labelLarge.
Header typography is titleSmall; the 56px minimum header slot, 12px block padding and optional footer
are explicit web composition defaults. Standard surfaces use surface; modal surfaces use
surfaceContainerLow and level-1 elevation. Both variants follow the
[Material drawer guidelines](https://m3.material.io/components/navigation-drawer/guidelines):
destination labels stay on one line and show an ellipsis when they do not fit. The accessible name
keeps the full text. Short trailing badge labels align after the item label.
Use sections, headings, and dividers as children. Component imports load their styles automatically.

Modal drawer/rail use Base UI Drawer for portals, focus containment/restoration, scroll locking,
outside/Escape dismissal, swipe dismissal and exit retention. A named dialog contains the named
navigation landmark. They open from logical start, including inherited RTL. The 32% scrim retains
at least 56px on small viewports. Modal width variables must be inherited by the portal host;
`slotProps.root` style/ref apply to the nav inside the dialog. Modal `paper`, `viewport`, `portal`
and `backdrop` slots decorate the existing outer parts; they do not replace the navigation landmark.

Shared modal props: open/defaultOpen, trigger, onOpenChange(open,event),
onOpenChangeComplete(open), onClose(event,reason), keepMounted, disableEscapeKeyDown, disableSwipe,
container, initialFocus and finalFocus. Return false or newly prevent an event to cancel dismissal.
Triggers must forward props/ref. Focus targets accept booleans or HTMLElement refs. Modal bodies
mount after hydration inside the nearest CSS theme/portal scope. Selection persists outside the
portal lifecycle; keepMounted also preserves child input state. Closing after navigation
and moving focus to a destination heading are application responsibilities, because only the
application knows when its routed content is ready. A controlled header/footer close button can
update open directly.

## Motion, architecture and verification

Server layout modules and typed extracted style objects remain server-compatible. The shared
NavigationSelection boundary owns selection state; NavigationItem owns Base UI Button/native link
events and ripple. NavigationPanel is the Base UI modal adapter shared by drawer and rail. No theme
context, style insertion, animation solver, or new dependency is added. Each public CSS entry
contains shared navigation/item/ripple presentation; compiler and theme generator code stays out
of the UI graph. The package root has no client directive.

Rail width, row geometry and label reveal use inherited default spatial springs. A registered CSS
number shares that progress with the label phases: stacked opacity falls to zero at progress 0.5,
then inline opacity rises, using AndroidX's quadratic `4 × (progress − 0.5)²` and logical label offset.
Indicators on bar
and rail grow from scaleX(0) to 1 with fast spatial; focused inline indicators use fast effects,
matching M3E's non-bouncing keyboard selection. Glyphs never scale. Drawer indicators fade without
stretching, as a baseline surface. State layers use 8% hover/10% focus/press. Other color/opacity transitions use fast
effects, scrims default effects. Modal entry uses default spatial; baseline drawer exit uses fast
effects, following AndroidX. Drawer reveal and swipe settling retain these inherited springs, but
registered private CSS progress/length properties project the rendered translation onto the legal
offscreen-to-open interval. This is a **web-specific spatial invariant**: an edge-attached drawer may
move outside its anchoring edge while entering/leaving, but must never move inward past its resting
edge and expose a temporary gap. For LTR the left edge stays at or left of viewport x=0; for RTL the
right edge stays at or right of the viewport right edge. The translation is also bounded by
the closed position. This projection does not disable expressive motion or change spring tokens on
other components. Reduced motion removes both private-property transitions; swipe tracking stays
direct while dragging and settles with the selected spring on release.

The shared masking viewport uses `overflow: clip` rather than `hidden`: clipping must not create a
programmatically scrollable ancestor that autofocus can shift to reveal offscreen RTL content.
The inner navigation body retains its own vertical scrolling. Modal rail width reveal remains
edge-anchored and keeps its existing spring overshoot on its **free inward edge**; that width growth
does not detach the fixed anchoring edge and is not prohibited by the drawer's translation contract.
Drawer and modal rail share the registered private swipe-length proxy. Rail swipe translation is
projected onto its directional offscreen-to-rest interval **after** spring interpolation, including
the starting/ending width-reveal states. This prevents the same attachment defect on a canceled
short swipe without clamping expressive rail width growth. `[NR-001]` records a physically displaced
rail immediately before touch release and checks the complete sampled spring return in both
directions/schemes and normal/reduced motion. Its independently declared 0.05px anchor tolerance
detects the observed 0.24px rail gap; it does not change other components' tolerances or imply a wide
visible strip at that subpixel magnitude.

The focus frame uses the reference's 3→6→3px, 500ms ease emphasis:
inward with 12px corners for stacked items and outward around inline pills with a 2px resting gap. This explicit focus
choreography is independent of theme springs. Reduced motion disables transitions/ripple/pulse;
forced colors preserve current, disabled and focused states.

The official Guidelines 27 rail expansion recording was decoded in Chromium, with 60 requested
samples per second. Repeated decoded frames limit onset accuracy to about 33ms. At a fixed scanline
in an 800×689 canvas, the adjacent content boundary travels 181→317px, peaking at 319px. The measured
checkpoints and source URL are in the [rail motion reference](../../packages/react-md3e/src/components/navigation-rail/tests/navigation-motion.reference.json).
The browser test synchronizes actual CSSAnimation playheads to those elapsed times, compares the
normalized width trajectory for the expressive scheme and captures both schemes. Its 0.14 normalized
tolerance accounts for onset/frame cadence; this is trajectory evidence, not a pixel-parity claim.
The standard scheme is checked independently for endpoints and label/icon geometry.

Official rail Guidelines 32 (hidden modal), 27 (expansion), 30 (content gesture) and selection
recordings were inspected as contact sheets and intermediate frames. Storybook captures include
enabled/current, hover, focus, pressed, disabled, baseline, flexible/inline, expanded, RTL and modal
states. Measurements are compared with official dimension/state diagrams; source colors are mapped
through the consumer theme. Colocated browser tests cover SSR without JavaScript, streamed children,
native links, keyboard selection/focus, cancellation, refs, modal lifecycle, RTL, reduced motion,
forced colors, touch swipe/opt-out and automated accessibility. Coverage is Chromium.

Verification limits are separate from the implemented API:

- Inaccessible reference: Figma's community page returned HTTP 403 in the browser; its component
  nodes were not inspected.
- Visual differences: examples use independent sample SVGs and available browser fonts rather
  than Google's recording assets. Header/footer slots and viewport-safe dimensions are web
  composition defaults documented above. Pixel parity is not claimed.
- Unverified motion: sub-frame opacity, exact modal/selection kinetics, badge re-anchoring and
  variable-font/icon morphs have not been matched to an event-timestamped reference. Other browser
  engines and platform-native gestures remain unverified. Predictive back and velocity-preserving
  retargeting are not implemented.

Modal drawers slide; hidden modal rails reveal their width while their icons stay anchored,
following the official Guidelines 32 recording. Native intrinsic-size interpolation and wrapping
labels replace AndroidX's layout measurement code; modern `interpolate-size` support is required
for the intrinsic width transition. Rail label wrapping also requires native custom-property style queries.

The spatial regression `[ND-001]` records actual native bounding rectangles before entry and exit;
`[ND-002]` records interrupted and repeated transitions. Both assert component-specific attachment
and travel envelopes with the shared spatial utilities, paired geometry coverage and frame-gap
checks, across LTR/RTL, both motion schemes and desktop/compact sizes. The extended suite repeats
the same contracts with reduced motion. These recordings test the complete sampled trajectory,
not only computed transform or a final screenshot; they do not claim sub-frame sampling or Figma parity.

## Sources

References inspected on 2026-11-23 and 2026-11-24:

- Official Material 3 [rail specs](https://m3.material.io/components/navigation-rail/specs),
  [guidelines](https://m3.material.io/components/navigation-rail/guidelines),
  [accessibility](https://m3.material.io/components/navigation-rail/accessibility);
  [bar specs](https://m3.material.io/components/navigation-bar/specs),
  [guidelines](https://m3.material.io/components/navigation-bar/guidelines),
  [accessibility](https://m3.material.io/components/navigation-bar/accessibility);
  [drawer specs](https://m3.material.io/components/navigation-drawer/specs),
  [guidelines](https://m3.material.io/components/navigation-drawer/guidelines),
  [accessibility](https://m3.material.io/components/navigation-drawer/accessibility), rendered in Chromium,
  including expanded token tables and original full-resolution measurement/state diagrams.
- AndroidX revision `0fb269260ea4c1e7b27b58500699ab07cefdca83`:
  [WideNavigationRail.kt](https://github.com/androidx/androidx/blob/0fb269260ea4c1e7b27b58500699ab07cefdca83/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/WideNavigationRail.kt),
  [NavigationRail.kt](https://github.com/androidx/androidx/blob/0fb269260ea4c1e7b27b58500699ab07cefdca83/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/NavigationRail.kt),
  [ShortNavigationBar.kt](https://github.com/androidx/androidx/blob/0fb269260ea4c1e7b27b58500699ab07cefdca83/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/ShortNavigationBar.kt),
  [NavigationBar.kt](https://github.com/androidx/androidx/blob/0fb269260ea4c1e7b27b58500699ab07cefdca83/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/NavigationBar.kt),
  [NavigationItem.kt](https://github.com/androidx/androidx/blob/0fb269260ea4c1e7b27b58500699ab07cefdca83/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/NavigationItem.kt),
  [NavigationDrawer.kt](https://github.com/androidx/androidx/blob/0fb269260ea4c1e7b27b58500699ab07cefdca83/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/NavigationDrawer.kt).
  Token files in the same revision's tokens/ directory: NavigationBarTokens,
  NavigationBarHorizontalItemTokens, NavigationBarVerticalItemTokens, NavigationRailCollapsedTokens,
  NavigationRailExpandedTokens, NavigationRailColorTokens, NavigationRailHorizontalItemTokens,
  NavigationRailVerticalItemTokens, NavigationRailBaselineItemTokens (all v0_11_0), and
  NavigationDrawerTokens (v0_210). The newer official bar dimension diagram's 20px inline inset takes
  precedence over AndroidX's 16px horizontal-item token.
- M3E revision `e8bf648be92ae30ca11f51645d4d9d0167730a5c`, used as an additional web reference;
  no separate reference was attached to this request:
  [NavRailElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/nav-rail/NavRailElement.ts),
  [NavBarElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/nav-bar/NavBarElement.ts),
  [NavItemElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/nav-bar/NavItemElement.ts),
  [SelectionIndicatorElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/core/shared/primitives/SelectionIndicatorElement.ts),
  [FocusRingElement.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/core/shared/primitives/FocusRingElement.ts),
  [DrawerContainerToken.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/drawer-container/styles/DrawerContainerToken.ts),
  [DrawerContainerStyle.ts](https://github.com/matraic/m3e/blob/e8bf648be92ae30ca11f51645d4d9d0167730a5c/packages/web/src/drawer-container/styles/DrawerContainerStyle.ts).
- [Base UI Button](https://base-ui.com/react/components/button),
  [Drawer](https://base-ui.com/react/components/drawer), version 1.9.0 source and types.
- [Google's Material 3 Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit):
  access attempted and denied (403). No component implementation or icon source was copied;
  numerical measurements are independently adapted to static CSS and the existing motion tokens.

The 2026-11-28 review of `NavigationDrawer.kt`, lines 351 to 355 at the pinned revision, confirmed
`MotionSchemeKeyTokens.DefaultSpatial` for opening and drag settling and `FastEffects` for closing.
The library follows those assignments. Keeping the sheet anchored by projecting a registered CSS
property is a web adaptation. Material does not prescribe that mechanism or forbid all overshoot.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### NavigationBar

Export: `navigationBarClasses`. [Authoritative slot and class contract](../slots/navigation-bar.md).

| Key                 | Stable class                           | Target, state or fallback                                                                                                                   |
| ------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`              | `md3e-NavigationBar-root`              | Actual navigation landmark. Uses the familiar MUI root name; keeps navigation semantics even when replaced.                                 |
| `items`             | `md3e-NavigationBar-items`             | Existing direct child that lays out destinations. An MD3 extension reflecting the actual shared navigation anatomy.                         |
| `flexible`          | `md3e-NavigationBar-flexible`          | The corresponding `variant` on the native root.                                                                                             |
| `baseline`          | `md3e-NavigationBar-baseline`          | The corresponding `variant` on the native root.                                                                                             |
| `iconPositionTop`   | `md3e-NavigationBar-iconPositionTop`   | Resolved `iconPosition` on the root; baseline always resolves to `Top`. `Auto` remains the class during CSS-only responsive layout changes. |
| `iconPositionStart` | `md3e-NavigationBar-iconPositionStart` | Resolved `iconPosition` on the root; baseline always resolves to `Top`. `Auto` remains the class during CSS-only responsive layout changes. |
| `iconPositionAuto`  | `md3e-NavigationBar-iconPositionAuto`  | Resolved `iconPosition` on the root; baseline always resolves to `Top`. `Auto` remains the class during CSS-only responsive layout changes. |
| `positionStatic`    | `md3e-NavigationBar-positionStatic`    | The corresponding `position` on the native root.                                                                                            |
| `positionFixed`     | `md3e-NavigationBar-positionFixed`     | The corresponding `position` on the native root.                                                                                            |
| `positionSticky`    | `md3e-NavigationBar-positionSticky`    | The corresponding `position` on the native root.                                                                                            |

Export: `navigationBarTokens`.

| Key                               | CSS custom property                                            | Target, state or fallback                                                                                                                                                           |
| --------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                  | `--md-comp-navigation-bar-container-color`                     | Root surface (`surfaceContainer`) and inherited foreground (`onSurfaceVariant`). Forced colors retains Canvas/CanvasText. Destination content has its separate NavigationItem skin. |
| `color`                           | `--md-comp-navigation-bar-color`                               | Root surface (`surfaceContainer`) and inherited foreground (`onSurfaceVariant`). Forced colors retains Canvas/CanvasText. Destination content has its separate NavigationItem skin. |
| `width`                           | `--md-comp-navigation-bar-width`                               | Root inline size, `100%`.                                                                                                                                                           |
| `minHeight`                       | `--md-comp-navigation-bar-min-height`                          | Minimum root height before bottom padding: `64px`, or `80px` baseline.                                                                                                              |
| `paddingBlockEnd`                 | `--md-comp-navigation-bar-padding-block-end`                   | Root bottom padding and the matching added minimum height: `env(safe-area-inset-bottom, 0px)`.                                                                                      |
| `zIndex`                          | `--md-comp-navigation-bar-z-index`                             | Fixed/sticky stacking, `1100`; static positioning does not establish this stacking level.                                                                                           |
| `itemMinHeight`                   | `--md-comp-navigation-bar-item-min-height`                     | Contextual destination minimum height: `64px`, or `80px` baseline; the native 48px interaction floor remains.                                                                       |
| `itemPaddingBlockStart`           | `--md-comp-navigation-bar-item-padding-block-start`            | Contextual destination block padding: `6px`/`6px` stacked flexible, `12px`/`12px` inline flexible, `12px`/`16px` baseline.                                                          |
| `itemPaddingBlockEnd`             | `--md-comp-navigation-bar-item-padding-block-end`              | Contextual destination block padding: `6px`/`6px` stacked flexible, `12px`/`12px` inline flexible, `12px`/`16px` baseline.                                                          |
| `itemPaddingInline`               | `--md-comp-navigation-bar-item-padding-inline`                 | Destination outer inline padding, `0px` stacked or `8px` inline.                                                                                                                    |
| `indicatorMinWidth`               | `--md-comp-navigation-bar-indicator-min-width`                 | Contextual pill minimum width, `56px`, or `64px` baseline.                                                                                                                          |
| `indicatorHeight`                 | `--md-comp-navigation-bar-indicator-height`                    | Contextual pill minimum height, `32px` stacked or `40px` inline.                                                                                                                    |
| `indicatorPaddingInline`          | `--md-comp-navigation-bar-indicator-padding-inline`            | Contextual pill inline padding, `16px` stacked flexible, `20px` inline/baseline.                                                                                                    |
| `stackedLabelGap`                 | `--md-comp-navigation-bar-stacked-label-gap`                   | Gap for the visible label arrangement, `4px`; the hidden arrangement keeps its original zero gap.                                                                                   |
| `inlineLabelGap`                  | `--md-comp-navigation-bar-inline-label-gap`                    | Gap for the visible label arrangement, `4px`; the hidden arrangement keeps its original zero gap.                                                                                   |
| `selectedLabelColor`              | `--md-comp-navigation-bar-selected-label-color`                | Contextual selected label: `secondary` stacked flexible, `onSecondaryContainer` inline flexible, `onSurface` baseline.                                                              |
| `selectedIconColor`               | `--md-comp-navigation-bar-selected-icon-color`                 | Contextual active icon/state layer color, both `onSecondaryContainer`.                                                                                                              |
| `stateLayerColor`                 | `--md-comp-navigation-bar-state-layer-color`                   | Contextual active icon/state layer color, both `onSecondaryContainer`.                                                                                                              |
| `baselineSelectedLabelFontWeight` | `--md-comp-navigation-bar-baseline-selected-label-font-weight` | Selected baseline stacked-label weight, `700`; does not change flexible typography.                                                                                                 |

### NavigationRail

Export: `navigationRailClasses`. [Authoritative slot and class contract](../slots/navigation-rail.md).

| Key                  | Stable class                             | Target, state or fallback                                                               |
| -------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------- |
| `root`               | `md3e-NavigationRail-root`               | Named landmark; own role and family/presentation data markers remain protected.         |
| `header`             | `md3e-NavigationRail-header`             | Existing optional header wrapper; rendered only when header content is supplied.        |
| `items`              | `md3e-NavigationRail-items`              | Existing destination layout wrapper.                                                    |
| `footer`             | `md3e-NavigationRail-footer`             | Existing optional footer wrapper; rendered only when footer content is supplied.        |
| `portal`             | `md3e-NavigationRail-portal`             | Existing Base UI portal host in modal mode.                                             |
| `backdrop`           | `md3e-NavigationRail-backdrop`           | Existing Base UI modal scrim, with the familiar MUI name.                               |
| `viewport`           | `md3e-NavigationRail-viewport`           | Existing Base UI clipping/placement viewport in modal mode.                             |
| `paper`              | `md3e-NavigationRail-paper`              | Existing Base UI Popup/dialog in modal mode, with the familiar MUI surface name.        |
| `content`            | `md3e-NavigationRail-content`            | Existing Base UI Content wrapper around the landmark in modal mode.                     |
| `trigger`            | `md3e-NavigationRail-trigger`            | Actual modal trigger button, including a registered library Button replacement.         |
| `standard`           | `md3e-NavigationRail-standard`           | `md3e-NavigationRail-<key>` — Corresponding `variant` on the native root.               |
| `modal`              | `md3e-NavigationRail-modal`              | `md3e-NavigationRail-<key>` — Corresponding `variant` on the native root.               |
| `expressive`         | `md3e-NavigationRail-expressive`         | `md3e-NavigationRail-<key>` — Corresponding `appearance` on the native root.            |
| `baseline`           | `md3e-NavigationRail-baseline`           | `md3e-NavigationRail-<key>` — Corresponding `appearance` on the native root.            |
| `expanded`           | `md3e-NavigationRail-expanded`           | `md3e-NavigationRail-<key>` — Resolved expansion on the root; modal is always expanded. |
| `collapsed`          | `md3e-NavigationRail-collapsed`          | `md3e-NavigationRail-<key>` — Resolved expansion on the root; modal is always expanded. |
| `hideWhenCollapsed`  | `md3e-NavigationRail-hideWhenCollapsed`  | Root when that own configuration is enabled, regardless of expansion.                   |
| `alignmentStart`     | `md3e-NavigationRail-alignmentStart`     | `md3e-NavigationRail-<key>` — Corresponding destination alignment on the root.          |
| `alignmentCenter`    | `md3e-NavigationRail-alignmentCenter`    | `md3e-NavigationRail-<key>` — Corresponding destination alignment on the root.          |
| `alignmentEnd`       | `md3e-NavigationRail-alignmentEnd`       | `md3e-NavigationRail-<key>` — Corresponding destination alignment on the root.          |
| `indicatorContent`   | `md3e-NavigationRail-indicatorContent`   | `md3e-NavigationRail-<key>` — Corresponding indicator layout on the root.               |
| `indicatorFullWidth` | `md3e-NavigationRail-indicatorFullWidth` | `md3e-NavigationRail-<key>` — Corresponding indicator layout on the root.               |

Export: `navigationRailTokens`.

| Key                               | CSS custom property                                             | Target, state or fallback                                                                                                                               |
| --------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`                  | `--md-comp-navigation-rail-container-color`                     | Standard root surface; legacy `--md-navigation-rail-container-color`, then `surface`. Also the general fallback for modal surfaces.                     |
| `color`                           | `--md-comp-navigation-rail-color`                               | Root inherited foreground, `onSurfaceVariant`; modal paper uses it after `modalColor`. Destinations own their own skin.                                 |
| `collapsedWidth`                  | `--md-comp-navigation-rail-collapsed-width`                     | Collapsed inline/minimum width, `96px` expressive or `80px` baseline.                                                                                   |
| `expandedWidth`                   | `--md-comp-navigation-rail-expanded-width`                      | Expanded intrinsic width; legacy `--md-navigation-rail-expanded-width`, then `max-content`.                                                             |
| `expandedMinWidth`                | `--md-comp-navigation-rail-expanded-min-width`                  | Expanded bounds, `220px` / `360px`, clamped to the parent inline size or the modal viewport minus its gutter.                                           |
| `expandedMaxWidth`                | `--md-comp-navigation-rail-expanded-max-width`                  | Expanded bounds, `220px` / `360px`, clamped to the parent inline size or the modal viewport minus its gutter.                                           |
| `paddingBlockStart`               | `--md-comp-navigation-rail-padding-block-start`                 | Root top padding, `44px` expressive or `4px` baseline.                                                                                                  |
| `paddingBlockEnd`                 | `--md-comp-navigation-rail-padding-block-end`                   | Root bottom padding, `8px` expressive, `4px` baseline, or `max(8px, env(safe-area-inset-bottom, 0px))` modal.                                           |
| `itemsGap`                        | `--md-comp-navigation-rail-items-gap`                           | Destination layout gap, `4px` collapsed/baseline or `0px` expanded.                                                                                     |
| `itemMinHeight`                   | `--md-comp-navigation-rail-item-min-height`                     | Destination contextual minimum height, `64px` collapsed or `56px` expanded/baseline; the native 48px interaction floor remains.                         |
| `itemPaddingBlockStart`           | `--md-comp-navigation-rail-item-padding-block-start`            | Contextual row padding, `6px` / `6px` collapsed, `0px` / `0px` expanded, `0px` / `4px` baseline.                                                        |
| `itemPaddingBlockEnd`             | `--md-comp-navigation-rail-item-padding-block-end`              | Contextual row padding, `6px` / `6px` collapsed, `0px` / `0px` expanded, `0px` / `4px` baseline.                                                        |
| `itemInset`                       | `--md-comp-navigation-rail-item-inset`                          | Coupled outer inset, `20px` expressive or `12px` baseline. Expressive expansion transfers it from target padding to margin, preserving the icon anchor. |
| `indicatorMinWidth`               | `--md-comp-navigation-rail-indicator-min-width`                 | Contextual pill size/padding, `56px`, `32px` (`56px` expanded), `16px`. Stacked-label width shares the minimum pill width.                              |
| `indicatorHeight`                 | `--md-comp-navigation-rail-indicator-height`                    | Contextual pill size/padding, `56px`, `32px` (`56px` expanded), `16px`. Stacked-label width shares the minimum pill width.                              |
| `indicatorPaddingInline`          | `--md-comp-navigation-rail-indicator-padding-inline`            | Contextual pill size/padding, `56px`, `32px` (`56px` expanded), `16px`. Stacked-label width shares the minimum pill width.                              |
| `stackedLabelGap`                 | `--md-comp-navigation-rail-stacked-label-gap`                   | Visible label arrangement gap, `4px` stacked / `8px` expanded inline. Hidden arrangements retain zero gap.                                              |
| `inlineLabelGap`                  | `--md-comp-navigation-rail-inline-label-gap`                    | Visible label arrangement gap, `4px` stacked / `8px` expanded inline. Hidden arrangements retain zero gap.                                              |
| `selectedLabelColor`              | `--md-comp-navigation-rail-selected-label-color`                | Contextual selected text, `secondary` collapsed, `onSecondaryContainer` expanded, `onSurface` baseline.                                                 |
| `selectedIconColor`               | `--md-comp-navigation-rail-selected-icon-color`                 | Contextual active icon/state-layer color, `onSecondaryContainer`.                                                                                       |
| `stateLayerColor`                 | `--md-comp-navigation-rail-state-layer-color`                   | Contextual active icon/state-layer color, `onSecondaryContainer`.                                                                                       |
| `baselineSelectedLabelFontWeight` | `--md-comp-navigation-rail-baseline-selected-label-font-weight` | Selected baseline stacked-label weight, `700`. Item public typography controls take precedence.                                                         |
| `headerGap`                       | `--md-comp-navigation-rail-header-gap`                          | Header spacing, `8px`, `20px` (`12px` baseline), `40px` (`8px` baseline).                                                                               |
| `headerPaddingInline`             | `--md-comp-navigation-rail-header-padding-inline`               | Header spacing, `8px`, `20px` (`12px` baseline), `40px` (`8px` baseline).                                                                               |
| `headerMarginBlockEnd`            | `--md-comp-navigation-rail-header-margin-block-end`             | Header spacing, `8px`, `20px` (`12px` baseline), `40px` (`8px` baseline).                                                                               |
| `headerIconButtonInset`           | `--md-comp-navigation-rail-header-icon-button-inset`            | Direct header IconButton logical-start inset, `4px`.                                                                                                    |
| `headerFabElevation`              | `--md-comp-navigation-rail-header-fab-elevation`                | Contextual header FAB shadows, `none` / level-1 shadow. FAB public elevation controls win.                                                              |
| `headerFabHoverElevation`         | `--md-comp-navigation-rail-header-fab-hover-elevation`          | Contextual header FAB shadows, `none` / level-1 shadow. FAB public elevation controls win.                                                              |
| `footerPaddingInline`             | `--md-comp-navigation-rail-footer-padding-inline`               | Footer spacing, `20px` / `8px`.                                                                                                                         |
| `footerMarginBlockStart`          | `--md-comp-navigation-rail-footer-margin-block-start`           | Footer spacing, `20px` / `8px`.                                                                                                                         |
| `badgeGap`                        | `--md-comp-navigation-rail-badge-gap`                           | Expanded inline badge spacing, `8px`.                                                                                                                   |
| `modalContainerColor`             | `--md-comp-navigation-rail-modal-container-color`               | Modal paper surface/foreground, after general surface/color controls: `surfaceContainer` / `onSurface`. Modal root surface shares the surface fallback. |
| `modalColor`                      | `--md-comp-navigation-rail-modal-color`                         | Modal paper surface/foreground, after general surface/color controls: `surfaceContainer` / `onSurface`. Modal root surface shares the surface fallback. |
| `modalShape`                      | `--md-comp-navigation-rail-modal-shape`                         | Inward paper corners / box shadow, `--md-sys-shape-corner-large` (`16px`) / level-2 shadow.                                                             |
| `modalElevation`                  | `--md-comp-navigation-rail-modal-elevation`                     | Inward paper corners / box shadow, `--md-sys-shape-corner-large` (`16px`) / level-2 shadow.                                                             |
| `modalViewportGap`                | `--md-comp-navigation-rail-modal-viewport-gap`                  | Space retained beside modal paper, `56px`.                                                                                                              |
| `modalZIndex`                     | `--md-comp-navigation-rail-modal-z-index`                       | Modal portal stacking / scrim, `1200` / `scrim` mixed at 32% with transparent.                                                                          |
| `modalBackdropColor`              | `--md-comp-navigation-rail-modal-backdrop-color`                | Modal portal stacking / scrim, `1200` / `scrim` mixed at 32% with transparent.                                                                          |

### NavigationDrawer

Export: `navigationDrawerClasses`. [Authoritative slot and class contract](../slots/navigation-drawer.md).

| Key        | Stable class                     | Target, state or fallback                                                                  |
| ---------- | -------------------------------- | ------------------------------------------------------------------------------------------ |
| `root`     | `md3e-NavigationDrawer-root`     | Actual named navigation landmark in standard and modal variants.                           |
| `header`   | `md3e-NavigationDrawer-header`   | Existing optional header wrapper, present when header content is supplied.                 |
| `items`    | `md3e-NavigationDrawer-items`    | Existing destination layout wrapper.                                                       |
| `footer`   | `md3e-NavigationDrawer-footer`   | Existing optional footer wrapper, present when footer content is supplied.                 |
| `portal`   | `md3e-NavigationDrawer-portal`   | Actual Base UI portal host in modal mode.                                                  |
| `backdrop` | `md3e-NavigationDrawer-backdrop` | Actual Base UI modal scrim, using the MUI name.                                            |
| `viewport` | `md3e-NavigationDrawer-viewport` | Actual Base UI modal clipping and placement viewport.                                      |
| `paper`    | `md3e-NavigationDrawer-paper`    | Actual Base UI Popup/dialog in modal mode, using the MUI surface name.                     |
| `content`  | `md3e-NavigationDrawer-content`  | Actual Base UI Content wrapper around the navigation landmark in modal mode.               |
| `trigger`  | `md3e-NavigationDrawer-trigger`  | Actual modal trigger button, including registered own-only library controls.               |
| `standard` | `md3e-NavigationDrawer-standard` | `md3e-NavigationDrawer-<key>` — Corresponding `variant` on the native navigation landmark. |
| `modal`    | `md3e-NavigationDrawer-modal`    | `md3e-NavigationDrawer-<key>` — Corresponding `variant` on the native navigation landmark. |

Export: `navigationDrawerTokens`.

| Key                          | CSS custom property                                        | Target, state or fallback                                                                                                                               |
| ---------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`             | `--md-comp-navigation-drawer-container-color`              | Standard root surface (`surface`); general fallback for modal root/paper surfaces.                                                                      |
| `color`                      | `--md-comp-navigation-drawer-color`                        | Root inherited foreground (`onSurfaceVariant`); general modal paper foreground fallback. Destinations own their own skin.                               |
| `width`                      | `--md-comp-navigation-drawer-width`                        | Standard root/modal paper inline size; legacy `--md-navigation-drawer-width`, then `360px`. Modal landmark fills its paper.                             |
| `shape`                      | `--md-comp-navigation-drawer-shape`                        | Logical-end root corners; `--md-sys-shape-corner-large` (`16px`), also general modal shape fallback.                                                    |
| `paddingBlock`               | `--md-comp-navigation-drawer-padding-block`                | General root block padding, `12px` standard; a single length shared by both edges.                                                                      |
| `paddingBlockStart`          | `--md-comp-navigation-drawer-padding-block-start`          | Specific root edges precede `paddingBlock`. Start defaults to `12px`; end is `12px` standard or `max(8px, env(safe-area-inset-bottom, 0px))` modal.     |
| `paddingBlockEnd`            | `--md-comp-navigation-drawer-padding-block-end`            | Specific root edges precede `paddingBlock`. Start defaults to `12px`; end is `12px` standard or `max(8px, env(safe-area-inset-bottom, 0px))` modal.     |
| `itemsGap`                   | `--md-comp-navigation-drawer-items-gap`                    | Destination wrapper gap, `0px`.                                                                                                                         |
| `itemMinHeight`              | `--md-comp-navigation-drawer-item-min-height`              | Contextual destination minimum height (`56px`, retaining the native 48px floor) and outer inline inset (`12px`).                                        |
| `itemInset`                  | `--md-comp-navigation-drawer-item-inset`                   | Contextual destination minimum height (`56px`, retaining the native 48px floor) and outer inline inset (`12px`).                                        |
| `indicatorMinWidth`          | `--md-comp-navigation-drawer-indicator-min-width`          | Contextual pill minimum width (`56px`), minimum height (`56px`) and inline padding (`16px`). The indicator still fills the row inside its outer insets. |
| `indicatorHeight`            | `--md-comp-navigation-drawer-indicator-height`             | Contextual pill minimum width (`56px`), minimum height (`56px`) and inline padding (`16px`). The indicator still fills the row inside its outer insets. |
| `indicatorPaddingInline`     | `--md-comp-navigation-drawer-indicator-padding-inline`     | Contextual pill minimum width (`56px`), minimum height (`56px`) and inline padding (`16px`). The indicator still fills the row inside its outer insets. |
| `inlineLabelGap`             | `--md-comp-navigation-drawer-inline-label-gap`             | Contextual inline icon-label gap (`12px`); no-icon destinations retain zero gap.                                                                        |
| `selectedLabelColor`         | `--md-comp-navigation-drawer-selected-label-color`         | Contextual selected destination label/icon color, both `onSecondaryContainer`.                                                                          |
| `selectedIconColor`          | `--md-comp-navigation-drawer-selected-icon-color`          | Contextual selected destination label/icon color, both `onSecondaryContainer`.                                                                          |
| `stateLayerColor`            | `--md-comp-navigation-drawer-state-layer-color`            | Contextual state-layer color: `onSurface` unselected; selected-specific, then general, then `onSecondaryContainer`.                                     |
| `selectedStateLayerColor`    | `--md-comp-navigation-drawer-selected-state-layer-color`   | Contextual state-layer color: `onSurface` unselected; selected-specific, then general, then `onSecondaryContainer`.                                     |
| `unselectedInteractiveColor` | `--md-comp-navigation-drawer-unselected-interactive-color` | Enabled unselected hovered/focused/pressed destination content, `onSurface`. Item public foreground/icon controls take precedence.                      |
| `headerMinHeight`            | `--md-comp-navigation-drawer-header-min-height`            | Header minimum height (`56px`) and inline inset (`28px`).                                                                                               |
| `headerPaddingInline`        | `--md-comp-navigation-drawer-header-padding-inline`        | Header minimum height (`56px`) and inline inset (`28px`).                                                                                               |
| `headerFontFamily`           | `--md-comp-navigation-drawer-header-font-family`           | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerFontSize`             | `--md-comp-navigation-drawer-header-font-size`             | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerLineHeight`           | `--md-comp-navigation-drawer-header-line-height`           | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerFontWeight`           | `--md-comp-navigation-drawer-header-font-weight`           | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `headerLetterSpacing`        | `--md-comp-navigation-drawer-header-letter-spacing`        | Actual header typography, each falling back to its original `titleSmall` system role.                                                                   |
| `footerPaddingInline`        | `--md-comp-navigation-drawer-footer-padding-inline`        | Footer padding, `28px` inline / `16px` block.                                                                                                           |
| `footerPaddingBlock`         | `--md-comp-navigation-drawer-footer-padding-block`         | Footer padding, `28px` inline / `16px` block.                                                                                                           |
| `badgeGap`                   | `--md-comp-navigation-drawer-badge-gap`                    | Contextual trailing-badge padding before its text, `12px`; automatic trailing alignment remains. Item public badge spacing wins.                        |
| `modalContainerColor`        | `--md-comp-navigation-drawer-modal-container-color`        | Modal root/paper surface and paper foreground: specific, then general control, then `surfaceContainerLow` / `onSurface`.                                |
| `modalColor`                 | `--md-comp-navigation-drawer-modal-color`                  | Modal root/paper surface and paper foreground: specific, then general control, then `surfaceContainerLow` / `onSurface`.                                |
| `modalShape`                 | `--md-comp-navigation-drawer-modal-shape`                  | Inward paper corners: modal-specific, then `shape`, then large (`16px`). Paper shadow: original level-1 pair.                                           |
| `modalElevation`             | `--md-comp-navigation-drawer-modal-elevation`              | Inward paper corners: modal-specific, then `shape`, then large (`16px`). Paper shadow: original level-1 pair.                                           |
| `modalViewportGap`           | `--md-comp-navigation-drawer-modal-viewport-gap`           | Minimum visible space beyond the modal paper on small viewports, `56px`.                                                                                |
| `modalZIndex`                | `--md-comp-navigation-drawer-modal-z-index`                | Portal stacking (`1200`) and scrim (`scrim` mixed at 32% with transparent).                                                                             |
| `modalBackdropColor`         | `--md-comp-navigation-drawer-modal-backdrop-color`         | Portal stacking (`1200`) and scrim (`scrim` mixed at 32% with transparent).                                                                             |

### NavigationItem

Export: `navigationItemClasses`. [Authoritative slot and class contract](../slots/navigation-item.md).

| Key               | Stable class                          | Target, state or fallback                                                               |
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

Export: `navigationItemTokens`.

| Key                       | CSS custom property                                    | Target, state or fallback                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`                   | `--md-comp-navigation-item-color`                      | `color` — Inherited destination foreground: `onSurfaceVariant`; Drawer enabled unselected interaction uses its contextual `onSurface`.                                        |
| `selectedColor`           | `--md-comp-navigation-item-selected-color`             | `selected-color` — Selected destination foreground: specific, then `color`, then the parent's active-label role.                                                              |
| `disabledColor`           | `--md-comp-navigation-item-disabled-color`             | `disabled-color` — Disabled foreground: specific, then `color`, then `onSurface` at 38% opacity.                                                                              |
| `iconColor`               | `--md-comp-navigation-item-icon-color`                 | `icon-color` — Icon foreground, `onSurfaceVariant`; Drawer enabled unselected interaction follows the destination foreground.                                                 |
| `selectedIconColor`       | `--md-comp-navigation-item-selected-icon-color`        | `selected-icon-color` — Selected icon: specific, then `iconColor`, then the parent's active-icon role.                                                                        |
| `disabledIconColor`       | `--md-comp-navigation-item-disabled-icon-color`        | `disabled-icon-color` — Disabled icon: specific, then `iconColor`, then inherited destination foreground.                                                                     |
| `labelFontFamily`         | `--md-comp-navigation-item-label-font-family`          | `label-font-family` — General text family for both label copies, and general fallback below badge-specific family. Original labels use `labelMedium`.                         |
| `labelFontSize`           | `--md-comp-navigation-item-label-font-size`            | `label-font-size` — General label size, also the badge-specific size fallback. Original labels use `labelMedium`.                                                             |
| `labelLineHeight`         | `--md-comp-navigation-item-label-line-height`          | `label-line-height` — General label line height, also the badge-specific line-height fallback. Original labels use `labelMedium`.                                             |
| `labelFontWeight`         | `--md-comp-navigation-item-label-font-weight`          | `label-font-weight` — General label weight, also the badge-specific weight fallback. Original labels use `labelMedium`.                                                       |
| `labelLetterSpacing`      | `--md-comp-navigation-item-label-letter-spacing`       | `label-letter-spacing` — General label tracking, also the badge-specific tracking fallback. Original labels use `labelMedium`.                                                |
| `selectedLabelFontWeight` | `--md-comp-navigation-item-selected-label-font-weight` | `selected-label-font-weight` — Selected inline/stacked label weight, then general weight. Baseline Bar/Rail stacked labels retain contextual `700`; inline role is unchanged. |
| `badgeFontFamily`         | `--md-comp-navigation-item-badge-font-family`          | `badge-font-family` — Badge-specific family, then general label family, then original `labelSmall` (`labelLarge` inside Drawer).                                              |
| `badgeFontSize`           | `--md-comp-navigation-item-badge-font-size`            | `badge-font-size` — Badge-specific size, then general label size, then original badge role.                                                                                   |
| `badgeLineHeight`         | `--md-comp-navigation-item-badge-line-height`          | `badge-line-height` — Badge-specific line height, then general label line height, then original badge role.                                                                   |
| `badgeFontWeight`         | `--md-comp-navigation-item-badge-font-weight`          | `badge-font-weight` — Badge-specific weight, then general label weight, then original badge role.                                                                             |
| `badgeLetterSpacing`      | `--md-comp-navigation-item-badge-letter-spacing`       | `badge-letter-spacing` — Badge-specific tracking, then general label tracking, then original badge role.                                                                      |
| `badgeGap`                | `--md-comp-navigation-item-badge-gap`                  | `badge-gap` — Expanded Rail inline badge margin (`8px`) or Drawer leading badge padding (`12px`). Stacked badge placement remains separate.                                   |
| `minHeight`               | `--md-comp-navigation-item-min-height`                 | `min-height` — Destination minimum block size, retaining a native `48px` floor; otherwise parent's item height.                                                               |
| `paddingBlockStart`       | `--md-comp-navigation-item-padding-block-start`        | `padding-block-start` — Destination top padding, otherwise parent's original item padding. Icon-only items retain zero block padding.                                         |
| `paddingBlockEnd`         | `--md-comp-navigation-item-padding-block-end`          | `padding-block-end` — Destination bottom padding, otherwise parent's original item padding. Icon-only items retain zero block padding.                                        |
| `paddingInline`           | `--md-comp-navigation-item-padding-inline`             | `padding-inline` — Destination inline padding, otherwise parent's inset/expansion channel.                                                                                    |
| `indicatorMinWidth`       | `--md-comp-navigation-item-indicator-min-width`        | `indicator-min-width` — Surface/pill minimum inline size, otherwise parent's original minimum width.                                                                          |
| `indicatorHeight`         | `--md-comp-navigation-item-indicator-height`           | `indicator-height` — Surface/pill minimum block size, otherwise parent's original height.                                                                                     |
| `indicatorPaddingInline`  | `--md-comp-navigation-item-indicator-padding-inline`   | `indicator-padding-inline` — Surface inline padding, otherwise parent's original padding; also positions stacked badges.                                                      |
| `indicatorShape`          | `--md-comp-navigation-item-indicator-shape`            | `indicator-shape` — Surface/indicator and inline focus-ring corners, full (`9999px`).                                                                                         |
| `iconSize`                | `--md-comp-navigation-item-icon-size`                  | `icon-size` — Icon flex basis and both dimensions (`24px`); stacked badge offset retains three-quarters of the icon width beyond surface padding.                             |
| `inlineLabelGap`          | `--md-comp-navigation-item-inline-label-gap`           | `inline-label-gap` — Inline label leading margin, otherwise parent's reveal/gap channel, including zero for iconless Drawer.                                                  |
| `bottomLabelGap`          | `--md-comp-navigation-item-bottom-label-gap`           | `bottom-label-gap` — Stacked label top margin, otherwise parent's reveal/gap channel.                                                                                         |
| `indicatorColor`          | `--md-comp-navigation-item-indicator-color`            | `indicator-color` — Decorative current indicator fill, `secondaryContainer`; disabled indicator remains hidden.                                                               |
| `stateLayerColor`         | `--md-comp-navigation-item-state-layer-color`          | `state-layer-color` — Surface hover/focus/press layer fill, otherwise parent's state-layer role. Existing 8%/10% opacity remains.                                             |
| `selectedStateLayerColor` | `--md-comp-navigation-item-selected-state-layer-color` | `selected-state-layer-color` — Selected surface state layer: specific, then general, then parent's state-layer role.                                                          |
| `focusColor`              | `--md-comp-navigation-item-focus-color`                | `focus-color` — Both keyboard focus frames, `secondary`. Forced colors retain `Highlight`.                                                                                    |
| `focusWidth`              | `--md-comp-navigation-item-focus-width`                | `focus-width` — Resting focus stroke, `3px`; the existing 500ms pulse doubles it at its midpoint.                                                                             |
| `focusShape`              | `--md-comp-navigation-item-focus-shape`                | `focus-shape` — Stacked outer focus-frame corners, medium (`12px`); inline frame follows `indicatorShape`.                                                                    |
| `inlineFocusOffset`       | `--md-comp-navigation-item-inline-focus-offset`        | `inline-focus-offset` — Inline focus outline gap, `2px`.                                                                                                                      |

<!-- customization-contract:end -->
