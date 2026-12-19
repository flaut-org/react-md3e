# Collapsible

See the [slot API and Material UI adaptations](../slots/collapsible.md). Native root props use
`slotProps.root`; the measured panel is `wrapper`, with `wrapperInner` for its content.

A disclosure utility on [Base UI Collapsible](https://base-ui.com/react/components/collapsible),
exported from the root and `/collapsible`. MD3 has no standalone Collapsible visual catalog;
this wrapper supplies disclosure behavior and height/opacity motion using our existing spring curve.

```tsx
<Collapsible trigger={<Button variant="text">More details</Button>} keepMounted>
  <Typography>Additional information</Typography>
</Collapsible>
```

`open`/`defaultOpen` control expansion. `onOpenChange(open,event)` can return false or newly prevent
the event to cancel. `trigger` is an optional element forwarding props/ref; without it the consumer
controls open programmatically. `disabled` disables the disclosure trigger. `keepMounted` retains
child state after closing and removes closed content from the tab order. `panelProps` configures the
panel's native div attributes/ref as a retained compatibility alias; `slotProps.wrapper` takes
precedence and composes refs/events. Root native attributes/events/class/style/ref use `slotProps.root`.
Use `slotProps.trigger` to decorate the supplied trigger element.

Prefer a native button or Button. A non-native trigger such as `<span>More details</span>` receives
button semantics and keyboard activation with Enter and Space. Custom components must forward
the supplied props and ref to the same DOM element. Its tag is determined when the ref attaches
during hydration; intrinsic elements are known during server rendering.

The trigger receives expanded/controls semantics and names the panel region by default. Base UI
measures height; precompiled CSS animates it and opacity. It never generates style rules. Reduced
motion removes transitions. Client behavior hydrates; initial root/trigger markup renders on the server.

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
