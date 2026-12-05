# Tab slots

Tab exposes own `value`, `label`, `children`, `icon`, `iconPosition`, `badge`, `disabled`,
`disableRipple`, `slots` and `slotProps`. Native attributes, ARIA/data attributes, `id`, `dir`,
events, className, style and ref belong to `slotProps.root`. The component remains a content-switching
button inside TabList; its existing horizontal keyboard, selection and disabled behavior stay with
Base UI.

| Slot      | Default | Actual target                                                        |
| --------- | ------- | -------------------------------------------------------------------- |
| root      | button  | The actual Base UI Tab and destination for former native props       |
| content   | span    | The existing content wrapper used for label measurement              |
| icon      | span    | The optional, decorative wrapper around `icon`                       |
| label     | span    | The optional, measured wrapper around `label ?? children`            |
| badge     | span    | The optional wrapper around `badge`                                  |
| ripple    | span    | The existing ripple surface, preserving the internal interaction ref |
| focusRing | span    | The existing keyboard focus ring                                     |

`TabSlots`, `TabSlotProps`, `TabRootSlotProps` and `TabOwnerState` describe the API. Slots accept
native props as an object or an owner-state callback. Each mounted part resolves its callback once
per render; optional icon, label and badge callbacks do not run when that part is absent. Owner state
contains supplied content/configuration, normalized disabled/disableRipple, fixed horizontal
orientation, and the primitive's actual `selected` and `disabled` values. No second selection state
or private Base UI context is introduced.

```tsx
<Tab
  value="flights"
  label="Flights"
  icon={<FlightIcon />}
  slotProps={{
    root: { 'id': 'flights-tab', 'aria-controls': 'flights-panel', 'data-tracking': 'flights' },
    label: ({ selected }) => ({ className: selected ? 'active-label' : undefined }),
  }}
/>
```

Root callbacks may customize native attributes and styling from live state, but cannot set `id`.
Supply an ID through a static `slotProps.root` object instead. Base UI captures tab identity for
registration before invoking its live render callback; accepting callback IDs would make the DOM and
the panel relationship disagree. Types prohibit callback IDs, including structural callback return
types, and untyped callback IDs throw with static-object guidance. Static IDs are passed to the
primitive before registration. An explicit `aria-controls` is retained, including during SSR;
automatic relationships retain the existing Base UI limitation that their counterpart must register
on the client before the association settles. A matching panel ID remains the panel owner's
responsibility. This change does not introduce a new SSR relationship registry.

Role, button type, roving tab index, selected/disabled accessibility state and structural data markers
remain component-owned. The disabled primitive remains keyboard discoverable as before; native
`disabled` does not supersede its focus behavior. Native root click and focus handlers run once before
primitive activation, and `event.preventDefault()` cancels activation. Focus still reveals the tab
inside its local scroller. Other native handlers compose through the shared merger. Classes and style
compose, and refs retain both internal registration/measurement and React 19 cleanup.

Replacements must forward native props, children and ref to a semantically compatible node. A custom
root must preserve button/tab behavior; inner replacements must remain noninteractive. Inner slots
do not add tab stops, and icon, ripple and focus-ring wrappers remain hidden from accessibility APIs.
The content and label refs retain label-width observation and indicator sizing. Registered own-prop-only
library roots use the shared native bridge in the same module graph. Slot props keep their default
button/span types; custom required props and automatic polymorphic ref inference are not provided.
Owned children and raw HTML cannot be overridden through slot props.

The existing client boundary remains necessary for Base UI, ripple interaction and measurement.
Callbacks, event handlers and refs belong in consumer client code; native tag strings can cross RSC
boundaries. CSS stays precompiled, and the default DOM, dimensions, focus/ripple motion and reduced
motion rules are unchanged.

## Material UI comparison and sources

Reviewed 2026-12-03:

- [MUI Tab API](https://mui.com/material-ui/api/tab/), current page v9.6.0, lists its own content,
  value, disabled and ripple props, inherited ButtonBase props, and root/icon style rule names. It
  does not publish a Tab slots table. This API uses root/icon semantic names and shared MUI-style
  object/callback props while deliberately removing native top-level inheritance as requested.
- [MUI v9.6.0 Tab implementation](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tab/Tab.js),
  linked from that API, was inaccessible to the source reader. Exact implementation inspection is
  UNVERIFIED; no source was copied.
- [MUI structural customization](https://mui.com/material-ui/customization/overriding-component-structure/)
  provides the root/part convention, owner-state callbacks and default-element typing model.
- [Base UI Tabs](https://base-ui.com/react/components/tabs) and installed 1.9.0 Tab types/source
  establish primitive state, native registration, keyboard ownership and render lifecycle.

Content, label, badge, ripple and focusRing expose this implementation's real existing parts; no
absent wrapper is added for nominal compatibility. Existing MD3 icon positions stay top/start, and
MUI bottom/end, wrapped, classes/sx, link navigation and runtime theme overrides are not added.
See [the original Tabs design](../components/tabs.md) for dimensions, motion sources, adaptations
and the existing unverified Figma parity.

## Verification boundaries

Dated initial invariants, the explicit oracle amendment and source evidence are under
`test-results/ui-review/all-slots-2026-12-02/tab/`. Colocated type checks and six source SSR/adapter
tests cover native exclusions, all real parts, live selection/disabled callbacks, composition,
protected semantics, registered roots, static IDs, click/focus cancellation and React 19 ref cleanup.
The runtime harness uses existing class strings, not fresh CSS extraction. Actual DOM attachment,
keyboard/scroll/RTL behavior, measured geometry, viewed images, normal/reduced intermediate motion,
compiled CSS, production RSC/hydration and independent QA remain UNVERIFIED for parent integration.

<!-- customization-contract:start -->

## CSS customization

The [customization contract](../customization.md) defines the `md3e` layer, public component
tokens and stable semantic classes. Import readonly `tabClasses` / `TabClassKey` and
`tabTokens` / `TabTokenKey` from `/tabs` or the package root. Classes mount beside private extracted
classes on the existing native targets, including compatible replacement slots; no wrapper is added.

| Key                 | Stable class                 | Target and purpose                                                         |
| ------------------- | ---------------------------- | -------------------------------------------------------------------------- |
| `root`              | `md3e-Tab-root`              | The actual Base UI Tab and destination for former native props             |
| `content`           | `md3e-Tab-content`           | The existing content wrapper used for label measurement                    |
| `icon`              | `md3e-Tab-icon`              | The optional, decorative wrapper around icon                               |
| `label`             | `md3e-Tab-label`             | The optional, measured wrapper around label ?? children                    |
| `badge`             | `md3e-Tab-badge`             | The optional wrapper around badge                                          |
| `ripple`            | `md3e-Tab-ripple`            | The existing ripple surface, preserving the internal interaction ref       |
| `focusRing`         | `md3e-Tab-focusRing`         | The existing keyboard focus ring                                           |
| `selected`          | `md3e-Tab-selected`          | Root when Base UI reports the tab active, including uncontrolled selection |
| `disabled`          | `md3e-Tab-disabled`          | Root when Base UI reports the tab disabled                                 |
| `withIcon`          | `md3e-Tab-withIcon`          | Root when an icon is supplied                                              |
| `withLabel`         | `md3e-Tab-withLabel`         | Root when `label ?? children` is supplied                                  |
| `iconPositionTop`   | `md3e-Tab-iconPositionTop`   | Root only for an explicit `iconPosition="top"`                             |
| `iconPositionStart` | `md3e-Tab-iconPositionStart` | Root only for an explicit `iconPosition="start"`                           |

Browser/primitive state attributes remain internal inputs; browser focus and pointer state are CSS
predicates, not mirrored state classes. Unspecified icon placement retains its parent variant default.

### Tokens and precedence

All values use the `--md-comp-tab-` prefix and are read through fallbacks, never declared as public
defaults. Put tokens on the actual Tab root or a physical ancestor for all parts to inherit them;
slot-local values affect that slot only. Nested Tab roots inherit intentionally and local values win.

| Key                  | Custom property                      | Control / exact uncustomized fallback                                                                          |
| -------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `color`              | `--md-comp-tab-color`                | General content color; resting onSurfaceVariant, unselected hover/focus/press onSurface                        |
| `selectedColor`      | `--md-comp-tab-selected-color`       | Selected content; general `color`, then Tabs `activeColor`, then existing primary/secondary active-color alias |
| `disabledColor`      | `--md-comp-tab-disabled-color`       | Unavailable content, even when selected; general `color`, then onSurface at 38%                                |
| `labelFontFamily`    | `--md-comp-tab-label-font-family`    | titleSmall font family                                                                                         |
| `labelFontSize`      | `--md-comp-tab-label-font-size`      | titleSmall font size                                                                                           |
| `labelLineHeight`    | `--md-comp-tab-label-line-height`    | titleSmall line height                                                                                         |
| `labelFontWeight`    | `--md-comp-tab-label-font-weight`    | titleSmall font weight                                                                                         |
| `labelLetterSpacing` | `--md-comp-tab-label-letter-spacing` | titleSmall tracking                                                                                            |
| `paddingBlock`       | `--md-comp-tab-padding-block`        | Root block padding, 9px                                                                                        |
| `paddingInline`      | `--md-comp-tab-padding-inline`       | Root inline padding, 16px                                                                                      |
| `iconSize`           | `--md-comp-tab-icon-size`            | Existing icon wrapper inline/block/font size, 24px                                                             |
| `stackedGap`         | `--md-comp-tab-stacked-gap`          | Content row gap for stacked icon/label, 2px                                                                    |
| `inlineGap`          | `--md-comp-tab-inline-gap`           | Content column gap for inline icon/label, 8px                                                                  |
| `focusRingColor`     | `--md-comp-tab-focus-ring-color`     | Existing focus frame border, secondary                                                                         |
| `focusRingShape`     | `--md-comp-tab-focus-ring-shape`     | Existing focus frame corner, large (16px)                                                                      |

Content colors inherit into the icon/label and the existing currentColor state layer/ripple.
Specific selected/disabled controls precede general `color`; disabled selectors win over selection
and interaction. Explicit general `color` also applies to selected and unavailable content unless
their specific token wins. Forced colors intentionally use system colors for legible state cues.
Typography is consumed at the root so measured labels and inherited icon/badge text stay coherent.
Dimension values require CSS units. No speculative composition context fallback is added.

Coupled underline color/height/shape belong to `tabsTokens` on Tabs or a shared ancestor, not a
Tab-only indicator control. Static SSR underline and live indicator use the same inherited aliases;
the selected focus frame reserves that indicator height plus 1px. Focus pulse thickness/timing,
48px/64px row geometry, width observation, truncation and badge anchors are unchanged. Consumer
typography, spacing or icon values can deliberately change content geometry; the existing row and
measurement owners remain responsible for fitting it.
<!-- customization-contract:end -->
