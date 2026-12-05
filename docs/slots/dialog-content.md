# DialogContent slots

Reviewed 2026-12-03 against the official
[MUI DialogContent API](https://mui.com/material-ui/api/dialog-content/) (page reports v9.6.0) and
[component structure guide](https://mui.com/material-ui/customization/overriding-component-structure/).
The API identifies the root and `dividers` state but currently has no formal slots table. This
library applies the general `root` slot convention to the existing content container. No MUI source
was copied. The API-linked
[v9.6.0 implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/DialogContent/DialogContent.js)
was inaccessible through the browser tool, so that source inspection remains UNVERIFIED.

| Slot   | Default | Purpose                                                                                                        |
| ------ | ------- | -------------------------------------------------------------------------------------------------------------- |
| `root` | `div`   | Dialog body container, existing compiled content/scroll styling and native attributes, events, class/style/ref |

Own props are `children`, `dividers`, `slots` and `slotProps`. Native HTML props are no longer
inherited at the top level. Put IDs, direction, ARIA/data attributes, generic events, className,
style and ref in `slotProps.root`.

`DialogContentSlots`, `DialogContentSlotProps` and `DialogContentOwnerState` describe the API.
Root props accept an object or a callback receiving `{ children, dividers }`; `dividers` is normalized
to false when omitted, and children retain their exact supplied value. The callback resolves once
per component render invocation. The configuration/state objects never become DOM attributes.

```tsx
<DialogContent
  dividers
  slots={{ root: 'section' }}
  slotProps={{
    root: ({ dividers }) => ({
      'id': 'journey-details',
      'className': dividers ? 'bounded-body' : 'plain-body',
      'data-dialog-body': true,
    }),
  }}
>
  <p>Detailed journey conditions.</p>
</DialogContent>
```

Existing compiled classes remain alongside consumer classes; consumer style values take precedence.
Native handlers and refs reach the chosen root. Shared parent composition preserves both handlers
and React 19 ref cleanup. DialogContent owns its children, `data-md3-dialog-content` and resolved
`data-dividers`; slot props cannot supply children or raw HTML, and conflicting state markers do
not remove those selectors. No extra host wrapper is introduced.

The component remains passive and server-compatible: no hooks, context, client directive, theme
provider or runtime CSS insertion is added. It does not add roles, tab stops, focus management or
transitions. The owning Dialog controls modal focus, dismissal and surrounding motion; its existing
body/scroll and divider CSS remains unchanged. Native event callbacks and refs must follow React's
server/client rules, and function-valued configuration cannot cross an RSC-to-client serialization
boundary as ordinary data.

Replacements must forward native props, children and ref to a compatible actual root, and preserve
valid dialog content structure. Registered own-prop-only library roots receive native decorations
through their registered native slot within the same module graph. Slot props retain default-div
types; replacement-specific required props and polymorphic refs are not inferred. Consumer styles
or replacement components can intentionally alter presentation.

MUI `classes`, `sx`, theme overrides and identical MD2 DOM/style behavior are not introduced.
There are no absent inner content or transition slots. The
[Dialog design document](../components/dialog.md) retains the MD3/AndroidX provenance, measurements,
scrolling adaptations and conformance limits.

Focused source types and SSR/composition checks live in `dialog-content/tests`. The dated invariant
inventory and executed results are under
`test-results/ui-review/all-slots-2026-12-02/dialog-content/`. Browser geometry, native DOM ref/event
lifecycles, viewed images, actual CSS extraction, built RSC/streaming/hydration and independent QA
remain parent integration checks; source SSR success does not establish those claims.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `dialogContentClasses` from the component's public entry or the package root.

| Key    | Stable class              | Target and purpose                                                                                             |
| ------ | ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogContent-root` | Dialog body container, existing compiled content/scroll styling and native attributes, events, class/style/ref |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
