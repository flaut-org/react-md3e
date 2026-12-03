# Slots

Shared, server-safe slot types and prop composition live here. They are private implementation
helpers, not a new package entry point. Define a map of semantic slot names to default elements,
then use `Slots<Elements>` and `SlotPropsMap<Elements>` for the component's public contract.
`SlotProps<Element>` is also available for individually declared slots.

`slots` selects replacement elements/components. Replacements must forward the default element's
props, children and ref to the actual DOM node. Slot props remain typed for the default element;
replacement-specific required props and inferred polymorphic refs are not supported. Replacement
types are broad ElementType like MUI; forwarding compatibility is the custom component's obligation.
Components with a different polymorphic contract should declare it explicitly.

`slotProps` accepts static objects, including native attributes, data attributes, className, style,
event handlers and ref. Children and dangerouslySetInnerHTML are excluded because the owning
component controls content. `SlotPropsMap<Elements, OwnerState>` also accepts a callback per slot;
`resolveSlotProps(value, ownerState)` resolves it without hooks. `SlotPropsValue<Props, OwnerState>`
is available for component-specific slot prop types. Omit OwnerState for a static-only contract.

`mergeSlotProps` delegates composition to Base UI's pure merge helper. Later ordinary props win;
classes concatenate, styles merge with later values winning, and handlers run consumer-first using
Base UI's internal handler composition. Its event extensions do not appear in our public types.
Refs are replaced by the prop merger; components compose forwarded and slot refs separately with
the server-safe `mergeSlotRefs` helper, or the existing client `useMergedRefs` hook. `mergeSlotRefs`
preserves callback cleanup, object refs, deduplication and stable identity for the same ref pair;
its weak cache retains no DOM node. None of these pure helpers adds a client directive.

Component-owned structural attributes belong after the merged props so consumer data attributes
cannot remove required semantics or CSS selectors. Consumer style values may intentionally override
presentation defaults. Components document MUI-compatible part names and MD3 adaptations in
`docs/slots`. Public components expose explicit own props; native HTML inheritance is replaced by
the corresponding `slotProps` entry throughout the catalog.

RSC callers must supply serializable props across client boundaries. Events and callback refs belong
in consumer client components; slot configuration alone does not make a component a client entry.

`getSlotElementId` reads a native/unregistered element's id or a registered component's static
native-slot id before a primitive registers its trigger. It never evaluates owner-state callbacks.
An explicit parent trigger-slot id takes precedence; dynamic registration IDs belong to that
parent slot, which has the appropriate live state before native composition.

`SlotElement` is the JSX form of the native element factory. It introduces no host element, hooks or
client directive. It can defer a native callback that closes over a ref through JSX when React's
static analysis cannot establish that a direct helper call will not invoke that callback in render.
