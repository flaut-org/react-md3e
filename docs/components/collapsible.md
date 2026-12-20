# Collapsible

Use `Collapsible` to show or hide content without prescribing a visual style. Import it from
the package root or `/collapsible`. It uses [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
for disclosure behavior. Material 3 does not define a standalone Collapsible component.

```tsx
<Collapsible trigger={<Button variant="text">More details</Button>} keepMounted>
  <Typography>Additional information</Typography>
</Collapsible>
```

Use `open` to control expansion or `defaultOpen` to set the initial state. Without a `trigger`,
control `open` programmatically. In `onOpenChange(open, event)`, return `false` or call
`preventDefault()` on an unprevented event to cancel a change. Set `disabled` to disable the trigger.
Set `keepMounted` to retain child state without leaving closed content in the tab order.

Use [Collapsible slots](../slots/collapsible.md) to set native props and refs. The root is `root`,
the measured panel is `wrapper`, and its content is `wrapperInner`. Use `slotProps.trigger` for
the supplied trigger. `slotProps.wrapper` overrides legacy `panelProps` and composes refs and handlers.

Prefer a native button or Button. A non-native trigger such as `<span>More details</span>` receives
button semantics and keyboard activation with Enter and Space. Custom components must forward
the supplied props and ref to the same DOM element. Its tag is determined when the ref attaches
during hydration; intrinsic elements are known during server rendering.

By default, the trigger names the panel region and exposes `aria-expanded` and `aria-controls`.
The server renders the root and trigger. After hydration, Base UI measures panel height.
Compiled CSS animates height and opacity with the shared spring. Reduced motion removes the transitions.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Collapsible

Export: `collapsibleClasses`. [Authoritative slot and class contract](../slots/collapsible.md).

| Key            | Stable class                    | Target, state or fallback                                            |
| -------------- | ------------------------------- | -------------------------------------------------------------------- |
| `root`         | `md3e-Collapsible-root`         | Existing Base UI grouping root containing trigger and panel          |
| `trigger`      | `md3e-Collapsible-trigger`      | Actual optional supplied disclosure button; absent without a trigger |
| `wrapper`      | `md3e-Collapsible-wrapper`      | Existing measured/animated Base UI Panel                             |
| `wrapperInner` | `md3e-Collapsible-wrapperInner` | Existing flow-root content wrapper inside the panel                  |

Export: `collapsibleTokens`.

| Key                 | CSS custom property                        | Target, state or fallback                                                                                         |
| ------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `overflow`          | `--md-comp-collapsible-overflow`           | `wrapper` overflow; `hidden` in every mounted state                                                               |
| `heightTransition`  | `--md-comp-collapsible-height-transition`  | Height transition duration/easing (optional delay); shared default spatial spring, `motion('spatial', 'default')` |
| `opacityTransition` | `--md-comp-collapsible-opacity-transition` | Opacity transition duration/easing (optional delay); shared fast effects spring, `motion('effects')`              |

<!-- customization-contract:end -->
