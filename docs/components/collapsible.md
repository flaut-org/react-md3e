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

The trigger receives expanded/controls semantics and names the panel region by default. Base UI
measures height; precompiled CSS animates it and opacity. It never generates style rules. Reduced
motion removes transitions. Client behavior hydrates; initial root/trigger markup renders on the server.

<!-- customization-contract:start -->

## CSS customization

See [the accepted CSS contract](../customization.md) for component tokens, the `md3e` layer,
reset ordering and local overrides. The semantic classes below are versioned API; private hashes
and diagnostic data markers are not. Each class targets the corresponding existing native part.

### Collapsible

Export: `collapsibleClasses`. [Complete slot and class contract](../slots/collapsible.md).

| Key            | Stable class                    | Target and purpose                                          |
| -------------- | ------------------------------- | ----------------------------------------------------------- |
| `root`         | `md3e-Collapsible-root`         | Existing Base UI grouping root containing trigger and panel |
| `wrapper`      | `md3e-Collapsible-wrapper`      | Existing measured/animated Base UI Panel                    |
| `wrapperInner` | `md3e-Collapsible-wrapperInner` | Existing flow-root content wrapper inside the panel         |

<!-- customization-contract:end -->
