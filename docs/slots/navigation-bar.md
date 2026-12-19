# NavigationBar slots

Sources reviewed 2026-12-03: [Material UI BottomNavigation API](https://mui.com/material-ui/api/bottom-navigation/),
[BottomNavigationAction API](https://mui.com/material-ui/api/bottom-navigation-action/) and
[overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)
(the pages identify v9.6.0), plus [Base UI Button](https://base-ui.com/react/components/button) (1.9.0).
The versioned MUI implementation links were unavailable through the browsing tool; this change uses
the official API documentation and does not copy source. MD3 adaptations follow
[the navigation design](../components/navigation.md).

| Slot    | Default | Native props target and adaptation                                                                                  |
| ------- | ------- | ------------------------------------------------------------------------------------------------------------------- |
| `root`  | `nav`   | Actual navigation landmark. Uses the familiar MUI root name; keeps navigation semantics even when replaced.         |
| `items` | `div`   | Existing direct child that lays out destinations. An MD3 extension reflecting the actual shared navigation anatomy. |

The current MUI BottomNavigation API documents a root and `component`, but no interior slots table.
This library uses its shared `slots.root` convention for replacement. MUI BottomNavigationAction
owns its own root and label; those belong to the separate NavigationItem API rather than the bar.
No label/action/icon/modal parts are invented here. MD3 flexible/baseline presentation, visible
labels, explicit destination values, native links and cancellation semantics remain unchanged.

Own props are `children`, `value`, `defaultValue`, `onChange`, `variant`, `iconPosition`, `position`,
`slots` and `slotProps`. Native id, dir, className, style, events, ref and ARIA move to the corresponding
slot. `slotProps.root` is required and must supply `aria-label` or `aria-labelledby`, statically or
from its callback. Empty/whitespace-only names fail at render time. Role remains `navigation`.

```tsx
<NavigationBar
  defaultValue="home"
  slotProps={{
    root: { 'aria-label': 'Primary destinations', 'id': 'primary', 'dir': 'rtl' },
    items: (state) => ({ 'data-position': state.iconPosition }),
  }}
>
  <NavigationItem value="home" label="Home" />
</NavigationBar>
```

Each rendered slot callback resolves once with the same configuration owner state: children,
supplied value/defaultValue/onChange and resolved variant/iconPosition/position. Baseline resolves
iconPosition to `top`. The state is configuration only; live uncontrolled selection remains in
the existing nested client owner and is not mirrored to rerender this server-compatible layout.

Classes and styles merge with the defaults. The root family/presentation and items data markers
remain component-owned; native events and refs retain their lifecycle. Replacement components must
forward their native props/ref and children to their actual element. The shared adapter supports
registered own-only library components as replacements without exposing their private structure.
Slot prop types describe the default host, as MUI does, rather than automatically inferring an
arbitrary custom component's props. No MUI styling runtime or `.Mui*` classes are introduced.

NavigationBar remains a passive server-compatible layout above the existing selection boundary.
Static slot objects can cross an RSC boundary; callback slots/custom component references follow
React's normal serialization rules and must be authored in the appropriate module. The change
does not add a mandatory theme provider, DOM wrapper, client directive or interaction primitive.

The private shared Navigation layout accepts already resolved root/header/items/footer props and
plain native-slot class names for its family owners. NavigationBar exposes only its actual
root/items anatomy. Rail/drawer resolve their own callbacks before passing that same private slot
map; the shared layout takes accessible names and direction for modal panels from the resolved root.

Focused source types and SSR/handler/ref tests cover the slot contract. Responsive dimensions,
keyboard/native-link behavior, selection cancellation, CSS extraction, RSC distribution, motion,
real-browser image inspection and independent QA are aggregate parent checks; this document does
not claim them verified from SSR.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import `navigationBarClasses`, `NavigationBarClassKey`,
`navigationBarTokens` and `NavigationBarTokenKey` from the component's public entry or package root.
All classes attach to the existing native slots, including replacement components; no wrapper is added.

The `items` slot centers inline destinations when they fit. When they overflow, alignment starts at
the logical leading edge so both ends remain reachable by scrolling the `root`, including in RTL.

| Key     | Stable class               | Target and purpose                                                                                                  |
| ------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `root`  | `md3e-NavigationBar-root`  | Actual navigation landmark. Uses the familiar MUI root name; keeps navigation semantics even when replaced.         |
| `items` | `md3e-NavigationBar-items` | Existing direct child that lays out destinations. An MD3 extension reflecting the actual shared navigation anatomy. |

The root also carries one class from each resolved configuration group:

| Keys                                                       | Condition / target                                                                                                                          |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `flexible`, `baseline`                                     | The corresponding `variant` on the native root.                                                                                             |
| `iconPositionTop`, `iconPositionStart`, `iconPositionAuto` | Resolved `iconPosition` on the root; baseline always resolves to `Top`. `Auto` remains the class during CSS-only responsive layout changes. |
| `positionStatic`, `positionFixed`, `positionSticky`        | The corresponding `position` on the native root.                                                                                            |

Stable state values follow `md3e-NavigationBar-<key>`. Browser/primitive state attributes remain
internal inputs, not consumer structural selectors. Selection and each destination's visual slots
belong to NavigationItem. Its public `root` and `bottomLabel` classes are the bar's structural targets.

### Component tokens

All names use `--md-comp-navigation-bar-<kebab-case-key>`. Set these on the root, its native slot
style, or a physical ancestor. The library only reads public tokens with the original defaults;
it does not redeclare public defaults on descendants or inline. These controls are confined to the
bar stylesheet, so a rail/drawer import does not acquire bar-token dependencies.

| Token key                                      | Meaning and exact fallback                                                                                                                                                          |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `containerColor`, `color`                      | Root surface (`surfaceContainer`) and inherited foreground (`onSurfaceVariant`). Forced colors retains Canvas/CanvasText. Destination content has its separate NavigationItem skin. |
| `width`                                        | Root inline size, `100%`.                                                                                                                                                           |
| `minHeight`                                    | Minimum root height before bottom padding: `64px`, or `80px` baseline.                                                                                                              |
| `paddingBlockEnd`                              | Root bottom padding and the matching added minimum height: `env(safe-area-inset-bottom, 0px)`.                                                                                      |
| `zIndex`                                       | Fixed/sticky stacking, `1100`; static positioning does not establish this stacking level.                                                                                           |
| `itemMinHeight`                                | Contextual destination minimum height: `64px`, or `80px` baseline; the native 48px interaction floor remains.                                                                       |
| `itemPaddingBlockStart`, `itemPaddingBlockEnd` | Contextual destination block padding: `6px`/`6px` stacked flexible, `12px`/`12px` inline flexible, `12px`/`16px` baseline.                                                          |
| `itemPaddingInline`                            | Destination outer inline padding, `0px` stacked or `8px` inline.                                                                                                                    |
| `indicatorMinWidth`                            | Contextual pill minimum width, `56px`, or `64px` baseline.                                                                                                                          |
| `indicatorHeight`                              | Contextual pill minimum height, `32px` stacked or `40px` inline.                                                                                                                    |
| `indicatorPaddingInline`                       | Contextual pill inline padding, `16px` stacked flexible, `20px` inline/baseline.                                                                                                    |
| `stackedLabelGap`, `inlineLabelGap`            | Gap for the visible label arrangement, `4px`; the hidden arrangement keeps its original zero gap.                                                                                   |
| `selectedLabelColor`                           | Contextual selected label: `secondary` stacked flexible, `onSecondaryContainer` inline flexible, `onSurface` baseline.                                                              |
| `selectedIconColor`, `stateLayerColor`         | Contextual active icon/state layer color, both `onSecondaryContainer`.                                                                                                              |
| `baselineSelectedLabelFontWeight`              | Selected baseline stacked-label weight, `700`; does not change flexible typography.                                                                                                 |

General geometry/color tokens stay effective in every applicable variant, explicit layout and auto
media-query branch. Existing private navigation geometry channels carry contextual values to the
destination; NavigationItem's own public controls take precedence when supplied. No computed style
is read or copied. The baseline selected-label weight additionally uses the destination's private
effective selected-label-weight alias, with the baseline value as contextual fallback; this keeps
inherited general NavigationItem label typography effective even in the bold baseline state.
Ordinary slot classes can also override either native slot without specificity
escalation because library styles live in `@layer md3e`.
<!-- customization-contract:end -->
