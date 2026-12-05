# Component class reference

Accepted before component CSS changes, 2026-12-05. The component rollout implements these
semantic class targets. Each component guide records supported tokens and any additional states.
See [CSS customization](customization.md) for layer ordering, compatibility and override behavior.

## Button

Export: `buttonClasses`. [Slot contract](slots/button.md).

| Key                | Stable class                   | Target and purpose                                                                                                  |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `root`             | `md3e-Button-root`             | Native root props; custom button roots stay composed through Base UI. Existing guarded anchor behavior is retained. |
| `startIcon`        | `md3e-Button-startIcon`        | Existing decorative startIcon wrapper; rendered only when startIcon is supplied.                                    |
| `endIcon`          | `md3e-Button-endIcon`          | Existing decorative endIcon wrapper; rendered only when endIcon is supplied.                                        |
| `loadingIndicator` | `md3e-Button-loadingIndicator` | Existing centered loading wrapper; rendered while loading; retains spinner fallback.                                |
| `label`            | `md3e-Button-label`            | Library-specific text wrapper preserving MD3 content layout.                                                        |

## Fab

Export: `fabClasses`. [Slot contract](slots/fab.md).

| Key    | Stable class    | Target and purpose                                                                             |
| ------ | --------------- | ---------------------------------------------------------------------------------------------- |
| `root` | `md3e-Fab-root` | Actual Button/Base UI interactive root; native attrs, handlers, style/class and ref            |
| `icon` | `md3e-Fab-icon` | Existing decorative wrapper around children; required icon marker and aria-hidden remain owned |

## ExtendedFab

Export: `extendedFabClasses`. [Slot contract](slots/extended-fab.md).

| Key     | Stable class             | Target and purpose                                                                                              |
| ------- | ------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `root`  | `md3e-ExtendedFab-root`  | Actual Button/Base UI interaction root; native attributes, style/class, handlers and ref                        |
| `icon`  | `md3e-ExtendedFab-icon`  | Existing leading Button icon wrapper, present only with startIcon; decorative and outside the tab sequence      |
| `label` | `md3e-ExtendedFab-label` | Existing ExtendedFab label/opacity-transition target; contains owned children and is aria-hidden when collapsed |

## FabMenu

Export: `fabMenuClasses`. [Slot contract](slots/fab-menu.md).

| Key          | Stable class              | Target and purpose                      |
| ------------ | ------------------------- | --------------------------------------- |
| `root`       | `md3e-FabMenu-root`       | The corresponding semantic native slot. |
| `fab`        | `md3e-FabMenu-fab`        | The corresponding semantic native slot. |
| `icons`      | `md3e-FabMenu-icons`      | The corresponding semantic native slot. |
| `icon`       | `md3e-FabMenu-icon`       | The corresponding semantic native slot. |
| `openIcon`   | `md3e-FabMenu-openIcon`   | The corresponding semantic native slot. |
| `portal`     | `md3e-FabMenu-portal`     | The corresponding semantic native slot. |
| `backdrop`   | `md3e-FabMenu-backdrop`   | The corresponding semantic native slot. |
| `positioner` | `md3e-FabMenu-positioner` | The corresponding semantic native slot. |

## FabMenuItem

Export: `fabMenuItemClasses`. [Slot contract](slots/fab-menu-item.md).

| Key           | Stable class                   | Target and purpose                      |
| ------------- | ------------------------------ | --------------------------------------- |
| `root`        | `md3e-FabMenuItem-root`        | The corresponding semantic native slot. |
| `fab`         | `md3e-FabMenuItem-fab`         | The corresponding semantic native slot. |
| `content`     | `md3e-FabMenuItem-content`     | The corresponding semantic native slot. |
| `leadingIcon` | `md3e-FabMenuItem-leadingIcon` | The corresponding semantic native slot. |
| `label`       | `md3e-FabMenuItem-label`       | The corresponding semantic native slot. |

## SplitButton

Export: `splitButtonClasses`. [Slot contract](slots/split-button.md).

| Key                | Stable class                        | Target and purpose                      |
| ------------------ | ----------------------------------- | --------------------------------------- |
| `root`             | `md3e-SplitButton-root`             | The corresponding semantic native slot. |
| `button`           | `md3e-SplitButton-button`           | The corresponding semantic native slot. |
| `menuButton`       | `md3e-SplitButton-menuButton`       | The corresponding semantic native slot. |
| `icon`             | `md3e-SplitButton-icon`             | The corresponding semantic native slot. |
| `startIcon`        | `md3e-SplitButton-startIcon`        | The corresponding semantic native slot. |
| `label`            | `md3e-SplitButton-label`            | The corresponding semantic native slot. |
| `loadingIndicator` | `md3e-SplitButton-loadingIndicator` | The corresponding semantic native slot. |
| `portal`           | `md3e-SplitButton-portal`           | The corresponding semantic native slot. |
| `backdrop`         | `md3e-SplitButton-backdrop`         | The corresponding semantic native slot. |
| `positioner`       | `md3e-SplitButton-positioner`       | The corresponding semantic native slot. |

## Calendar

Export: `calendarClasses`. [Slot contract](slots/calendar.md).

| Key                       | Stable class                            | Target and purpose                                                                      |
| ------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------- |
| `root`                    | `md3e-Calendar-root`                    | Calendar group; native id, dir, ref, classes, styles, events and group accessible name. |
| `calendarHeader`          | `md3e-Calendar-calendarHeader`          | Existing header wrapper with its calendar-owned heading and controls.                   |
| `switchViewButton`        | `md3e-Calendar-switchViewButton`        | Heading/view switch through Base UI Button; rendered when multiple views are available. |
| `switchViewIcon`          | `md3e-Calendar-switchViewIcon`          | Decorative indicator inside the view switch.                                            |
| `day`                     | `md3e-Calendar-day`                     | Existing semantic day replacement/decorations, including range/preview state.           |
| `grid`                    | `md3e-Calendar-grid`                    | Day-grid ARIA, including aria-multiselectable; also wraps the active month/year view.   |
| `viewTransitionContainer` | `md3e-Calendar-viewTransitionContainer` | Existing page viewport; CSS class, transition state and presentation role remain owned. |

## CalendarDay

Export: `calendarDayClasses`. [Slot contract](slots/calendar-day.md).

| Key    | Stable class            | Target and purpose                                                  |
| ------ | ----------------------- | ------------------------------------------------------------------- |
| `root` | `md3e-CalendarDay-root` | Native attributes, ARIA, id, dir, className, style, events and ref. |

## RangeCalendar

Export: `rangeCalendarClasses`. [Slot contract](slots/range-calendar.md).

| Key                       | Stable class                                 | Target and purpose                                                                              |
| ------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `root`                    | `md3e-RangeCalendar-root`                    | The single outer range group; native id, dir, ref, classes, styles, events and accessible name. |
| `monthContainer`          | `md3e-RangeCalendar-monthContainer`          | Each Calendar panel root, without adding a wrapper around its header/grid.                      |
| `calendarHeader`          | `md3e-RangeCalendar-calendarHeader`          | Each panel's existing header wrapper and calendar-owned navigation/heading.                     |
| `day`                     | `md3e-RangeCalendar-day`                     | Existing semantic day replacement/decorations, localized children and range/preview flags.      |
| `grid`                    | `md3e-RangeCalendar-grid`                    | Each day grid, with its heading association and range-owned aria-multiselectable.               |
| `viewTransitionContainer` | `md3e-RangeCalendar-viewTransitionContainer` | Each existing page viewport, preserving transition classes/data and presentation role.          |

## ThemeProvider

Export: `themeProviderClasses`. [Slot contract](slots/theme-provider.md).

| Key    | Stable class              | Target and purpose                                                                      |
| ------ | ------------------------- | --------------------------------------------------------------------------------------- |
| `root` | `md3e-ThemeProvider-root` | CSS scope, generated token variables, native attributes, styles, event handlers and ref |

## IconButton

Export: `iconButtonClasses`. [Slot contract](slots/icon-button.md).

| Key    | Stable class           | Target and purpose                                                                                                                      |
| ------ | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-IconButton-root` | Native button props, data attributes, class/style, events, ref, and required accessible name. Replaced with Base UI render composition. |

## AppBar

Export: `appBarClasses`. [Slot contract](slots/app-bar.md).

| Key              | Stable class                 | Target and purpose                                                             |
| ---------------- | ---------------------------- | ------------------------------------------------------------------------------ |
| `root`           | `md3e-AppBar-root`           | Actual app-bar surface, native attributes, class/style, generic events and ref |
| `navigationIcon` | `md3e-AppBar-navigationIcon` | Existing wrapper around the supplied navigation control                        |
| `actions`        | `md3e-AppBar-actions`        | Existing wrapper around the supplied action controls                           |
| `title`          | `md3e-AppBar-title`          | Existing title wrapper when title content is rendered                          |
| `subtitle`       | `md3e-AppBar-subtitle`       | Existing subtitle wrapper when a subtitle is rendered                          |

## Dialog

Export: `dialogClasses`. [Slot contract](slots/dialog.md).

| Key         | Stable class            | Target and purpose                                 |
| ----------- | ----------------------- | -------------------------------------------------- |
| `root`      | `md3e-Dialog-root`      | Native div props, className, style, ref and events |
| `backdrop`  | `md3e-Dialog-backdrop`  | Native div props, className, style, ref and events |
| `container` | `md3e-Dialog-container` | Native div props, className, style, ref and events |
| `paper`     | `md3e-Dialog-paper`     | Native div props, className, style, ref and events |

## DialogTitle

Export: `dialogTitleClasses`. [Slot contract](slots/dialog-title.md).

| Key    | Stable class            | Target and purpose                                                                 |
| ------ | ----------------------- | ---------------------------------------------------------------------------------- |
| `root` | `md3e-DialogTitle-root` | Actual Base UI Title heading; names its surrounding Dialog                         |
| `icon` | `md3e-DialogTitle-icon` | Existing optional decorative icon wrapper above the heading content; MD3 extension |

## DialogContent

Export: `dialogContentClasses`. [Slot contract](slots/dialog-content.md).

| Key    | Stable class              | Target and purpose                                                                                             |
| ------ | ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogContent-root` | Dialog body container, existing compiled content/scroll styling and native attributes, events, class/style/ref |

## DialogContentText

Export: `dialogContentTextClasses`. [Slot contract](slots/dialog-content-text.md).

| Key    | Stable class                  | Target and purpose                                                                      |
| ------ | ----------------------------- | --------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogContentText-root` | Actual Base UI description paragraph, compiled text class, native attributes/events/ref |

## DialogActions

Export: `dialogActionsClasses`. [Slot contract](slots/dialog-actions.md).

| Key    | Stable class              | Target and purpose                                                                    |
| ------ | ------------------------- | ------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogActions-root` | Existing action layout, native attributes, ARIA/data, generic events, class/style/ref |

## List

Export: `listClasses`. [Slot contract](slots/list.md).

| Key    | Stable class     | Target and purpose                                                               |
| ------ | ---------------- | -------------------------------------------------------------------------------- |
| `root` | `md3e-List-root` | The list itself; selectable modes retain Base UI ToggleGroup and role="listbox". |

## ListItem

Export: `listItemClasses`. [Slot contract](slots/list-item.md).

| Key                  | Stable class                       | Target and purpose                      |
| -------------------- | ---------------------------------- | --------------------------------------- |
| `root`               | `md3e-ListItem-root`               | The corresponding semantic native slot. |
| `action`             | `md3e-ListItem-action`             | The corresponding semantic native slot. |
| `content`            | `md3e-ListItem-content`            | The corresponding semantic native slot. |
| `selectionIndicator` | `md3e-ListItem-selectionIndicator` | The corresponding semantic native slot. |
| `actionRow`          | `md3e-ListItem-actionRow`          | The corresponding semantic native slot. |
| `leadingAction`      | `md3e-ListItem-leadingAction`      | The corresponding semantic native slot. |
| `secondaryAction`    | `md3e-ListItem-secondaryAction`    | The corresponding semantic native slot. |
| `expansionIndicator` | `md3e-ListItem-expansionIndicator` | The corresponding semantic native slot. |
| `expansionPanel`     | `md3e-ListItem-expansionPanel`     | The corresponding semantic native slot. |
| `expansionContent`   | `md3e-ListItem-expansionContent`   | The corresponding semantic native slot. |
| `ripple`             | `md3e-ListItem-ripple`             | The corresponding semantic native slot. |

## Checkbox

Export: `checkboxClasses`. [Slot contract](slots/checkbox.md).

| Key         | Stable class              | Target and purpose                                                 |
| ----------- | ------------------------- | ------------------------------------------------------------------ |
| `root`      | `md3e-Checkbox-root`      | slots.root; native span props or live owner-state callback         |
| `input`     | `md3e-Checkbox-input`     | Restricted static slotProps.input; no replacement in Base UI 1.9   |
| `indicator` | `md3e-Checkbox-indicator` | MD3 extension: slots.indicator; native span props or live callback |
| `ripple`    | `md3e-Checkbox-ripple`    | MD3 extension: slots.ripple; native span props or live callback    |

## Switch

Export: `switchClasses`. [Slot contract](slots/switch.md).

| Key          | Stable class             | Target and purpose                                                 |
| ------------ | ------------------------ | ------------------------------------------------------------------ |
| `root`       | `md3e-Switch-root`       | Visible span / Base UI Switch.Root, the 52×48 switch hit target    |
| `switchBase` | `md3e-Switch-switchBase` | Moving span containing the ripple and thumb                        |
| `track`      | `md3e-Switch-track`      | Decorative track span                                              |
| `thumb`      | `md3e-Switch-thumb`      | Base UI Switch.Thumb rendered as a span                            |
| `input`      | `md3e-Switch-input`      | Base UI's visually hidden native checkbox, beside the visible root |

## Slider

Export: `sliderClasses`. [Slot contract](slots/slider.md).

| Key          | Stable class             | Target and purpose                                                                                                                                                                            |
| ------------ | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`       | `md3e-Slider-root`       | Base UI group wrapper. SliderOwnerState contains resolved variant, size, orientation, disabled, bounds, increments, marks, current values, active thumb index, dragging and value-label mode. |
| `rail`       | `md3e-Slider-rail`       | Each inactive split-track segment; adds index, part, percentage from/to and active. Standard has one, centered/range have two.                                                                |
| `track`      | `md3e-Slider-track`      | Selected split-track segment; same segment state as rail.                                                                                                                                     |
| `thumb`      | `md3e-Slider-thumb`      | Each Base UI thumb target; adds index, scalar value, active, focused and label open.                                                                                                          |
| `input`      | `md3e-Slider-input`      | Each registered native range input inside its thumb; same state as thumb.                                                                                                                     |
| `mark`       | `md3e-Slider-mark`       | Step/custom stop dots and Material endpoint dots; adds index, value, active.                                                                                                                  |
| `markLabel`  | `md3e-Slider-markLabel`  | Each supplied mark's decorative label; adds that mark's index, value, active.                                                                                                                 |
| `valueLabel` | `md3e-Slider-valueLabel` | Each thumb's formatted value pill, mounted when display is auto/on; same state as thumb.                                                                                                      |

## Radio

Export: `radioClasses`. [Slot contract](slots/radio.md).

| Key         | Stable class           | Target and purpose                                                     |
| ----------- | ---------------------- | ---------------------------------------------------------------------- |
| `root`      | `md3e-Radio-root`      | Replacement plus native props or live owner-state callback             |
| `input`     | `md3e-Radio-input`     | Five supported static settings only; no replacement API in Base UI 1.9 |
| `indicator` | `md3e-Radio-indicator` | Replacement plus native props or live callback; MD3 extension          |
| `ripple`    | `md3e-Radio-ripple`    | Replacement plus native props or live callback; MD3 extension          |

## RadioGroup

Export: `radioGroupClasses`. [Slot contract](slots/radio-group.md).

| Key    | Stable class           | Target and purpose                                                                            |
| ------ | ---------------------- | --------------------------------------------------------------------------------------------- |
| `root` | `md3e-RadioGroup-root` | Actual Base UI radio group container, native attributes/events, class/style/ref and direction |

## Avatar

Export: `avatarClasses`. [Slot contract](slots/avatar.md).

| Key        | Stable class           | Target and purpose                                                                                                                                                                                                                                         |
| ---------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`     | `md3e-Avatar-root`     | Whole avatar: id, dir, raw ARIA, className, style, native events and root ref. Own alt supplies its accessible name unless root ARIA supplies one.                                                                                                         |
| `img`      | `md3e-Avatar-img`      | Actual Base UI image, mounted in server HTML when own src or srcSet is present. Accepts loading, sizes, decoding, native load/error callbacks and image ref.                                                                                               |
| `fallback` | `md3e-Avatar-fallback` | Base UI fallback containing children, the first Unicode code point of trimmed alt or the existing person icon. Without an image, default content remains directly inside the root; explicitly configuring this slot adds its requested fallback container. |

## Badge

Export: `badgeClasses`. [Slot contract](slots/badge.md).

| Key     | Stable class       | Target and purpose                                              |
| ------- | ------------------ | --------------------------------------------------------------- |
| `root`  | `md3e-Badge-root`  | Badge places anchor children before the indicator.              |
| `badge` | `md3e-Badge-badge` | Badge derives the visible label from count/content and variant. |

## TextField

Export: `textFieldClasses`. [Slot contract](slots/text-field.md).

| Key              | Stable class                    | Target and purpose                                                                                                                               |
| ---------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `root`           | `md3e-TextField-root`           | Outer field's native attributes, className, style, dir, ref and events.                                                                          |
| `input`          | `md3e-TextField-input`          | MD3 input container. Native container props/ref and startAdornment/endAdornment; input-component props listed below route to the actual control. |
| `htmlInput`      | `md3e-TextField-htmlInput`      | Native control attributes, validation constraints, ARIA/data attributes, events and ref.                                                         |
| `inputLabel`     | `md3e-TextField-inputLabel`     | Label native props/ref plus shrink; the association id and htmlFor remain coherent with the control.                                             |
| `formHelperText` | `md3e-TextField-formHelperText` | Supporting text native props/ref; its id is included in the control's aria-describedby.                                                          |

## Autocomplete

Export: `autocompleteClasses`. [Slot contract](slots/autocomplete.md).

| Key              | Stable class                       | Target and purpose                                                                                                                                          |
| ---------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`           | `md3e-Autocomplete-root`           | Outer field wrapper. Native id, class/style, direction, events and ref.                                                                                     |
| `listbox`        | `md3e-Autocomplete-listbox`        | Option collection; native classes/style, ARIA label, events and ref. Base UI retains the listbox role, generated id, virtual focus and option registration. |
| `paper`          | `md3e-Autocomplete-paper`          | Popup surface. Retains compiled MD3 Menu classes, structural data, motion and Base UI popup/focus lifecycle.                                                |
| `popper`         | `md3e-Autocomplete-popper`         | Positioned popup wrapper; native decorations/ref. Field anchoring, 4px offset, alignment and collision handling stay internal.                              |
| `clearIndicator` | `md3e-Autocomplete-clearIndicator` | Clear-selection action, with native props/ref and consumer-first handlers.                                                                                  |
| `popupIndicator` | `md3e-Autocomplete-popupIndicator` | Popup toggle, with native props/ref and consumer-first handlers. Default accessible label follows open/closed state.                                        |
| `chip`           | `md3e-Autocomplete-chip`           | Replaces the complete selected-value presentation. Native props decorate its actual root; supported Chip own props are described below.                     |
| `status`         | `md3e-Autocomplete-status`         | Message presentation inside Combobox.Empty; native decorations/ref. The persistent Base UI parent retains the polite atomic live region.                    |

## Popover

Export: `popoverClasses`. [Slot contract](slots/popover.md).

| Key          | Stable class              | Target and purpose                                                                                                                                                              |
| ------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`       | `md3e-Popover-root`       | Actual theme-inheriting Base UI portal.                                                                                                                                         |
| `paper`      | `md3e-Popover-paper`      | Actual Base UI popup and the target for previous top-level native props.                                                                                                        |
| `backdrop`   | `md3e-Popover-backdrop`   | Real Base UI backdrop, mounted only when a replacement or slot props are supplied. Defaults to a transparent fixed viewport overlay; native events and styles are configurable. |
| `positioner` | `md3e-Popover-positioner` | Existing Base UI positioned wrapper; an extension for this anatomy.                                                                                                             |
| `dismiss`    | `md3e-Popover-dismiss`    | Existing visually hidden modal fallback close control; present only with modal.                                                                                                 |

## PopoverClose

Export: `popoverCloseClasses`. [Slot contract](slots/popover-close.md).

| Key                | Stable class                         | Target and purpose                                                        |
| ------------------ | ------------------------------------ | ------------------------------------------------------------------------- |
| `root`             | `md3e-PopoverClose-root`             | Actual native close control, composed with Base UI Close and Button       |
| `startIcon`        | `md3e-PopoverClose-startIcon`        | Existing decorative leading wrapper, when startIcon is supplied           |
| `endIcon`          | `md3e-PopoverClose-endIcon`          | Existing decorative trailing wrapper, when endIcon is supplied            |
| `label`            | `md3e-PopoverClose-label`            | Existing MD3 content wrapper; an extension beyond MUI's formal Button API |
| `loadingIndicator` | `md3e-PopoverClose-loadingIndicator` | Existing centered loading wrapper and fallback, while loading             |

## Surface

Export: `surfaceClasses`. [Slot contract](slots/surface.md).

| Key    | Stable class        | Target and purpose                                                           |
| ------ | ------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Surface-root` | The component-owned native root; exact forwarding follows the slot contract. |

## Card

Export: `cardClasses`. [Slot contract](slots/card.md).

| Key    | Stable class     | Target and purpose                                                           |
| ------ | ---------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Card-root` | The component-owned native root; exact forwarding follows the slot contract. |

## CardContent

Export: `cardContentClasses`. [Slot contract](slots/card-content.md).

| Key    | Stable class            | Target and purpose                                                    |
| ------ | ----------------------- | --------------------------------------------------------------------- |
| `root` | `md3e-CardContent-root` | Existing card body wrapper with extracted padding and wrapping styles |

## CardActions

Export: `cardActionsClasses`. [Slot contract](slots/card-actions.md).

| Key    | Stable class            | Target and purpose                                                |
| ------ | ----------------------- | ----------------------------------------------------------------- |
| `root` | `md3e-CardActions-root` | Passive wrapping action container; children remain owner-rendered |

## CardMedia

Export: `cardMediaClasses`. [Slot contract](slots/card-media.md).

| Key    | Stable class          | Target and purpose                                                           |
| ------ | --------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-CardMedia-root` | The component-owned native root; exact forwarding follows the slot contract. |

## CardActionArea

Export: `cardActionAreaClasses`. [Slot contract](slots/card-action-area.md).

| Key      | Stable class                 | Target and purpose                                   |
| -------- | ---------------------------- | ---------------------------------------------------- |
| `root`   | `md3e-CardActionArea-root`   | The actual primary action; no extra host wrapper     |
| `ripple` | `md3e-CardActionArea-ripple` | Existing decorative ripple surface inside the action |

## Shape

Export: `shapeClasses`. [Slot contract](slots/shape.md).

| Key    | Stable class      | Target and purpose                                                           |
| ------ | ----------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Shape-root` | The component-owned native root; exact forwarding follows the slot contract. |

## Search

Export: `searchClasses`. [Slot contract](slots/search.md).

| Key                | Stable class                   | Target and purpose                                                       |
| ------------------ | ------------------------------ | ------------------------------------------------------------------------ |
| `root`             | `md3e-Search-root`             | Persistent enclosing Search layout and generated root id                 |
| `anchor`           | `md3e-Search-anchor`           | Outer-margin wrapper that hides during expanded-view handoff             |
| `bar`              | `md3e-Search-bar`              | Persistent SearchBar's native surface                                    |
| `input`            | `md3e-Search-input`            | Persistent Base UI Input's actual searchbox                              |
| `clearButton`      | `md3e-Search-clearButton`      | Persistent clear IconButton's native root, when clearable                |
| `portal`           | `md3e-Search-portal`           | Actual Base UI Dialog portal root                                        |
| `backdrop`         | `md3e-Search-backdrop`         | Actual Base UI Dialog backdrop                                           |
| `paper`            | `md3e-Search-paper`            | Actual Base UI Dialog popup, including header/results/status             |
| `header`           | `md3e-Search-header`           | Expanded header containing its live bar and private inert source picture |
| `viewBar`          | `md3e-Search-viewBar`          | Expanded SearchBar's native surface                                      |
| `viewInput`        | `md3e-Search-viewInput`        | Expanded Base UI Input's actual searchbox                                |
| `viewClearButton`  | `md3e-Search-viewClearButton`  | Expanded clear IconButton's native root, when clearable                  |
| `backButton`       | `md3e-Search-backButton`       | IconButton root composed with the actual Base UI Dialog Close            |
| `viewActions`      | `md3e-Search-viewActions`      | Inner measured/fading wrapper for viewTrailing content                   |
| `results`          | `md3e-Search-results`          | Rounded results surface and its owned busy state                         |
| `resultsContent`   | `md3e-Search-resultsContent`   | Named, focusable, scrolling results region and arrow-key delegation      |
| `loadingIndicator` | `md3e-Search-loadingIndicator` | Progressbar rendered while loading                                       |
| `empty`            | `md3e-Search-empty`            | Fallback when children are absent and loading/empty text is present      |
| `status`           | `md3e-Search-status`           | Polite, atomic live status                                               |

## SearchBar

Export: `searchBarClasses`. [Slot contract](slots/search-bar.md).

| Key           | Stable class                 | Target and purpose                                              |
| ------------- | ---------------------------- | --------------------------------------------------------------- |
| `root`        | `md3e-SearchBar-root`        | Rounded SearchBar surface and pointer-to-input focus delegation |
| `input`       | `md3e-SearchBar-input`       | Actual Base UI Input searchbox                                  |
| `leading`     | `md3e-SearchBar-leading`     | Leading adornment wrapper; absent for leading={null}            |
| `trailing`    | `md3e-SearchBar-trailing`    | Trailing adornment wrapper when content is present              |
| `clearButton` | `md3e-SearchBar-clearButton` | Actual clear IconButton native root when clearable              |

## Typography

Export: `typographyClasses`. [Slot contract](slots/typography.md).

| Key    | Stable class           | Target and purpose                                                           |
| ------ | ---------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Typography-root` | The component-owned native root; exact forwarding follows the slot contract. |

## Link

Export: `linkClasses`. [Slot contract](slots/link.md).

| Key    | Stable class     | Target and purpose                                                           |
| ------ | ---------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Link-root` | The component-owned native root; exact forwarding follows the slot contract. |

## Skeleton

Export: `skeletonClasses`. [Slot contract](slots/skeleton.md).

| Key    | Stable class         | Target and purpose                                                           |
| ------ | -------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Skeleton-root` | The component-owned native root; exact forwarding follows the slot contract. |

## Divider

Export: `dividerClasses`. [Slot contract](slots/divider.md).

| Key    | Stable class        | Target and purpose                                                           |
| ------ | ------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-Divider-root` | Separator attributes, id, dir, ARIA labels, className, style, events and ref |

## Tooltip

Export: `tooltipClasses`. [Slot contract](slots/tooltip.md).

| Key        | Stable class            | Target and purpose                                                      |
| ---------- | ----------------------- | ----------------------------------------------------------------------- |
| `root`     | `md3e-Tooltip-root`     | Actual portal wrapper; mounts with Base UI presence.                    |
| `popper`   | `md3e-Tooltip-popper`   | Actual fixed Base UI positioner; retains collision/anchor tracking.     |
| `tooltip`  | `md3e-Tooltip-tooltip`  | Actual Base UI popup, compiled surface/motion and plain/rich semantics. |
| `arrow`    | `md3e-Tooltip-arrow`    | Base UI positioned Material caret, rendered only when arrow is true.    |
| `headline` | `md3e-Tooltip-headline` | Rich-only nonempty headline, used as the default dialog name.           |
| `body`     | `md3e-Tooltip-body`     | title content in both variants.                                         |
| `actions`  | `md3e-Tooltip-actions`  | Rich-only nonempty actions.                                             |

## Collapsible

Export: `collapsibleClasses`. [Slot contract](slots/collapsible.md).

| Key            | Stable class                    | Target and purpose                                          |
| -------------- | ------------------------------- | ----------------------------------------------------------- |
| `root`         | `md3e-Collapsible-root`         | Existing Base UI grouping root containing trigger and panel |
| `wrapper`      | `md3e-Collapsible-wrapper`      | Existing measured/animated Base UI Panel                    |
| `wrapperInner` | `md3e-Collapsible-wrapperInner` | Existing flow-root content wrapper inside the panel         |

## ButtonGroup

Export: `buttonGroupClasses`. [Slot contract](slots/button-group.md).

| Key    | Stable class            | Target and purpose                                                                |
| ------ | ----------------------- | --------------------------------------------------------------------------------- |
| `root` | `md3e-ButtonGroup-root` | The named group container; the actual Base UI ToggleGroup root in selection modes |

## ButtonGroupButton

Export: `buttonGroupButtonClasses`. [Slot contract](slots/button-group-button.md).

| Key                | Stable class                              | Target and purpose                                                                  |
| ------------------ | ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `root`             | `md3e-ButtonGroupButton-root`             | Actual Button root composed with Base UI Toggle in single/multiple selection modes. |
| `startIcon`        | `md3e-ButtonGroupButton-startIcon`        | Existing decorative start-icon wrapper, present when startIcon is supplied.         |
| `endIcon`          | `md3e-ButtonGroupButton-endIcon`          | Existing decorative end-icon wrapper, present when endIcon is supplied.             |
| `label`            | `md3e-ButtonGroupButton-label`            | Existing MD3 text/content wrapper.                                                  |
| `loadingIndicator` | `md3e-ButtonGroupButton-loadingIndicator` | Existing decorative centered loading wrapper, present while loading.                |

## SegmentedButton

Export: `segmentedButtonClasses`. [Slot contract](slots/segmented-button.md).

| Key    | Stable class                | Target and purpose                                                                             |
| ------ | --------------------------- | ---------------------------------------------------------------------------------------------- |
| `root` | `md3e-SegmentedButton-root` | Actual Base UI ToggleGroup root; native attributes, handlers, class, style, direction and ref. |

## ButtonSegment

Export: `buttonSegmentClasses`. [Slot contract](slots/button-segment.md).

| Key             | Stable class                       | Target and purpose                                                                           |
| --------------- | ---------------------------------- | -------------------------------------------------------------------------------------------- |
| `root`          | `md3e-ButtonSegment-root`          | Actual Base UI Toggle button, with radio/checkbox semantics.                                 |
| `container`     | `md3e-ButtonSegment-container`     | Existing 40px visual surface inside the 48px interaction target.                             |
| `ripple`        | `md3e-ButtonSegment-ripple`        | Existing decorative press-feedback surface, sibling of content.                              |
| `content`       | `md3e-ButtonSegment-content`       | Existing layout wrapper for icon container and label/icon.                                   |
| `iconContainer` | `md3e-ButtonSegment-iconContainer` | Existing decorative selection/leading-icon stack, when the indicator or leading icon exists. |
| `selectedIcon`  | `md3e-ButtonSegment-selectedIcon`  | Existing group-selectedIcon/checkmark wrapper, unless hideSelectionIndicator.                |
| `icon`          | `md3e-ButtonSegment-icon`          | Existing leading-icon wrapper, or icon-only identifying wrapper.                             |
| `label`         | `md3e-ButtonSegment-label`         | Existing text-content wrapper, when children are supplied.                                   |
| `input`         | `md3e-ButtonSegment-input`         | Existing hidden successful form value, only when group name is supplied.                     |

## BottomSheet

Export: `bottomSheetClasses`. [Slot contract](slots/bottom-sheet.md).

| Key                   | Stable class                           | Target and purpose                                                   |
| --------------------- | -------------------------------------- | -------------------------------------------------------------------- |
| `root`                | `md3e-BottomSheet-root`                | MUI root convention adapted to the existing Base UI portal host.     |
| `docked`              | `md3e-BottomSheet-docked`              | Standard-only alias of root, matching MUI's docked naming.           |
| `portal`              | `md3e-BottomSheet-portal`              | Alias of root in modal; separate inner portal host in standard.      |
| `backdrop`            | `md3e-BottomSheet-backdrop`            | Modal scrim; MUI name retained.                                      |
| `viewport`            | `md3e-BottomSheet-viewport`            | Existing positioning and gesture container.                          |
| `paper`               | `md3e-BottomSheet-paper`               | Named panel; MUI paper convention without a dependency on MUI Paper. |
| `dragHandle`          | `md3e-BottomSheet-dragHandle`          | Present only when showDragHandle is true.                            |
| `dragHandleIndicator` | `md3e-BottomSheet-dragHandleIndicator` | Existing visual handle inside dragHandle.                            |
| `header`              | `md3e-BottomSheet-header`              | Present when header content or a close button exists.                |
| `headerContent`       | `md3e-BottomSheet-headerContent`       | Present when header exists.                                          |
| `closeButton`         | `md3e-BottomSheet-closeButton`         | Present when showCloseButton is true.                                |
| `closeIcon`           | `md3e-BottomSheet-closeIcon`           | Existing close glyph; protected hidden/focus semantics.              |
| `content`             | `md3e-BottomSheet-content`             | Scrollable sheet body with component-owned children.                 |
| `actions`             | `md3e-BottomSheet-actions`             | Present when actions exists.                                         |

## SideSheet

Export: `sideSheetClasses`. [Slot contract](slots/side-sheet.md).

| Key             | Stable class                   | Target and purpose                                             |
| --------------- | ------------------------------ | -------------------------------------------------------------- |
| `root`          | `md3e-SideSheet-root`          | MUI root convention adapted to the existing Base UI host.      |
| `docked`        | `md3e-SideSheet-docked`        | Standard-only alias of root, using MUI's name.                 |
| `portal`        | `md3e-SideSheet-portal`        | Modal root alias; separate inner portal host in standard.      |
| `backdrop`      | `md3e-SideSheet-backdrop`      | Modal scrim; MUI name retained.                                |
| `viewport`      | `md3e-SideSheet-viewport`      | Existing positioning and gesture container.                    |
| `paper`         | `md3e-SideSheet-paper`         | Named panel; MUI convention without a dependency on MUI Paper. |
| `header`        | `md3e-SideSheet-header`        | Present when header content or a close button exists.          |
| `headerContent` | `md3e-SideSheet-headerContent` | Present when header exists.                                    |
| `closeButton`   | `md3e-SideSheet-closeButton`   | Present when showCloseButton is true.                          |
| `closeIcon`     | `md3e-SideSheet-closeIcon`     | Existing glyph with protected hidden/focus semantics.          |
| `content`       | `md3e-SideSheet-content`       | Scrollable sheet body with component-owned children.           |
| `actions`       | `md3e-SideSheet-actions`       | Present when actions exists.                                   |

## Snackbar

Export: `snackbarClasses`. [Slot contract](slots/snackbar.md).

| Key           | Stable class                | Target and purpose                                                                            |
| ------------- | --------------------------- | --------------------------------------------------------------------------------------------- |
| `root`        | `md3e-Snackbar-root`        | MUI's positioning container; retains the actual Base UI Toast.Viewport region.                |
| `content`     | `md3e-Snackbar-content`     | MUI's visible notification surface; retains the actual Base UI Toast.Root.                    |
| `message`     | `md3e-Snackbar-message`     | Named for the SnackbarContent message part; retains Toast.Title registration.                 |
| `action`      | `md3e-Snackbar-action`      | Named for the SnackbarContent action wrapper; contains action and the optional close control. |
| `portal`      | `md3e-Snackbar-portal`      | Extension for the existing Toast.Portal node.                                                 |
| `closeButton` | `md3e-Snackbar-closeButton` | Extension for the existing named close action.                                                |
| `closeIcon`   | `md3e-Snackbar-closeIcon`   | Extension for the close control's decorative icon.                                            |

## LoadingIndicator

Export: `loadingIndicatorClasses`. [Slot contract](slots/loading-indicator.md).

| Key     | Stable class                  | Target and purpose |
| ------- | ----------------------------- | ------------------ |
| `root`  | `md3e-LoadingIndicator-root`  | HTMLSpanElement    |
| `rotor` | `md3e-LoadingIndicator-rotor` | HTMLSpanElement    |
| `shape` | `md3e-LoadingIndicator-shape` | HTMLSpanElement    |

## ProgressIndicator

Export: `progressIndicatorClasses`. [Slot contract](slots/progress-indicator.md).

| Key             | Stable class                           | Target and purpose                                                          |
| --------------- | -------------------------------------- | --------------------------------------------------------------------------- |
| `root`          | `md3e-ProgressIndicator-root`          | Outer progressbar and width/diameter scope, both geometries.                |
| `svg`           | `md3e-ProgressIndicator-svg`           | Existing decorative drawing surface, both geometries.                       |
| `track`         | `md3e-ProgressIndicator-track`         | Remaining linear rectangle or circular path.                                |
| `circle`        | `md3e-ProgressIndicator-circle`        | Active circular contour, circular only.                                     |
| `orbit`         | `md3e-ProgressIndicator-orbit`         | Existing coupled circular track/active-path group, circular only.           |
| `stopIndicator` | `md3e-ProgressIndicator-stopIndicator` | Existing linear completion marker; CSS hides it in unknown/complete states. |

## Menu

Export: `menuClasses`. [Slot contract](slots/menu.md).

| Key          | Stable class           | Target and purpose                |
| ------------ | ---------------------- | --------------------------------- |
| `root`       | `md3e-Menu-root`       | slots.root                        |
| `positioner` | `md3e-Menu-positioner` | slots.positioner                  |
| `paper`      | `md3e-Menu-paper`      | slots.paper                       |
| `list`       | `md3e-Menu-list`       | slots.list                        |
| `backdrop`   | `md3e-Menu-backdrop`   | slots.backdrop                    |
| `trigger`    | `md3e-Menu-trigger`    | Existing required trigger element |

## MenuItem

Export: `menuItemClasses`. [Slot contract](slots/menu-item.md).

| Key              | Stable class                   | Target and purpose                      |
| ---------------- | ------------------------------ | --------------------------------------- |
| `root`           | `md3e-MenuItem-root`           | The corresponding semantic native slot. |
| `content`        | `md3e-MenuItem-content`        | The corresponding semantic native slot. |
| `leadingIcon`    | `md3e-MenuItem-leadingIcon`    | The corresponding semantic native slot. |
| `label`          | `md3e-MenuItem-label`          | The corresponding semantic native slot. |
| `supportingText` | `md3e-MenuItem-supportingText` | The corresponding semantic native slot. |
| `trailing`       | `md3e-MenuItem-trailing`       | The corresponding semantic native slot. |

## MenuCheckboxItem

Export: `menuCheckboxItemClasses`. [Slot contract](slots/menu-checkbox-item.md).

| Key              | Stable class                           | Target and purpose                      |
| ---------------- | -------------------------------------- | --------------------------------------- |
| `root`           | `md3e-MenuCheckboxItem-root`           | The corresponding semantic native slot. |
| `content`        | `md3e-MenuCheckboxItem-content`        | The corresponding semantic native slot. |
| `leadingIcon`    | `md3e-MenuCheckboxItem-leadingIcon`    | The corresponding semantic native slot. |
| `label`          | `md3e-MenuCheckboxItem-label`          | The corresponding semantic native slot. |
| `supportingText` | `md3e-MenuCheckboxItem-supportingText` | The corresponding semantic native slot. |
| `trailing`       | `md3e-MenuCheckboxItem-trailing`       | The corresponding semantic native slot. |

## MenuRadioItem

Export: `menuRadioItemClasses`. [Slot contract](slots/menu-radio-item.md).

| Key              | Stable class                        | Target and purpose                      |
| ---------------- | ----------------------------------- | --------------------------------------- |
| `root`           | `md3e-MenuRadioItem-root`           | The corresponding semantic native slot. |
| `content`        | `md3e-MenuRadioItem-content`        | The corresponding semantic native slot. |
| `leadingIcon`    | `md3e-MenuRadioItem-leadingIcon`    | The corresponding semantic native slot. |
| `label`          | `md3e-MenuRadioItem-label`          | The corresponding semantic native slot. |
| `supportingText` | `md3e-MenuRadioItem-supportingText` | The corresponding semantic native slot. |
| `trailing`       | `md3e-MenuRadioItem-trailing`       | The corresponding semantic native slot. |

## MenuRadioGroup

Export: `menuRadioGroupClasses`. [Slot contract](slots/menu-radio-group.md).

| Key     | Stable class                | Target and purpose                                                                           |
| ------- | --------------------------- | -------------------------------------------------------------------------------------------- |
| `root`  | `md3e-MenuRadioGroup-root`  | The actual Base UI radio-menu group, retaining role="group" and inherited disabled semantics |
| `label` | `md3e-MenuRadioGroup-label` | The optional Base UI GroupLabel; its existing private text-compensation span remains inside  |

## MenuGroup

Export: `menuGroupClasses`. [Slot contract](slots/menu-group.md).

| Key     | Stable class           | Target and purpose                                                           |
| ------- | ---------------------- | ---------------------------------------------------------------------------- |
| `root`  | `md3e-MenuGroup-root`  | Actual Base UI group enclosing the related menu items                        |
| `label` | `md3e-MenuGroup-label` | Existing optional group caption, including its private compensated text span |

## MenuDivider

Export: `menuDividerClasses`. [Slot contract](slots/menu-divider.md).

| Key    | Stable class            | Target and purpose                             |
| ------ | ----------------------- | ---------------------------------------------- |
| `root` | `md3e-MenuDivider-root` | Actual horizontal separator between menu items |

## MenuSubmenu

Export: `menuSubmenuClasses`. [Slot contract](slots/menu-submenu.md).

| Key           | Stable class                   | Target and purpose                      |
| ------------- | ------------------------------ | --------------------------------------- |
| `root`        | `md3e-MenuSubmenu-root`        | The corresponding semantic native slot. |
| `backdrop`    | `md3e-MenuSubmenu-backdrop`    | The corresponding semantic native slot. |
| `positioner`  | `md3e-MenuSubmenu-positioner`  | The corresponding semantic native slot. |
| `trigger`     | `md3e-MenuSubmenu-trigger`     | The corresponding semantic native slot. |
| `content`     | `md3e-MenuSubmenu-content`     | The corresponding semantic native slot. |
| `leadingIcon` | `md3e-MenuSubmenu-leadingIcon` | The corresponding semantic native slot. |
| `label`       | `md3e-MenuSubmenu-label`       | The corresponding semantic native slot. |
| `trailing`    | `md3e-MenuSubmenu-trailing`    | The corresponding semantic native slot. |
| `arrow`       | `md3e-MenuSubmenu-arrow`       | The corresponding semantic native slot. |

## Tabs

Export: `tabsClasses`. [Slot contract](slots/tabs.md).

| Key    | Stable class     | Target and purpose                                                                     |
| ------ | ---------------- | -------------------------------------------------------------------------------------- |
| `root` | `md3e-Tabs-root` | The Base UI root grouping the supplied list and panels; root native attributes and ref |

## TabList

Export: `tabListClasses`. [Slot contract](slots/tab-list.md).

| Key         | Stable class             | Target and purpose                                                                    |
| ----------- | ------------------------ | ------------------------------------------------------------------------------------- |
| `root`      | `md3e-TabList-root`      | The Base UI List element and usual destination for former native props                |
| `scroller`  | `md3e-TabList-scroller`  | Alias of root; the same node owns native horizontal overflow when scrollable          |
| `list`      | `md3e-TabList-list`      | Alias of root; the same node groups direct tab children and owns tablist semantics    |
| `indicator` | `md3e-TabList-indicator` | The actual Base UI Indicator, with its registration and measured coordinates retained |

## Tab

Export: `tabClasses`. [Slot contract](slots/tab.md).

| Key         | Stable class         | Target and purpose                                                   |
| ----------- | -------------------- | -------------------------------------------------------------------- |
| `root`      | `md3e-Tab-root`      | The actual Base UI Tab and destination for former native props       |
| `content`   | `md3e-Tab-content`   | The existing content wrapper used for label measurement              |
| `icon`      | `md3e-Tab-icon`      | The optional, decorative wrapper around icon                         |
| `label`     | `md3e-Tab-label`     | The optional, measured wrapper around label ?? children              |
| `badge`     | `md3e-Tab-badge`     | The optional wrapper around badge                                    |
| `ripple`    | `md3e-Tab-ripple`    | The existing ripple surface, preserving the internal interaction ref |
| `focusRing` | `md3e-Tab-focusRing` | The existing keyboard focus ring                                     |

## TabPanel

Export: `tabPanelClasses`. [Slot contract](slots/tab-panel.md).

| Key    | Stable class         | Target and purpose                                                           |
| ------ | -------------------- | ---------------------------------------------------------------------------- |
| `root` | `md3e-TabPanel-root` | The component-owned native root; exact forwarding follows the slot contract. |

## NavigationBar

Export: `navigationBarClasses`. [Slot contract](slots/navigation-bar.md).

| Key     | Stable class               | Target and purpose                                                                                                  |
| ------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `root`  | `md3e-NavigationBar-root`  | Actual navigation landmark. Uses the familiar MUI root name; keeps navigation semantics even when replaced.         |
| `items` | `md3e-NavigationBar-items` | Existing direct child that lays out destinations. An MD3 extension reflecting the actual shared navigation anatomy. |

## NavigationRail

Export: `navigationRailClasses`. [Slot contract](slots/navigation-rail.md).

| Key        | Stable class                   | Target and purpose                                                               |
| ---------- | ------------------------------ | -------------------------------------------------------------------------------- |
| `root`     | `md3e-NavigationRail-root`     | Named landmark; own role and family/presentation data markers remain protected.  |
| `header`   | `md3e-NavigationRail-header`   | Existing optional header wrapper; rendered only when header content is supplied. |
| `items`    | `md3e-NavigationRail-items`    | Existing destination layout wrapper.                                             |
| `footer`   | `md3e-NavigationRail-footer`   | Existing optional footer wrapper; rendered only when footer content is supplied. |
| `portal`   | `md3e-NavigationRail-portal`   | Existing Base UI portal host in modal mode.                                      |
| `backdrop` | `md3e-NavigationRail-backdrop` | Existing Base UI modal scrim, with the familiar MUI name.                        |
| `viewport` | `md3e-NavigationRail-viewport` | Existing Base UI clipping/placement viewport in modal mode.                      |
| `paper`    | `md3e-NavigationRail-paper`    | Existing Base UI Popup/dialog in modal mode, with the familiar MUI surface name. |
| `content`  | `md3e-NavigationRail-content`  | Existing Base UI Content wrapper around the landmark in modal mode.              |

## NavigationDrawer

Export: `navigationDrawerClasses`. [Slot contract](slots/navigation-drawer.md).

| Key        | Stable class                     | Target and purpose                                                           |
| ---------- | -------------------------------- | ---------------------------------------------------------------------------- |
| `root`     | `md3e-NavigationDrawer-root`     | Actual named navigation landmark in standard and modal variants.             |
| `header`   | `md3e-NavigationDrawer-header`   | Existing optional header wrapper, present when header content is supplied.   |
| `items`    | `md3e-NavigationDrawer-items`    | Existing destination layout wrapper.                                         |
| `footer`   | `md3e-NavigationDrawer-footer`   | Existing optional footer wrapper, present when footer content is supplied.   |
| `portal`   | `md3e-NavigationDrawer-portal`   | Actual Base UI portal host in modal mode.                                    |
| `backdrop` | `md3e-NavigationDrawer-backdrop` | Actual Base UI modal scrim, using the MUI name.                              |
| `viewport` | `md3e-NavigationDrawer-viewport` | Actual Base UI modal clipping and placement viewport.                        |
| `paper`    | `md3e-NavigationDrawer-paper`    | Actual Base UI Popup/dialog in modal mode, using the MUI surface name.       |
| `content`  | `md3e-NavigationDrawer-content`  | Actual Base UI Content wrapper around the navigation landmark in modal mode. |

## NavigationItem

Export: `navigationItemClasses`. [Slot contract](slots/navigation-item.md).

| Key               | Stable class                          | Target and purpose                                                                      |
| ----------------- | ------------------------------------- | --------------------------------------------------------------------------------------- |
| `root`            | `md3e-NavigationItem-root`            | Existing interactive destination, retaining Base UI Button for button behavior.         |
| `label`           | `md3e-NavigationItem-label`           | Existing inline label wrapper, containing the owned clipping span and destination text. |
| `surface`         | `md3e-NavigationItem-surface`         | Existing pill/content surface containing indicator, icon, label and badge.              |
| `indicator`       | `md3e-NavigationItem-indicator`       | Existing decorative current-destination indicator.                                      |
| `icon`            | `md3e-NavigationItem-icon`            | Existing decorative icon wrapper; selectedIcon/icon content follows current selection.  |
| `bottomLabel`     | `md3e-NavigationItem-bottomLabel`     | Existing stacked visual label copy, always hidden from assistive technology.            |
| `badge`           | `md3e-NavigationItem-badge`           | Existing authored status-content wrapper; present only when badge is supplied.          |
| `ripple`          | `md3e-NavigationItem-ripple`          | Existing decorative ripple host, retaining the internal ripple ref.                     |
| `focusRing`       | `md3e-NavigationItem-focusRing`       | Existing decorative outer keyboard-focus ring.                                          |
| `inlineFocusRing` | `md3e-NavigationItem-inlineFocusRing` | Existing decorative inline keyboard-focus ring inside the surface.                      |

## Chip

Export: `chipClasses`. [Slot contract](slots/chip.md).

| Key            | Stable class             | Target and purpose                                                                                                               |
| -------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `root`         | `md3e-Chip-root`         | Chip container; root native attributes, events, classes, styles and ref.                                                         |
| `action`       | `md3e-Chip-action`       | Interactive primary action; Base UI Button/Toggle owns keyboard and selection.                                                   |
| `label`        | `md3e-Chip-label`        | Owned label content, including passive/readOnly chips.                                                                           |
| `avatar`       | `md3e-Chip-avatar`       | Input avatar wrapper when avatar is present.                                                                                     |
| `icon`         | `md3e-Chip-icon`         | Leading decorative glyph wrapper when avatar is absent. Filter keeps its original glyph wrapper while selection shows the check. |
| `selectedIcon` | `md3e-Chip-selectedIcon` | Filter check wrapper; selectedIcon owns the content.                                                                             |
| `trailingIcon` | `md3e-Chip-trailingIcon` | Decorative trailing glyph when supplied.                                                                                         |
| `deleteButton` | `md3e-Chip-deleteButton` | Independent removal action; retains the existing custom primitive composition API.                                               |
| `deleteIcon`   | `md3e-Chip-deleteIcon`   | Decorative remove glyph inside the existing circular remove surface.                                                             |

## ChipSet

Export: `chipSetClasses`. [Slot contract](slots/chip-set.md).

| Key    | Stable class        | Target and purpose                                                      |
| ------ | ------------------- | ----------------------------------------------------------------------- |
| `root` | `md3e-ChipSet-root` | The existing actual Base UI Toolbar root containing the authored chips. |

## Toolbar

Export: `toolbarClasses`. [Slot contract](slots/toolbar.md).

| Key             | Stable class                 | Target and purpose                                                               |
| --------------- | ---------------------------- | -------------------------------------------------------------------------------- |
| `root`          | `md3e-Toolbar-root`          | Existing outer placement/token scope; the usual native migration and ref target. |
| `controls`      | `md3e-Toolbar-controls`      | Actual Base UI Toolbar root, or named group for passive keyboard behavior.       |
| `surface`       | `md3e-Toolbar-surface`       | Existing main action surface.                                                    |
| `leading`       | `md3e-Toolbar-leading`       | Leading content; also contains children when primaryAction is present.           |
| `middle`        | `md3e-Toolbar-middle`        | Children region, only without primaryAction and when children are provided.      |
| `primaryAction` | `md3e-Toolbar-primaryAction` | Persistent embedded action wrapper, only with primaryAction.                     |
| `trailing`      | `md3e-Toolbar-trailing`      | Trailing content wrapper, only when provided.                                    |
| `fab`           | `md3e-Toolbar-fab`           | Existing separate persistent FAB wrapper, only with a FAB.                       |

## ToolbarOverflow

Export: `toolbarOverflowClasses`. [Slot contract](slots/toolbar-overflow.md).

| Key                 | Stable class                             | Target and purpose                                                                    |
| ------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------- |
| `root`              | `md3e-ToolbarOverflow-root`              | Existing available-space root; native/ref migration target.                           |
| `action`            | `md3e-ToolbarOverflow-action`            | Each existing measured control wrapper, including retained hidden controls.           |
| `triggerContainer`  | `md3e-ToolbarOverflow-triggerContainer`  | Existing reserved overflow-button wrapper, inert when no actions overflow.            |
| `trigger`           | `md3e-ToolbarOverflow-trigger`           | Actual standard IconButton native button, still composed with Menu/Base UI.           |
| `icon`              | `md3e-ToolbarOverflow-icon`              | Existing default decorative more-icon host; only when the own icon prop is undefined. |
| `menuItemContainer` | `md3e-ToolbarOverflow-menuItemContainer` | Existing presentation wrapper around each authored overflow menuItem.                 |
| `portal`            | `md3e-ToolbarOverflow-portal`            | Menu's actual root/portal host.                                                       |
| `backdrop`          | `md3e-ToolbarOverflow-backdrop`          | Optional actual Menu backdrop when configured.                                        |
| `positioner`        | `md3e-ToolbarOverflow-positioner`        | Existing Menu anchor/collision positioner.                                            |

## DateField

Export: `dateFieldClasses`. [Slot contract](slots/date-field.md).

| Key           | Stable class                 | Target and purpose                                                                       |
| ------------- | ---------------------------- | ---------------------------------------------------------------------------------------- |
| `root`        | `md3e-DateField-root`        | Existing outer DateEntry scope, including its text field and hidden canonical form value |
| `textField`   | `md3e-DateField-textField`   | Actual field component with owned value, mask, validation and refs                       |
| `clearButton` | `md3e-DateField-clearButton` | Existing native clear button, when clearable and neither disabled nor readOnly           |
| `clearIcon`   | `md3e-DateField-clearIcon`   | Existing clear glyph; hidden from assistive technology                                   |

## DateRangeField

Export: `dateRangeFieldClasses`. [Slot contract](slots/date-range-field.md).

| Key           | Stable class                      | Target and purpose                                                                   |
| ------------- | --------------------------------- | ------------------------------------------------------------------------------------ |
| `root`        | `md3e-DateRangeField-root`        | Existing shared DateEntry scope around the text field(s) and canonical hidden values |
| `textField`   | `md3e-DateRangeField-textField`   | One logical field in single-input mode, two in multi-input mode                      |
| `clearButton` | `md3e-DateRangeField-clearButton` | Existing button that clears the entire range, when clearable and editable            |
| `clearIcon`   | `md3e-DateRangeField-clearIcon`   | Existing decorative clear glyph                                                      |

## DatePicker

Export: `datePickerClasses`. [Slot contract](slots/date-picker.md).

| Key            | Stable class                   | Target and purpose                      |
| -------------- | ------------------------------ | --------------------------------------- |
| `textField`    | `md3e-DatePicker-textField`    | The corresponding semantic native slot. |
| `popper`       | `md3e-DatePicker-popper`       | The corresponding semantic native slot. |
| `dialog`       | `md3e-DatePicker-dialog`       | The corresponding semantic native slot. |
| `toolbar`      | `md3e-DatePicker-toolbar`      | The corresponding semantic native slot. |
| `actionBar`    | `md3e-DatePicker-actionBar`    | The corresponding semantic native slot. |
| `calendarRoot` | `md3e-DatePicker-calendarRoot` | The corresponding semantic native slot. |

## DateRangePicker

Export: `dateRangePickerClasses`. [Slot contract](slots/date-range-picker.md).

| Key               | Stable class                           | Target and purpose                      |
| ----------------- | -------------------------------------- | --------------------------------------- |
| `textField`       | `md3e-DateRangePicker-textField`       | The corresponding semantic native slot. |
| `monthNavigation` | `md3e-DateRangePicker-monthNavigation` | The corresponding semantic native slot. |
| `calendarRoot`    | `md3e-DateRangePicker-calendarRoot`    | The corresponding semantic native slot. |
| `day`             | `md3e-DateRangePicker-day`             | The corresponding semantic native slot. |
