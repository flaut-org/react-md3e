# Slot helpers

These private helpers compose native props without hooks or a client directive.
For component-specific names and restrictions, see the [slot guides](../../../../../docs/slots/README.md).

## Types and replacements

Define a map of semantic slot names to default elements. The [shared types](slots.types.ts) use that map:

- `Slots<Elements>` accepts replacement element types. A replacement must forward props, children, and the
  ref to the actual DOM node. `ElementType` does not enforce forwarding.
- `SlotProps<Element>` includes native props, data attributes, styles, events, and refs. It excludes
  `children` and `dangerouslySetInnerHTML` because the component controls content.
- `SlotPropsMap<Elements>` accepts static props. Add `OwnerState` as the second type argument to allow
  per-slot callbacks. Use `SlotPropsValue<Props, OwnerState>` for a custom prop type.
  [resolveSlotProps](resolve-slot-props.ts) evaluates a callback with the current state.

Slot props retain the default element's types. Declaring a replacement does not infer its required
props or ref type. Document polymorphic roots separately. Across a React Server Component boundary,
pass serializable props. Keep browser handlers and callback refs in consumer Client Components.

## Merge order and refs

[mergeSlotProps](merge-slot-props.ts) uses Base UI's prop merger. Later ordinary props and style values win.
Classes concatenate, and consumer handlers run before internal handlers. Do not expose Base UI event
extensions in public types. Apply required structural and semantic attributes after merging.

The prop merger replaces refs. To notify both refs, compose them separately with
[mergeSlotRefs](merge-slot-refs.ts) or [useMergedRefs](../hooks/use-merged-refs.hook.ts) in a client component.
`mergeSlotRefs` preserves React 19 callback cleanup, deduplicates identical refs, and returns the
same callback for the same ordered pair. Its weak cache stores no DOM nodes.

## Composed triggers

The [element adapter](render-slot-element.ts) routes native props to registered component slots.
It does not add native attributes to a component's public API.

1. Before reading a deferred trigger's props, call `resolveSlotElement`. It uses React traversal to preserve
   element identity and the original key. It throws `TypeError` if traversal does not yield one valid element.
2. Use `getSlotElementId` to read a native or unregistered element's `id` or a registered native slot's static `id`.
   It does not evaluate owner-state callbacks. Put a dynamic ID on the parent's trigger slot, which takes precedence.
3. Use `renderSlotElement` for an existing element or `createSlotElement` for an element type.
   Preserve registered IDs, roles, and live ARIA relationships. The adapter combines description IDs
   and keeps React's reserved `key` out of DOM props.

[SlotElement](slot-element.component.tsx) exposes the factory as JSX without adding a DOM wrapper.
Use it when React's static analysis cannot tell that a helper call defers a callback that captures a ref.
