# TabPanel slots — 2026-12-03

`TabPanel` exposes its existing `root` only, a `div` by default. Its component props are
`value`, `children`, `keepMounted`, `slots` and `slotProps`. Generic native classes, styles,
direction, refs, events, data attributes and ARIA go into `slotProps.root`.

```tsx
<TabPanel
  value="flights"
  keepMounted
  slotProps={{
    root: ({ hidden }) => ({
      'className': hidden ? 'inactive-panel' : 'active-panel',
      'data-testid': 'flights-panel',
      'aria-labelledby': 'flights-tab',
    }),
  }}
>
  Flight results
</TabPanel>
```

`slots.root` accepts a native element or compatible component forwarding the div's native props
and ref. The shared adapter also routes native props through registered own-only library roots.
Consumer classes/styles merge with the primitive's decorations, handlers run consumer-first,
and both native refs retain React 19 cleanup. Children stay component-owned; slot props do not
offer children or raw HTML replacement. Root callback results never leak `ownerState` into HTML.

The actual Base UI Panel remains the rendered interaction primitive. It exclusively owns
selection, mounting, hidden/inert state, role, tab order, registration refs and lifecycle metadata.
No wrapper, mirrored selected state, context or new client boundary is introduced.
`TabPanel` retains its existing client directive because the primitive manages interactions.

The callback receives `value`, `children`, `keepMounted` and the primitive's actual `hidden`,
`orientation`, `activationDirection` and `transitionStatus`. Hidden describes the primitive's
mount lifecycle: a departing panel can remain rendered while an exit completes. It is not a
substitute for a `selected` field. The default tab family remains horizontal.

## Generated IDs and explicit naming

`slotProps.root.id` is intentionally unsupported, both in objects and callbacks, and supplying
a defined ID from JavaScript throws a useful error. Base UI **1.9.0** generates a Panel ID using
`useBaseUiId()` without an external-ID argument. Its layout effect registers that generated ID
for the matching tab's `aria-controls`. A native/render override changes only the DOM ID; the
effect continues registering the generated value on subsequent value/mount registrations.
Passing an ID before rendering the primitive therefore cannot resolve this mismatch.

The supported automatic association keeps the generated ID on the actual native root, including
when an untyped callback returns `id: undefined`. Use `data-testid` or a ref to find the panel;
put an anchor ID on an owned child when navigation needs a stable application ID. Explicit
`slotProps.root['aria-labelledby']` can refer to an existing heading or a statically identified
Tab, providing a supported SSR accessible name without replacing the panel identity. Explicit
`aria-label` suppresses inferred labeling; an explicit `aria-labelledby` takes precedence.

Default tab/panel associations retain Base UI's existing post-commit registration timing.
This migration does not promise fully associated automatic server markup. When an upstream
version publicly supports registering an external Panel ID, reassess this restriction with
mounted value, unmount/remount, keepMounted and hydration association tests. Do not replace
the primitive's private context or patch DOM IDs to emulate support.

## MUI comparison and provenance

Checked official sources on **2026-12-03**:

- [MUI TabPanel API](https://mui.com/material-ui/api/tab-panel/) identifies `@mui/lab/TabPanel`
  as the counterpart, with `value`, children, `keepMounted=false`, a root div and a root ref.
  The latest fetch reports **v9.6.0** and has no formal slots table. This package extends its
  semantic root through the shared structural convention. It omits MUI styling APIs and moves
  generic native props under `slotProps.root` at the user's request.
- [MUI TabContext API](https://mui.com/material-ui/api/tab-context/) reports **v9.5.0** and
  owns the selected value without a host ref. Our existing Tabs/Base UI context remains the
  selection owner; this change does not introduce a second context or state owner.
- [MUI structural customization](https://mui.com/material-ui/customization/overriding-component-structure/)
  reports **v9.6.0** and establishes root naming, replacement components and slot props. Our
  shared callback contract retains default native typing and requires compatible ref forwarding.
- [Base UI Tabs documentation](https://base-ui.com/react/components/tabs) reports **1.9.0**:
  Panel uses a div, supports value/keepMounted/render, and supplies actual hidden, orientation,
  activation direction and transition lifecycle. Installed `@base-ui/react@1.9.0`
  `tabs/panel/TabsPanel.mjs` confirms ID generation/registration behavior; this is a compatibility
  observation, not a copied implementation or dependency on private state.

The API links to
[MUI v9.6.0 TabPanel source](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabPanel/TabPanel.tsx).
That link and the corresponding raw URL were unavailable through the browsing tool; source-code
comparison there is **UNVERIFIED**. No MUI source was copied and no MUI dependency was added.

## Verification

Initial constraints were recorded before testing in
`test-results/ui-review/all-slots-2026-12-02/tab-panel/initial-invariants-2026-12-03.md`.
The colocated source tests cover selected/inactive/null SSR mounting, retained hidden/inert
content, native/custom roots, merged classes/styles, actual callback lifecycle, refs with cleanup,
event order, ID rejection/preservation and explicit labeling. The type fixture covers own-only
props, native root routing, ref/event inference, rejected root IDs and content ownership.

The source SSR harness uses existing built class-name modules and does not establish fresh CSS
extraction. Live association after registration, focus/keyboard/hydration, visual/RTL/theme and
normal/reduced intermediate motion checks remain **UNVERIFIED** in this worker; the parent
catalog integration owns those browser and independent QA checks. No visual baselines changed.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, component tokens and
ordinary consumer-class overrides. Import the readonly `tabPanelClasses` / `TabPanelClassKey`
and `tabPanelTokens` / `TabPanelTokenKey` from `/tabs` or the package root.

| Key    | Stable class         | Target and purpose                                                                                      |
| ------ | -------------------- | ------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-TabPanel-root` | The actual Base UI Panel root, including native, forwarding-component and registered-root replacements. |

The root retains its extracted class and consumer classes. There is no additional native part or
public hidden/selected class: `hidden`, `inert`, transition data and `:focus-visible` stay native or
primitive-owned CSS inputs. Hidden/inert panels retain `display: none`; active panels retain zero
minimum inline size and no added padding, color, typography or surface. Consumer children own their
content presentation; Tabs/TabList/Tab own row, selection and indicator appearance.

TabPanel has its own keyboard-focus outline, so its token map is not empty:

| Key                  | CSS custom property                        | Target and exact fallback                                                                                               |
| -------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `focusOutlineColor`  | `--md-comp-tab-panel-focus-outline-color`  | Root `:focus-visible` outline color; theme `secondary`, then its existing light/dark fallback.                          |
| `focusOutlineWidth`  | `--md-comp-tab-panel-focus-outline-width`  | Root `:focus-visible` solid outline width; `3px`. Supply an explicit CSS length.                                        |
| `focusOutlineOffset` | `--md-comp-tab-panel-focus-outline-offset` | Root `:focus-visible` outline offset; `-3px` keeps the default outline inside the panel. Supply an explicit CSS length. |

Set these properties on the actual panel through `slotProps.root.style`/className, on the Tabs root,
or on any real DOM ancestor. A local declaration wins over an inherited one; nested panels inherit
through ordinary DOM scope and can supply local values. The library only reads public properties
with `var()` fallbacks, never declares public defaults, and does not read or copy computed styles.
Width and offset are independent controls; changing width does not automatically change offset.
Forced-colors mode retains the existing `Highlight` outline-color override for visibility, while
width and offset still consume their controls. No panel animation is introduced.

```tsx
<TabPanel
  value="flights"
  slotProps={{
    root: {
      className: 'flight-panel',
      style: {
        [tabPanelTokens.focusOutlineWidth]: '4px',
        [tabPanelTokens.focusOutlineOffset]: '-4px',
      },
    },
  }}
>
  Flight results
</TabPanel>
```

The source render/type checks cover class/token forwarding and primitive ownership; the colocated
browser contracts cover ordinary-class priority in both CSS orders, ancestor/root focus tokens,
unchanged baseline/forced-color focus and retained hidden content. Fresh emitted CSS, hydrated
behavior and independent visual review are parent integration checks, not implied by source tests.
<!-- customization-contract:end -->
