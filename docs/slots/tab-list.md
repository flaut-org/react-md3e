# TabList slots

TabList exposes own `children`, `scrollable`, `selectionFollowsFocus`, `loopFocus`, `slots` and
`slotProps`. Native attributes, ARIA/data attributes, `id`, `dir`, events, className, style and ref
belong to the corresponding slot. Default behavior remains a horizontal Base UI list and its
measured indicator; no extra host wrapper, scroll control or selection state is introduced.

| Slot      | Default | Actual target                                                                         |
| --------- | ------- | ------------------------------------------------------------------------------------- |
| root      | div     | The Base UI List element and usual destination for former native props                |
| scroller  | div     | Alias of root; the same node owns native horizontal overflow when scrollable          |
| list      | div     | Alias of root; the same node groups direct tab children and owns tablist semantics    |
| indicator | span    | The actual Base UI Indicator, with its registration and measured coordinates retained |

`root`, `scroller` and `list` share one DOM element. Ordinary native props merge in that order, so
`list` has last precedence. Classes/styles and handlers compose, and all three refs retain React 19
cleanup. The most recently supplied alias handler runs first according to the shared Base UI merger.
The three alias slot replacements must be identical when supplied together; conflicting types throw
a clear error. There is no silent ignored replacement or additional nested list/scroller wrapper.

A nonempty `aria-label` or `aria-labelledby` must be supplied through one of those aliases. Role and
horizontal orientation remain component-owned. Inherited/explicit interaction direction belongs to
the owning Tabs root, which supplies the existing direction provider; native list direction still
forwards normally. Base UI keeps selection, roving focus, looping, activation and indicator updates.

```tsx
<TabList
  scrollable
  slotProps={{
    root: { 'id': 'travel-tabs', 'aria-label': 'Travel views' },
    scroller: { className: 'travel-scroll-area' },
    indicator: ({ activeTabSize }) => ({ 'data-measured': activeTabSize !== null }),
  }}
>
  <Tab value="flights">Flights</Tab>
  <Tab value="hotels">Hotels</Tab>
</TabList>
```

`TabListSlots`, `TabListSlotProps` and `TabListOwnerState` describe the API. Each alias callback
resolves once per TabList render using the same normalized configuration: children, scrollable,
selectionFollowsFocus, loopFocus and fixed horizontal orientation. There is no mirrored selected
value in that configuration. `TabListIndicatorOwnerState` adds the primitive's current
`activeTabPosition` (`left`, `right`, `top`, `bottom`) and `activeTabSize` (`width`, `height`), both
null before measurements settle. Indicator callbacks resolve in the actual primitive render lifecycle.

Indicator classes, ordinary presentation styles, handlers and refs compose. Base UI keeps the
measurement CSS variables, hidden-until-measured state and hydration metadata; its presentation role
and this component's structural markers cannot be contradicted by native props. The marker is
always aria-hidden; a compatible custom span adds no tabIndex. An explicitly requested indicator
tab stop is removed, and custom indicator replacements remain outside sequential focus and the
tablist accessibility tree. Consumer style choices may deliberately change presentation; they do
not replace the primitive.

Replacements must forward props, children and ref to a semantically compatible native node. Registered
own-prop-only library components use the shared bridge in the same module graph. Slot props retain
the default div/span types; extra required custom props and automatic polymorphic ref inference are
not provided. Slots cannot replace owner-rendered children or inject raw HTML. Native tag strings
can cross RSC boundaries; consumer callbacks, event handlers and refs belong in client code. The
existing client boundary remains necessary for Base UI behavior. CSS stays precompiled.

## Material UI comparison and sources

Reviewed 2026-12-03:

- [MUI Tabs API](https://mui.com/material-ui/api/tabs/), current page v9.6.0, names the root, scroller,
  list and indicator parts and separately lists pagination/scrollbar components.
- [MUI v9.6.0 Tabs source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tabs/Tabs.js),
  inspected its list/scroller/indicator useSlot calls and distinct DOM hierarchy. No source copied.
- [MUI structural customization](https://mui.com/material-ui/customization/overriding-component-structure/)
  supplies the object/callback convention and default-element typing model.
- [Base UI Tabs](https://base-ui.com/react/components/tabs) and installed 1.9.0 List/Indicator
  types/source supply the actual native elements, ref registration and live geometry contract.

MUI's outer Tabs owns its separate wrappers; this library exposes a public TabList and combines its
list/scroller responsibilities in one existing node. The aliases explicitly adapt that difference.
Scrollbar-size listeners, pagination buttons/icons, vertical tabs, MUI layout variants, classes/sx,
manual update actions and runtime theme overrides are not added. MD3 primary/secondary presentation
continues to belong to Tabs. See [the original design](../components/tabs.md) for dimensions,
spring motion, source revisions, web adaptations and unverified Figma parity.

## Verification boundaries

Dated invariants and source evidence live under
`test-results/ui-review/all-slots-2026-12-02/tab-list/`. Colocated type checks and six source
SSR/adapter tests cover exclusions, aliases, callbacks, child structure, semantics, native refs/events,
registered roots, null selection and protected indicator metadata. Source runtime checks use existing
class strings, not fresh CSS extraction. Actual DOM ref attachment, keyboard/touch/scroll/RTL behavior,
geometry, viewed images, normal/reduced native intermediate motion, compiled CSS, production
RSC/hydration and independent QA remain UNVERIFIED for parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `tabListClasses` from the component's public entry or the package root.

| Key         | Stable class             | Target and purpose                                                                    |
| ----------- | ------------------------ | ------------------------------------------------------------------------------------- |
| `root`      | `md3e-TabList-root`      | The Base UI List element and usual destination for former native props                |
| `scroller`  | `md3e-TabList-scroller`  | Alias of root; the same node owns native horizontal overflow when scrollable          |
| `list`      | `md3e-TabList-list`      | Alias of root; the same node groups direct tab children and owns tablist semantics    |
| `indicator` | `md3e-TabList-indicator` | The actual Base UI Indicator, with its registration and measured coordinates retained |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
