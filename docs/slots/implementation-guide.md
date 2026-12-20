# Add a component slot

Follow the [component API policy](../component-api.md) and the [slot contract](README.md).
Keep Base UI in control of interaction and accessibility. A slot replaces a native element, not the behavior behind it.

## Define the contract

1. Check the component design guide and identify the native node, its default element, and the behavior it must retain.
2. Compare the part with the official MUI API and source. If MUI has no counterpart, use the nearest composition pattern.
   Record the URLs, access date, and compatibility limits in the component's slot guide.
3. Name each slot after an actual part. Do not add inert slots for unsupported features or create wrappers to match MUI.
4. Document the default native target, supported attributes, callback state, and prop precedence.
   For class or token changes, follow the [customization workflow](../customization-implementation.md) before editing CSS.
5. For a new public component, add the source and guide paths to the [inventory](components.json).
   Link the guide in the [component index](README.md#inventory-and-migration-targets).

Keep component props explicit. Examples include `onChange`, `disabled`, `selected`, `href`, and `component`.
Route generic events, `id`, `dir`, `className`, `style`, and `ref` through the relevant `slotProps` entry.
Do not add an index signature or inherit a generic HTML prop type.
The inventory marks the native root exceptions for Accordion and Timeline with `"nativeProps": "mui"`.

## Declare slot types

Use the private [shared slot types](../../packages/react-md3e/src/internal/slots/slots.types.ts).

| Type                                   | Use                                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `Slots<ElementMap>`                    | Allow a replacement `ElementType` for each named part.                                     |
| `SlotProps<Element>`                   | Accept native props and data attributes. Exclude `children` and `dangerouslySetInnerHTML`. |
| `SlotPropsMap<ElementMap>`             | Type static props against each default element.                                            |
| `SlotPropsMap<ElementMap, OwnerState>` | Also allow callbacks that receive the component's current state.                           |
| `SlotPropsValue<Props, OwnerState>`    | Add callback support to a specialized prop type.                                           |

## Compose props and refs

1. Resolve each rendered slot once with `resolveSlotProps(value, ownerState)`.
   Use the current props and resolved state. Do not forward `ownerState`, `slots`, or `slotProps` to the DOM.
2. Use `mergeSlotProps<Element>(defaults, overrides)` to merge classes and styles and run consumer handlers first.
   Later values win for ordinary attributes. Preserve documented legacy aliases such as TextField's
   [`inputProps` and `InputProps`](text-field.md).
3. Compose refs separately. The prop merger replaces refs. Use `mergeSlotRefs(first, second)` in server-compatible code
   or `useMergedRefs` in an existing client component. Preserve internal registration and React 19 cleanup.
4. Apply required semantics after merging props. Protect roles, associations, state attributes, and structural markers.
   Keep accessible names and descriptions consistent with the final IDs.

## Render replacements

Use the private [slot element helpers](../../packages/react-md3e/src/internal/slots/render-slot-element.ts)
when a replacement can be a library component. A direct `<Root {...nativeProps}>` only works if `Root` accepts
those props at the top level.

- Register a library component with `registerSlotComponent(Component, 'root')`.
  Substitute its actual native slot name if it differs.
- For a passive slot, call `createSlotElement(Root, nativeProps, children)`.
  Pass only native attributes to the helper. Prefer this call to creating a JSX adapter with `slotComponent` during render.
  React's static component check can flag the adapter factory even though it caches component identities.
- If a native callback closes over a ref, use the private `SlotElement` JSX component to defer execution.
  It accepts `elementType`, `nativeProps`, and children without adding a host element.
- For a Base UI part, keep the interactive component mounted. Use
  `render={slotRender(Root ? createElement(Root) : undefined)}` for an optional replacement.
- In a render callback, use `renderSlotElement(element, nativeProps)`.
  Set component props on the element, as in `renderSlotElement(<Button variant="tonal">Save</Button>, nativeProps)`.

Before inspecting props on JSX that crosses a server boundary, call `resolveSlotElement`.
Use `getSlotElementId` to read static trigger IDs. Do not inspect React's private fields or call child state callbacks.
For opaque client references, follow the [trigger adapter example](README.md#react-server-components).

## Verify the slot

1. Before testing or reading implementation results, follow [UI Invariant Discovery](../testing/ui-quality.md).
   Record dated expectations for the default layout, replacements, keyboard behavior, ARIA relationships, callbacks, and refs.
2. Add type and behavior tests in the owner's `tests` directory. Verify that attributes reach the intended native node.
   Test actual focus, event cancellation, form registration, and ref cleanup where applicable.
   Write evidence through `test.info().outputPath()` or create the output directory first.
   Tests must not depend on ignored files from an earlier run.
3. Run [scoped checks and package verification](../customization-implementation.md#verify-the-change).
   Check automatic CSS loading, server imports, and hydration against the built package.
   Follow the UI workflow for independent review and image baselines. Mark unexecuted checks UNVERIFIED.
