# Collapsible slots

Reviewed 2026-12-03 against the official [MUI Collapse API](https://mui.com/material-ui/api/collapse/)
(v9.6.0), [structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
and [Base UI Collapsible](https://base-ui.com/react/components/collapsible) (installed 1.9.0).
The API-linked [MUI implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Collapse/Collapse.js)
was inaccessible in this session; exact implementation inspection remains UNVERIFIED. No MUI source
was copied. Existing MD3/web motion provenance remains in [the design document](../components/collapsible.md)
and [motion contract](../motion.md); a standalone MD3 Collapsible visual specification is not claimed.

| Slot         | Default | Native target                                               |
| ------------ | ------- | ----------------------------------------------------------- |
| root         | div     | Existing Base UI grouping root containing trigger and panel |
| wrapper      | div     | Existing measured/animated Base UI Panel                    |
| wrapperInner | div     | Existing flow-root content wrapper inside the panel         |

These are MUI's three slot names, with a necessary anatomy adaptation: MUI's root is its transitioning
node, while this disclosure's root also groups the trigger. Our animated node is `wrapper`. All
three customize existing nodes without introducing additional default DOM wrappers.

`slotProps.trigger` decorates the actual optional disclosure button. The existing `trigger`
ReactElement is its replacement mechanism; there is no competing `slots.trigger`. Supply a native
button or a component forwarding native button props, children and ref, such as Button. The Base UI
Trigger remains the interaction primitive; a strict own-prop-only Button receives generated native
props through its root slot. The supplied element retains its props; class/style/handlers and refs
compose with trigger decorations, and its ordinary conflicting native props retain their existing
composition precedence. Component-owned trigger identities and expanded/controls semantics win.

Own props are `children`, `open`, `defaultOpen`, `onOpenChange`, `trigger`, `disabled`, `keepMounted`,
legacy `panelProps`, `slots` and `slotProps`. Native attributes, generic DOM events, `className`,
`style`, `ref`, `id`, `dir` and ARIA/data attributes no longer belong at the top level. Use
`slotProps.root` for the group, `slotProps.wrapper` for the panel and `slotProps.trigger` for the
button. Children and raw HTML are excluded from new native slot prop types.

```tsx
<Collapsible
  trigger={<Button variant="text">More details</Button>}
  keepMounted
  slots={{ root: 'section' }}
  slotProps={{
    root: { id: 'travel-details', dir: 'rtl' },
    trigger: { id: 'travel-details-trigger', title: 'Show travel details' },
    wrapper: ({ open }) => ({
      'id': 'travel-details-panel',
      'data-expanded': open,
      'className': 'travel-details-panel',
    }),
    wrapperInner: { className: 'travel-details-content' },
  }}
>
  <Typography>Additional information</Typography>
</Collapsible>
```

`CollapsibleSlots`, `CollapsibleSlotProps` and `CollapsibleOwnerState` describe this API. Each named
prop entry accepts an object or a callback receiving actual Base UI accepted `open`/`disabled`
state and the normalized `keepMounted` choice. Callbacks resolve once per relevant render; they must
be pure. State/configuration objects are never spread into DOM. Replacements retain the default
native prop types and must forward native props/ref to a semantically compatible node.

`slotProps.wrapper` takes ordinary-attribute precedence over legacy `panelProps`; classes/styles,
event handlers and both refs compose. Base UI keeps its own measurement ref. Required state markers,
panel ID and hidden lifecycle remain coherent. A customized panel ID is also used for the open
trigger's controls reference in server HTML, before Base UI's layout-effect registration runs.
An explicit panel `aria-labelledby` has naming precedence; explicit `aria-label` suppresses the
inferred trigger association. Otherwise the panel region is named by its trigger. A programmatic
Collapsible without a trigger does not invent a trigger or a region name.

Styles remain compiled; height/opacity timing and reduced-motion handling are unchanged. Base UI
continues to own controlled/default state, cancellation, height measurement and kept/unmounted
lifecycle. `onOpenChange(next, event)` retains its existing false/newly-prevented-event veto. Closing
kept content uses the primitive's native hidden lifecycle; no default inert attribute is added.
The component remains a client entry for actual disclosure interaction. Static configurations can
cross RSC boundaries; functions/events/refs must follow React's client serialization rules.

Horizontal collapse, nonzero collapsed size, MUI `in`/RTG transition callbacks, timeout/easing props,
MUI classes/sx/theme context and an interchangeable transition component are outside the current API.
No inert compatibility slots or new feature aliases are introduced.

Focused source/type/SSR evidence and the pre-test invariant inventory are under
`test-results/ui-review/all-slots-2026-12-02/collapsible/`. Source smoke tests substitute class strings
for styles, so actual CSS extraction, browser input/ref lifecycle, normal/reduced intermediate motion,
images, hydration/RSC, distribution and independent QA remain parent integration checks.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `collapsibleClasses` from the component's public entry or the package root.

| Key            | Stable class                    | Target and purpose                                          |
| -------------- | ------------------------------- | ----------------------------------------------------------- |
| `root`         | `md3e-Collapsible-root`         | Existing Base UI grouping root containing trigger and panel |
| `wrapper`      | `md3e-Collapsible-wrapper`      | Existing measured/animated Base UI Panel                    |
| `wrapperInner` | `md3e-Collapsible-wrapperInner` | Existing flow-root content wrapper inside the panel         |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
