# Component implementations

Find a component in the [catalog](../../../../README.md#component-support).
The [slot inventory](../../../../docs/slots/components.json) pairs its implementation with the native slot guide.

Use [component ownership and test placement](../../../../docs/component-structure.md) to decide where files belong.
For example, [ListItem](list/list-item/) belongs to List, but the private [ListItemContent](list-item-content/)
also serves menu content. [Sheet](sheet/) is private even though BottomSheet and SideSheet both use it.

Keep component behavior separate from styling. Static presentation stays server-compatible.
For example, [Avatar](avatar/) delegates image loading to [AvatarImage](avatar/avatar-image/).
The initials path does not need that client state.

Before changing a public component, check the [API policy](../../../../docs/component-api.md),
[slot implementation guide](../../../../docs/slots/implementation-guide.md), and
[CSS customization workflow](../../../../docs/customization-implementation.md).
