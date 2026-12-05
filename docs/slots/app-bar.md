# AppBar slots

Reviewed 2026-12-03 against the official [MUI AppBar API](https://mui.com/material-ui/api/app-bar/)
(current page v9.6.0) and [MUI structure guidance](https://mui.com/material-ui/customization/overriding-component-structure/).
MUI AppBar documents its root styling rule but no formal slots table. `root` follows the shared
structural convention; four existing content wrappers below are explicit MD3 extensions. No MUI
implementation was copied. The API's linked [versioned source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AppBar/AppBar.js)
and corresponding declaration URL were attempted but unavailable through the browsing tool; source
inspection is not claimed. Existing MD3/AndroidX references remain in [AppBar](../components/app-bar.md).

| Slot             | Default  | Target                                                                         |
| ---------------- | -------- | ------------------------------------------------------------------------------ |
| `root`           | `header` | Actual app-bar surface, native attributes, class/style, generic events and ref |
| `navigationIcon` | `div`    | Existing wrapper around the supplied navigation control                        |
| `actions`        | `div`    | Existing wrapper around the supplied action controls                           |
| `title`          | `div`    | Existing title wrapper when title content is rendered                          |
| `subtitle`       | `div`    | Existing subtitle wrapper when a subtitle is rendered                          |

The positioning/scroll frame, content and row wrappers, shared label container and search container
stay private. `root` always targets the actual header inside its existing positioning frame. Slot
configuration adds no wrappers. Navigation/action slots decorate their wrapper; configure the
interactive child itself through that child's own API. Title/subtitle slots do not replace their
content, and title appearance does not automatically create a heading role.

```tsx
<AppBar
  title="Library"
  subtitle="Saved items"
  variant="mediumFlexible"
  slots={{ title: 'h1' }}
  slotProps={{
    root: { id: 'application-header', dir: 'rtl', className: 'header' },
    title: { style: { margin: 0 } },
    actions: ({ variant }) => ({ 'data-layout': variant }),
  }}
/>
```

Own props are `title`, `subtitle`, `navigationIcon`, `actions`, `children`, `variant`, `position`,
`titleAlign`, `scrolled`, `scrollBehavior`, `scrollTarget`, `slots` and `slotProps`. There is no
native top-level inheritance. Move former `id`, `dir`, native ARIA/data attributes, `className`,
`style`, DOM events and `ref` to `slotProps.root`. A native header tooltip string is
`slotProps.root.title`; the own `title` remains rendered content.

Every part supports a static object or an `AppBarOwnerState` callback. State contains the supplied
own content/scroll configuration with resolved `variant` (`small`), `position` (`fixed`),
`titleAlign` (`start`), `scrollBehavior` (`none`) and derived `hasSubtitle`. The optional `scrolled`
keeps the explicit override (`undefined` when automatic); it is not live scroll position. The
private client scroll controller updates DOM geometry/data without rerendering this server-compatible
layout. Slot callbacks therefore do not observe DOM-derived collapse/hidden/scrolled progress.
Callbacks resolve once per rendered part per render; unused title/subtitle parts do not resolve
when `children` supplies content or the search variant renders its child directly.

Classes/styles merge with extracted defaults. Slot refs target each actual native part and preserve
React 19 cleanup. Structural `data-md3-app-bar-*` selectors and root variant/position/alignment/scroll
configuration remain owned by AppBar. Required default geometry and scroll measurements rely on
these relationships; replacing a part must forward its native props, ref and children to one actual
HTMLElement and preserve valid HTML/layout. Broad replacement `ElementType` matches MUI's general
pattern; props/refs stay typed to each default element and do not infer custom required props.
Registered own-prop-only library replacements receive native decorations through the shared bridge.

The default remains an RSC-compatible native header layout with no hooks or client directive.
Opt-in automatic scrolling retains the existing private client marker and subscriptions. Event
handlers, callback refs and function-valued configuration must obey React server/client serialization.
No runtime styling, theme provider, MUI palette mapping, MD2 aliases, Paper API, `sx` or transition
slot is introduced. Replacement components can intentionally alter styling and must maintain the
layout/forwarding they need; identical MUI DOM is not promised.

Focused source type checks and five SSR/composition tests are recorded in
`test-results/ui-review/all-slots-2026-12-02/app-bar/`. Source smoke uses class-name stubs solely to
verify rendering/composition; it does not establish CSS extraction or visual correctness. Final
built package/RSC/hydration, browser input, responsive/RTL geometry, normal/reduced scroll motion,
viewed images and independent QA remain UNVERIFIED until parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. This table is the pre-implementation contract; the rollout
must attach every class to its actual native target without adding wrappers.
Import `appBarClasses` from the component's public entry or the package root.

| Key              | Stable class                 | Target and purpose                                                             |
| ---------------- | ---------------------------- | ------------------------------------------------------------------------------ |
| `root`           | `md3e-AppBar-root`           | Actual app-bar surface, native attributes, class/style, generic events and ref |
| `navigationIcon` | `md3e-AppBar-navigationIcon` | Existing wrapper around the supplied navigation control                        |
| `actions`        | `md3e-AppBar-actions`        | Existing wrapper around the supplied action controls                           |
| `title`          | `md3e-AppBar-title`          | Existing title wrapper when title content is rendered                          |
| `subtitle`       | `md3e-AppBar-subtitle`       | Existing subtitle wrapper when a subtitle is rendered                          |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Use root component tokens for coupled design changes and slot `className` for local overrides.
The implementation adds its exact token map and any prop-derived state classes here.
<!-- customization-contract:end -->
