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

Classes and styles merge with the defaults. The root family/presentation and items data selectors
remain component-owned; native events and refs retain their lifecycle. Replacement components must
forward their native props/ref and children to their actual element. The shared adapter supports
registered own-only library components as replacements without exposing their private structure.
Slot prop types describe the default host, as MUI does, rather than automatically inferring an
arbitrary custom component's props. No MUI styling runtime or `.Mui*` classes are introduced.

NavigationBar remains a passive server-compatible layout above the existing selection boundary.
Static slot objects can cross an RSC boundary; callback slots/custom component references follow
React's normal serialization rules and must be authored in the appropriate module. The change
does not add a mandatory theme provider, DOM wrapper, client directive or interaction primitive.

The private shared Navigation layout accepts already resolved root/header/items/footer props for
its family owners. NavigationBar exposes only its actual root/items anatomy. NavigationRail and
NavigationDrawer continue through their existing compatibility call path until their individual
migrations; their workers can resolve public callbacks before passing the same private slot map.
The shared layout takes accessible names and direction for modal panels from the resolved root.

Focused source types and SSR/handler/ref tests cover the slot contract. Responsive dimensions,
keyboard/native-link behavior, selection cancellation, CSS extraction, RSC distribution, motion,
real-browser image inspection and independent QA are aggregate parent checks; this document does
not claim them verified from SSR.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `navigationBarClasses` from the component's public entry or the package root.

| Key     | Stable class               | Target and purpose                                                                                                  |
| ------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `root`  | `md3e-NavigationBar-root`  | Actual navigation landmark. Uses the familiar MUI root name; keeps navigation semantics even when replaced.         |
| `items` | `md3e-NavigationBar-items` | Existing direct child that lays out destinations. An MD3 extension reflecting the actual shared navigation anatomy. |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
