# Component slots

`slots` selects a replacement element or component for an existing part. `slotProps` sets attributes on that part.
Keep content, selection, form state, and navigation on the component. Pass HTML attributes, DOM events, `className`,
`style`, and `ref` to the corresponding slot.

```tsx
<ThemeProvider slotProps={{ root: { id: 'application', dir: 'rtl' } }}>
  <Button slotProps={{ root: { 'type': 'submit', 'aria-describedby': 'submit-help' } }}>Continue</Button>
</ThemeProvider>
```

The [Accordion](accordion.md) and [Timeline](timeline.md) families also accept native root props at the top level.
In both families, `slotProps.root` takes precedence for ordinary attributes. Accordion combines the two refs.
For Timeline, use one ref. A ref in `slotProps.root` replaces the top-level ref.

## Hide a native element

Pass `hidden: true` to the slot that owns the element. For example, `slotProps.root.hidden` hides a
[TextField](text-field.md) and its label. `slotProps.htmlInput.hidden` hides only the input or textarea.
The element stays mounted, but neither it nor its descendants take up space or receive focus.
Pass `false` or remove the attribute to restore the component's layout.

You don't need a theme provider, extra class, or token. An explicit `display` override can make a
hidden element visible. The browser handles the separate `hidden="until-found"` state where supported.
Use the component's visibility API for popups. Hiding a trigger does not close a popup in a separate portal.

## Replacement components

A replacement must forward the default element's native props, children, and ref to a compatible DOM node.
Define the replacement outside the render function so rerenders preserve focus and ref identity.
The component still controls its children, state, and accessibility relationships.

A slot accepts an object or, where documented, a callback that receives the current component state.
Classes and styles merge. Consumer handlers run before internal handlers.
If a slot needs a prop that depends on current state, use a slot callback rather than defining a new component.

The slot type usually describes the default element even when `slots` selects another component.
Use an adapter for extra required props. Some components use the `component` prop to infer a different root type.
See the [component index](#inventory-and-migration-targets) for exceptions.

## Composed triggers

For a trigger that opens a popup or expands a panel, `slotProps.trigger.id` takes precedence over the child's ID.
A registered child can supply a static ID on its native slot.
If the ID depends on popup state, put the callback on the parent's trigger slot.
The parent does not evaluate a child's slot callback to get its ID.

## React Server Components

Static slots do not require a client component. When passing slots to a client component from a server component,
use native tag names or client adapters. An ordinary server function is not a serializable slot value.
Define event handlers, callback refs, and slot callbacks on the client side of the boundary.

Within one React module graph, the library can route native trigger props to a registered component's slot.
Across the server boundary, React can pass an opaque reference that the client registry cannot identify.
For example, this client adapter forwards trigger props to a [Button](button.md):

```tsx
'use client';

import type { ComponentPropsWithRef } from 'react';
import { Button } from '@flaut-travel/react-md3e/button';

export function ButtonTrigger({ children, disabled = false, ...nativeProps }: ComponentPropsWithRef<'button'>) {
  return (
    <Button disabled={disabled} slotProps={{ root: nativeProps }}>
      {children}
    </Button>
  );
}
```

A server component can then pass `trigger={<ButtonTrigger>Options</ButtonTrigger>}`.
[SplitButton](split-button.md) includes an adapter for its built-in Menu trigger.

## Inventory and migration targets

The table lists the usual destination for native props. Check the individual guide for input, trigger, action,
and accessible naming requirements. The [inventory](components.json) also drives the
[published declaration checks](../../packages/react-md3e/tests/slots/slots-api.test.mjs).

| Component                                               | Usual native target |
| ------------------------------------------------------- | ------------------- |
| [Accordion](accordion.md)                               | `root`              |
| [AccordionActions](accordion-actions.md)                | `root`              |
| [AccordionDetails](accordion-details.md)                | `root`              |
| [AccordionSummary](accordion-summary.md)                | `root`              |
| [AppBar](app-bar.md)                                    | `root`              |
| [Autocomplete](autocomplete.md)                         | `root`              |
| [Avatar](avatar.md)                                     | `root`              |
| [Badge](badge.md)                                       | `root`              |
| [BottomSheet](bottom-sheet.md)                          | `paper`             |
| [Breadcrumbs](breadcrumbs.md)                           | `root`              |
| [Button](button.md)                                     | `root`              |
| [ButtonGroup](button-group.md)                          | `root`              |
| [ButtonGroupButton](button-group-button.md)             | `root`              |
| [ButtonSegment](button-segment.md)                      | `root`              |
| [Calendar](calendar.md)                                 | `root`              |
| [CalendarDay](calendar-day.md)                          | `root`              |
| [Card](card.md)                                         | `root`              |
| [CardActionArea](card-action-area.md)                   | `root`              |
| [CardActions](card-actions.md)                          | `root`              |
| [CardContent](card-content.md)                          | `root`              |
| [CardMedia](card-media.md)                              | `root`              |
| [Checkbox](checkbox.md)                                 | `root`              |
| [Chip](chip.md)                                         | `root`              |
| [ChipSet](chip-set.md)                                  | `root`              |
| [Collapsible](collapsible.md)                           | `root`              |
| [DateField](date-field.md)                              | `root`              |
| [DatePicker](date-picker.md)                            | `root`              |
| [DateRangeField](date-range-field.md)                   | `root`              |
| [DateRangePicker](date-range-picker.md)                 | `root`              |
| [Dialog](dialog.md)                                     | `paper`             |
| [DialogActions](dialog-actions.md)                      | `root`              |
| [DialogContent](dialog-content.md)                      | `root`              |
| [DialogContentText](dialog-content-text.md)             | `root`              |
| [DialogTitle](dialog-title.md)                          | `root`              |
| [Divider](divider.md)                                   | `root`              |
| [ExtendedFab](extended-fab.md)                          | `root`              |
| [Fab](fab.md)                                           | `root`              |
| [FabMenu](fab-menu.md)                                  | `root`              |
| [FabMenuItem](fab-menu-item.md)                         | `root`              |
| [IconButton](icon-button.md)                            | `root`              |
| [Link](link.md)                                         | `root`              |
| [List](list.md)                                         | `root`              |
| [ListItem](list-item.md)                                | `root`              |
| [LoadingIndicator](loading-indicator.md)                | `root`              |
| [Menu](menu.md)                                         | `paper`             |
| [MenuCheckboxItem](menu-checkbox-item.md)               | `root`              |
| [MenuDivider](menu-divider.md)                          | `root`              |
| [MenuGroup](menu-group.md)                              | `root`              |
| [MenuItem](menu-item.md)                                | `root`              |
| [MenuRadioGroup](menu-radio-group.md)                   | `root`              |
| [MenuRadioItem](menu-radio-item.md)                     | `root`              |
| [MenuSubmenu](menu-submenu.md)                          | `paper`             |
| [NavigationBar](navigation-bar.md)                      | `root`              |
| [NavigationDrawer](navigation-drawer.md)                | `root`              |
| [NavigationItem](navigation-item.md)                    | `root`              |
| [NavigationRail](navigation-rail.md)                    | `root`              |
| [Popover](popover.md)                                   | `paper`             |
| [PopoverClose](popover-close.md)                        | `root`              |
| [ProgressIndicator](progress-indicator.md)              | `root`              |
| [Radio](radio.md)                                       | `root`              |
| [RadioGroup](radio-group.md)                            | `root`              |
| [RangeCalendar](range-calendar.md)                      | `root`              |
| [Search](search.md)                                     | `root`              |
| [SearchBar](search-bar.md)                              | `root`              |
| [SegmentedButton](segmented-button.md)                  | `root`              |
| [Shape](shape.md)                                       | `root`              |
| [SideSheet](side-sheet.md)                              | `paper`             |
| [Skeleton](skeleton.md)                                 | `root`              |
| [Slider](slider.md)                                     | `root`              |
| [Snackbar](snackbar.md)                                 | `content`           |
| [SplitButton](split-button.md)                          | `root`              |
| [Surface](surface.md)                                   | `root`              |
| [Switch](switch.md)                                     | `root`              |
| [Tab](tab.md)                                           | `root`              |
| [TabList](tab-list.md)                                  | `root`              |
| [TabPanel](tab-panel.md)                                | `root`              |
| [Tabs](tabs.md)                                         | `root`              |
| [TextField](text-field.md)                              | `htmlInput`         |
| [ThemeProvider](theme-provider.md)                      | `root`              |
| [Timeline](timeline.md)                                 | `root`              |
| [TimelineConnector](timeline-connector.md)              | `root`              |
| [TimelineContent](timeline-content.md)                  | `root`              |
| [TimelineDot](timeline-dot.md)                          | `root`              |
| [TimelineItem](timeline-item.md)                        | `root`              |
| [TimelineOppositeContent](timeline-opposite-content.md) | `root`              |
| [TimelineSeparator](timeline-separator.md)              | `root`              |
| [Toolbar](toolbar.md)                                   | `root`              |
| [ToolbarOverflow](toolbar-overflow.md)                  | `root`              |
| [Tooltip](tooltip.md)                                   | `tooltip`           |
| [Typography](typography.md)                             | `root`              |

## Compatibility and verification

Names follow [Material UI's structure conventions](https://mui.com/material-ui/customization/overriding-component-structure/)
where the component has a matching part. For example, a `transition` slot requires a replaceable transition.
The package does not promise MUI's DOM, `.Mui*` classes, theme context, or MD2 variants.

See the [slot migration verification record](verification.md) for the original package checks, independent UI review,
and coverage limits. For new slots, follow the [implementation guide](implementation-guide.md).
