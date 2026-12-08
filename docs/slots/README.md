# Component slots

Every public UI component exposes explicit own props and semantic `slots`/`slotProps`.
Native attributes, generic DOM events, `className`, `style` and `ref` belong to the relevant
slot. Component state, content, selection, form and navigation APIs remain explicit own props.

Timeline additionally accepts native root props at the top level for its explicitly requested
MUI-compatible API; `slotProps.root` still works and takes precedence. See [Timeline](timeline.md).
The [Accordion family](accordion.md) also accepts native root props for MUI composition compatibility.

`slots` chooses an element/component for an existing part; `slotProps` decorates that part.
A slot accepts an object or, where documented, a callback receiving current owner state.
Classes and styles merge, consumer handlers compose with internal handlers, and both refs survive.
The component retains structural identities, state semantics and its own children.

For example:

```tsx
<ThemeProvider slotProps={{ root: { id: 'application', dir: 'rtl' } }}>
  <Button slotProps={{ root: { 'onClick': submit, 'aria-describedby': 'submit-help' } }}>Continue</Button>
</ThemeProvider>
```

The [official Material UI structure guide](https://mui.com/material-ui/customization/overriding-component-structure/)
and each counterpart's API/source guide naming. Unlike MUI, this package intentionally does not
forward native props from the component's top level. Individual documents below identify shared
names, MD3 additions and absent parts. A `transition` name is not exposed when no compatible
replaceable transition exists. MUI dependencies, `.Mui*` classes, theme context, MD2 variants and
identical DOM are outside this contract.

Replacements must forward native props, children and ref to the actual node and preserve valid
HTML semantics. Slot props normally retain the default element's types, including when `slots`
selects a custom component; configure extra required props in a consumer adapter. Where an existing
`component` prop provides polymorphic typing, that component documents its stronger contract.
Registered library components use a private bridge inside the same React module graph. A replacement
must render a semantically compatible native node. Custom forwarding components remain responsible
for their own native forwarding behavior.

Composed popup/expansion triggers preserve a static ID from a registered child's native slot.
An explicit parent `slotProps.trigger.id` takes precedence. Use the parent trigger slot for an ID
derived from popup state; child owner-state callbacks are resolved only by their actual component
and are not invoked early to inspect registration identities.

Across an RSC-to-client boundary, use native tag strings or client component adapters that forward
native props and ref. Ordinary server component functions are not serializable slot values for a
client component; opaque client references cannot be identified by the private function registry.

For a Button trigger created in a server component, define a small client adapter and use that
adapter as the trigger element. This explicitly translates the primitive's native render props:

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

The server can then pass `trigger={<ButtonTrigger>Options</ButtonTrigger>}`. SplitButton supplies its
own private native trigger adapter so its built-in Menu composition works across this boundary.

Define replacement components outside render to retain native node, focus and ref identity. Use
owner-state slotProps callbacks for attributes that depend on current configuration or state.

Static slots do not introduce client boundaries. Event handlers, callback refs and function-valued
props must respect React's server/client serialization rules. Styling stays extracted at build time.

## Inventory and migration targets

The native target column is the usual migration destination for former top-level HTML props.
Read each component's document for input/trigger/action exceptions and required accessible naming.
The [machine-readable inventory](components.json) also drives the built declaration contract check.

| Component                                   | Usual native target |
| ------------------------------------------- | ------------------- |
| [Button](button.md)                         | `root`              |
| [Fab](fab.md)                               | `root`              |
| [ExtendedFab](extended-fab.md)              | `root`              |
| [FabMenu](fab-menu.md)                      | `root`              |
| [FabMenuItem](fab-menu-item.md)             | `root`              |
| [SplitButton](split-button.md)              | `root`              |
| [Calendar](calendar.md)                     | `root`              |
| [CalendarDay](calendar-day.md)              | `root`              |
| [RangeCalendar](range-calendar.md)          | `root`              |
| [ThemeProvider](theme-provider.md)          | `root`              |
| [IconButton](icon-button.md)                | `root`              |
| [AppBar](app-bar.md)                        | `root`              |
| [Dialog](dialog.md)                         | `paper`             |
| [DialogTitle](dialog-title.md)              | `root`              |
| [DialogContent](dialog-content.md)          | `root`              |
| [DialogContentText](dialog-content-text.md) | `root`              |
| [DialogActions](dialog-actions.md)          | `root`              |
| [List](list.md)                             | `root`              |
| [ListItem](list-item.md)                    | `root`              |
| [Checkbox](checkbox.md)                     | `root`              |
| [Switch](switch.md)                         | `root`              |
| [Slider](slider.md)                         | `root`              |
| [Radio](radio.md)                           | `root`              |
| [RadioGroup](radio-group.md)                | `root`              |
| [Avatar](avatar.md)                         | `root`              |
| [Badge](badge.md)                           | `root`              |
| [TextField](text-field.md)                  | `htmlInput`         |
| [Autocomplete](autocomplete.md)             | `root`              |
| [Popover](popover.md)                       | `paper`             |
| [PopoverClose](popover-close.md)            | `root`              |
| [Surface](surface.md)                       | `root`              |
| [Card](card.md)                             | `root`              |
| [CardContent](card-content.md)              | `root`              |
| [CardActions](card-actions.md)              | `root`              |
| [CardMedia](card-media.md)                  | `root`              |
| [CardActionArea](card-action-area.md)       | `root`              |
| [Shape](shape.md)                           | `root`              |
| [Search](search.md)                         | `root`              |
| [SearchBar](search-bar.md)                  | `root`              |
| [Typography](typography.md)                 | `root`              |
| [Link](link.md)                             | `root`              |
| [Skeleton](skeleton.md)                     | `root`              |
| [Divider](divider.md)                       | `root`              |
| [Tooltip](tooltip.md)                       | `tooltip`           |
| [Collapsible](collapsible.md)               | `root`              |
| [Accordion](accordion.md)                   | `root`              |
| [AccordionSummary](accordion-summary.md)    | `root`              |
| [AccordionDetails](accordion-details.md)    | `root`              |
| [AccordionActions](accordion-actions.md)    | `root`              |
| [ButtonGroup](button-group.md)              | `root`              |
| [ButtonGroupButton](button-group-button.md) | `root`              |
| [SegmentedButton](segmented-button.md)      | `root`              |
| [ButtonSegment](button-segment.md)          | `root`              |
| [BottomSheet](bottom-sheet.md)              | `paper`             |
| [SideSheet](side-sheet.md)                  | `paper`             |
| [Snackbar](snackbar.md)                     | `content`           |
| [LoadingIndicator](loading-indicator.md)    | `root`              |
| [ProgressIndicator](progress-indicator.md)  | `root`              |
| [Menu](menu.md)                             | `paper`             |
| [MenuItem](menu-item.md)                    | `root`              |
| [MenuCheckboxItem](menu-checkbox-item.md)   | `root`              |
| [MenuRadioItem](menu-radio-item.md)         | `root`              |
| [MenuRadioGroup](menu-radio-group.md)       | `root`              |
| [MenuGroup](menu-group.md)                  | `root`              |
| [MenuDivider](menu-divider.md)              | `root`              |
| [MenuSubmenu](menu-submenu.md)              | `paper`             |
| [Tabs](tabs.md)                             | `root`              |
| [TabList](tab-list.md)                      | `root`              |
| [Tab](tab.md)                               | `root`              |
| [TabPanel](tab-panel.md)                    | `root`              |
| [NavigationBar](navigation-bar.md)          | `root`              |
| [NavigationRail](navigation-rail.md)        | `root`              |
| [NavigationDrawer](navigation-drawer.md)    | `root`              |
| [NavigationItem](navigation-item.md)        | `root`              |
| [Chip](chip.md)                             | `root`              |
| [ChipSet](chip-set.md)                      | `root`              |
| [Toolbar](toolbar.md)                       | `root`              |
| [ToolbarOverflow](toolbar-overflow.md)      | `root`              |
| [DateField](date-field.md)                  | `root`              |
| [DateRangeField](date-range-field.md)       | `root`              |
| [DatePicker](date-picker.md)                | `root`              |
| [DateRangePicker](date-range-picker.md)     | `root`              |
| [Breadcrumbs](breadcrumbs.md)               | `root`              |

## Verification boundaries

The [verification report](verification.md) records executed package/integration checks, independent
UI re-verification, pending baseline review and explicit UNVERIFIED limits.

Per-component source/type/runtime evidence lives under
`test-results/ui-review/all-slots-2026-12-02/`. Final package, integration and independent browser
verification is recorded separately after the catalog is assembled. Focused source tests alone do
not establish CSS extraction, hydration, visual parity or motion quality. No visual baseline approval
is implied by this migration.
