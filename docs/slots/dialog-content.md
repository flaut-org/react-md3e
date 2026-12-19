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
provider or runtime CSS insertion is added. It does not add roles or manage focus itself.
In paper and full-screen mode the owning Dialog adds a Tab stop to the overflowing body after
initial focus selection. It removes that stop when the body fits, preserving existing keyboard
focus until the user moves on. An explicit `slotProps.root.tabIndex`
always takes precedence. In body-scroll mode the viewport scrolls instead. The existing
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
tokens and stable semantic classes. Import `dialogContentClasses`, `DialogContentClassKey`,
`dialogContentTokens` and `DialogContentTokenKey` from `/dialog` or the package root. The classes
decorate the actual native root in default, native, forwarding and registered replacement branches;
the private compiled class and consumer classes remain alongside them without another wrapper.

| Key        | Stable class                  | Target and purpose                                                                                               |
| ---------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`     | `md3e-DialogContent-root`     | Actual dialog body root; content typography/insets/scroll styling and native attributes, events, class/style/ref |
| `dividers` | `md3e-DialogContent-dividers` | Same native root only when `dividers` is true; top/bottom boundaries and divided-body insets                     |

Browser/primitive state attributes remain internal inputs, not consumer structural selectors.
Compatibility `data-md3-dialog-content` and protected `data-dividers` markers remain intact. The
parent Dialog's stable structural selectors match this native root, including fullscreen and
body-scroll composition. The divided-content/following-actions selector uses the stable part/state
class constants instead of diagnostic markers. Its existing `24px` following-actions start inset is
a private contextual default read through the action root's effective padding-start alias, allowing
public DialogActions padding controls to take precedence. Its nonessential divider-state selector
weight is removed with `:where()`, so fullscreen's existing action inset takes precedence regardless
of component CSS arrival order.

### Tokens and exact fallback scope

These readonly names are supported controls consumed by the content's own extracted skin. Every
name starts with `--md-comp-dialog-content-`; no public defaults are written on the root or children.

| Key                 | Custom property                                | Fallback and scope                                                                                                                           |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `fontFamily`        | `--md-comp-dialog-content-font-family`         | `bodyMedium` system font family                                                                                                              |
| `fontSize`          | `--md-comp-dialog-content-font-size`           | `bodyMedium` system font size                                                                                                                |
| `lineHeight`        | `--md-comp-dialog-content-line-height`         | `bodyMedium` system line height                                                                                                              |
| `fontWeight`        | `--md-comp-dialog-content-font-weight`         | `bodyMedium` system weight                                                                                                                   |
| `letterSpacing`     | `--md-comp-dialog-content-letter-spacing`      | `bodyMedium` system tracking                                                                                                                 |
| `color`             | `--md-comp-dialog-content-color`               | `onSurfaceVariant` system color on the body root; nested independently styled parts retain their own color controls                          |
| `paddingInline`     | `--md-comp-dialog-content-padding-inline`      | `24px` at both logical inline edges in every state                                                                                           |
| `paddingBlockStart` | `--md-comp-dialog-content-padding-block-start` | Normal body `0px`; first-child body `24px`; divided body `16px` (including first child); fullscreen body's private contextual default `24px` |
| `paddingBlockEnd`   | `--md-comp-dialog-content-padding-block-end`   | `24px` normally; `16px` with dividers, including fullscreen                                                                                  |
| `dividerColor`      | `--md-comp-dialog-content-divider-color`       | `outlineVariant` system color when `dividers` is true                                                                                        |
| `dividerWidth`      | `--md-comp-dialog-content-divider-width`       | `1px` at both logical block boundaries when `dividers` is true                                                                               |

Typography retains the existing `bodyMedium` system-token/literal fallback chain, including its
baseline `0.2px` tracking (`0.0125rem` at a 16px root), not emphasized body typography. General padding
tokens apply to first-child, after-title, divided and fullscreen content; a public value on the
native root or a physical ancestor outranks all private contextual defaults. The build-only
`componentValue()` helper establishes public-token → private composition default → exact original
fallback precedence. The private effective padding-start alias is shared by the leaf's actual
padding property and the parent fullscreen rule; it is not another public token or runtime resolver.
Normal first-child and dividers selectors retain their exact original fallback values without
masking an inherited public override.

Use root component tokens for coupled design changes and `slotProps.root.className` for local CSS.
For example, `style: { [dialogContentTokens.paddingBlockStart]: '20px' }` is accepted directly without
a type assertion. An ordinary app class can override the `md3e`-layer skin without generated hash
knowledge, doubled selectors or important declarations. Do not place application-wide resets outside
their intended `reset` layer when relying on the library's typography.

Tokens follow physical DOM inheritance. An open Dialog's body inherits from its actual paper/portal
host, not an unrelated trigger. Use a shared theme/host ancestor or this native root's class/style;
the library does not copy computed values across portal boundaries. Body-scroll/fullscreen scroll
ownership, native semantics, parent-owned focus/motion and passive RSC compatibility do not change.

The dated pre-test inventory and scoped verification report are under
`test-results/ui-review/css-customization/dialog-content/`. Source SSR and types do not establish
fresh extracted CSS, browser geometry, hydration, viewed-image or independent QA PASS; those remain
explicit parent integration checks until executed.
<!-- customization-contract:end -->
