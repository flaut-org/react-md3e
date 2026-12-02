# Slots

Shared, server-safe slot types and prop composition live here. They are private implementation
helpers, not a new package entry point. Define a map of semantic slot names to default elements,
then use `Slots<Elements>` and `SlotPropsMap<Elements>` for the component's public contract.
`SlotProps<Element>` is also available for individually declared slots.

`slots` selects replacement elements/components. Replacements must forward the default element's
props, children and ref to the actual DOM node. Slot props remain typed for the default element;
replacement-specific required props and inferred polymorphic refs are not supported. Components
with a different polymorphic contract should declare it explicitly.

`slotProps` accepts static objects, including native attributes, data attributes, className, style,
event handlers and ref. Children and dangerouslySetInnerHTML are excluded because the owning
component controls content. State callbacks are not part of this initial shared contract.

`mergeSlotProps` delegates composition to Base UI's pure merge helper. Later ordinary props win;
classes concatenate, styles merge with later values winning, and handlers run consumer-first using
Base UI's internal handler composition. Its event extensions do not appear in our public types.
Refs are replaced, not merged; interactive components needing multiple refs must compose them with
the existing `useMergedRefs` hook. The helper itself has no hooks or client directive.

Component-owned structural attributes belong after the merged props so consumer data attributes
cannot remove required semantics or CSS selectors. Consumer style values may intentionally override
presentation defaults. ThemeProvider is the first consumer; existing component APIs are unchanged.

RSC callers must supply serializable props across client boundaries. Events and callback refs belong
in consumer client components; slot configuration alone does not make a component a client entry.
