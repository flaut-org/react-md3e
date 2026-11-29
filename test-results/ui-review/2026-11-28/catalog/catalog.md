# Public React component audit catalog

Audit source: `7d51532e4ab8785c9ccca063079a47de7272f435`.

77 public React components independently identified by the TypeScript export graph, implementation declaration locations, package exports, and the Component support table. Each public composition part receives its own independent subagent. Internal implementation-only components are exercised through their public owner; they are not extra public APIs. Unsupported catalog entries Carousel, Scroll fields and Time pickers are outside the implemented catalog. Known partial Material coverage remains eligible feature backlog. ThemeProvider and presentation primitives are included even though they are outside the Material component table.

| # | Public component | Implementation declaration | Independent agent |
| --- | --- | --- | --- |
| 1 | Button | packages/react-md3e/src/components/button/button.component.tsx:15 | qa_button |
| 2 | Fab | packages/react-md3e/src/components/fab/fab.component.tsx:5 | qa_fab |
| 3 | ExtendedFab | packages/react-md3e/src/components/extended-fab/extended-fab.component.tsx:6 | qa_extended_fab |
| 4 | FabMenu | packages/react-md3e/src/components/fab-menu/fab-menu.component.tsx:10 | qa_fab_menu |
| 5 | FabMenuItem | packages/react-md3e/src/components/fab-menu/fab-menu-item/fab-menu-item.component.tsx:5 | qa_fab_menu_item |
| 6 | SplitButton | packages/react-md3e/src/components/split-button/split-button.component.tsx:7 | qa_split_button |
| 7 | Calendar | packages/react-md3e/src/components/calendar/calendar.component.tsx:30 | qa_calendar |
| 8 | CalendarDay | packages/react-md3e/src/components/calendar/calendar-day/calendar-day.component.tsx:7 | qa_calendar_day |
| 9 | RangeCalendar | packages/react-md3e/src/components/range-calendar/range-calendar.component.tsx:29 | qa_range_calendar |
| 10 | ThemeProvider | packages/react-md3e/src/theme/theme-provider/theme-provider.component.tsx:5 | qa_theme_provider |
| 11 | IconButton | packages/react-md3e/src/components/icon-button/icon-button.component.tsx:10 | qa_icon_button |
| 12 | AppBar | packages/react-md3e/src/components/app-bar/app-bar.component.tsx:28 | qa_app_bar |
| 13 | Dialog | packages/react-md3e/src/components/dialog/dialog.component.tsx:8 | qa_dialog |
| 14 | DialogTitle | packages/react-md3e/src/components/dialog/dialog-title/dialog-title.component.tsx:7 | qa_dialog_title |
| 15 | DialogContent | packages/react-md3e/src/components/dialog/dialog-content/dialog-content.component.tsx:4 | qa_dialog_content |
| 16 | DialogContentText | packages/react-md3e/src/components/dialog/dialog-content/dialog-content-text/dialog-content-text.component.tsx:7 | qa_dialog_content_text |
| 17 | DialogActions | packages/react-md3e/src/components/dialog/dialog-actions/dialog-actions.component.tsx:4 | qa_dialog_actions |
| 18 | List | packages/react-md3e/src/components/list/list.component.tsx:6 | qa_list |
| 19 | ListItem | packages/react-md3e/src/components/list/list-item/list-item.component.tsx:6 | qa_list_item |
| 20 | Checkbox | packages/react-md3e/src/components/checkbox/checkbox.component.tsx:11 | qa_checkbox |
| 21 | Switch | packages/react-md3e/src/components/switch/switch.component.tsx:13 | qa_switch |
| 22 | Slider | packages/react-md3e/src/components/slider/slider.component.tsx:13 | qa_slider |
| 23 | Radio | packages/react-md3e/src/components/radio/radio.component.tsx:11 | qa_radio |
| 24 | RadioGroup | packages/react-md3e/src/components/radio-group/radio-group.component.tsx:8 | qa_radio_group |
| 25 | Avatar | packages/react-md3e/src/components/avatar/avatar.component.tsx:5 | qa_avatar |
| 26 | Badge | packages/react-md3e/src/components/badge/badge.component.tsx:23 | qa_badge |
| 27 | TextField | packages/react-md3e/src/components/text-field/text-field.component.tsx:18 | qa_text_field |
| 28 | Autocomplete | packages/react-md3e/src/components/autocomplete/autocomplete.component.tsx:34 | qa_autocomplete |
| 29 | Popover | packages/react-md3e/src/components/popover/popover.component.tsx:11 | qa_popover |
| 30 | PopoverClose | packages/react-md3e/src/components/popover/popover-close/popover-close.component.tsx:7 | qa_popover_close |
| 31 | Surface | packages/react-md3e/src/components/surface/surface.component.tsx:6 | qa_surface |
| 32 | Card | packages/react-md3e/src/components/card/card.component.tsx:9 | qa_card |
| 33 | CardContent | packages/react-md3e/src/components/card/card-content/card-content.component.tsx:4 | qa_card_content |
| 34 | CardActions | packages/react-md3e/src/components/card/card-actions/card-actions.component.tsx:4 | qa_card_actions |
| 35 | CardMedia | packages/react-md3e/src/components/card/card-media/card-media.component.tsx:4 | qa_card_media |
| 36 | CardActionArea | packages/react-md3e/src/components/card/card-action-area/card-action-area.component.tsx:11 | qa_card_action_area |
| 37 | Shape | packages/react-md3e/src/components/shape/shape.component.tsx:5 | qa_shape |
| 38 | Search | packages/react-md3e/src/components/search/search.component.tsx:15 | qa_search |
| 39 | SearchBar | packages/react-md3e/src/components/search/search-bar/search-bar.component.tsx:12 | qa_search_bar |
| 40 | Typography | packages/react-md3e/src/components/typography/typography.component.tsx:7 | qa_typography |
| 41 | Skeleton | packages/react-md3e/src/components/skeleton/skeleton.component.tsx:5 | qa_skeleton |
| 42 | Divider | packages/react-md3e/src/components/divider/divider.component.tsx:4 | qa_divider |
| 43 | Tooltip | packages/react-md3e/src/components/tooltip/tooltip.component.tsx:23 | qa_tooltip |
| 44 | Collapsible | packages/react-md3e/src/components/collapsible/collapsible.component.tsx:8 | qa_collapsible |
| 45 | ButtonGroup | packages/react-md3e/src/components/button-group/button-group.component.tsx:13 | qa_button_group |
| 46 | ButtonGroupButton | packages/react-md3e/src/components/button-group/button-group-button/button-group-button.component.tsx:10 | qa_button_group_button |
| 47 | SegmentedButton | packages/react-md3e/src/components/segmented-button/segmented-button.component.tsx:15 | qa_segmented_button |
| 48 | ButtonSegment | packages/react-md3e/src/components/segmented-button/button-segment/button-segment.component.tsx:21 | qa_button_segment |
| 49 | BottomSheet | packages/react-md3e/src/components/bottom-sheet/bottom-sheet.component.tsx:6 | qa_bottom_sheet |
| 50 | SideSheet | packages/react-md3e/src/components/side-sheet/side-sheet.component.tsx:7 | qa_side_sheet |
| 51 | Snackbar | packages/react-md3e/src/components/snackbar/snackbar.component.tsx:10 | qa_snackbar |
| 52 | LoadingIndicator | packages/react-md3e/src/components/loading-indicator/loading-indicator.component.tsx:7 | qa_loading_indicator |
| 53 | ProgressIndicator | packages/react-md3e/src/components/progress-indicator/progress-indicator.component.tsx:9 | qa_progress_indicator |
| 54 | Menu | packages/react-md3e/src/components/menu/menu.component.tsx:13 | qa_menu |
| 55 | MenuItem | packages/react-md3e/src/components/menu/menu-item/menu-item.component.tsx:4 | qa_menu_item |
| 56 | MenuCheckboxItem | packages/react-md3e/src/components/menu/menu-checkbox-item/menu-checkbox-item.component.tsx:4 | qa_menu_checkbox_item |
| 57 | MenuRadioItem | packages/react-md3e/src/components/menu/menu-radio-item/menu-radio-item.component.tsx:4 | qa_menu_radio_item |
| 58 | MenuRadioGroup | packages/react-md3e/src/components/menu/menu-radio-group/menu-radio-group.component.tsx:10 | qa_menu_radio_group |
| 59 | MenuGroup | packages/react-md3e/src/components/menu/menu-group/menu-group.component.tsx:8 | qa_menu_group |
| 60 | MenuDivider | packages/react-md3e/src/components/menu/menu-divider/menu-divider.component.tsx:7 | qa_menu_divider |
| 61 | MenuSubmenu | packages/react-md3e/src/components/menu/menu-submenu/menu-submenu.component.tsx:15 | qa_menu_submenu |
| 62 | Tabs | packages/react-md3e/src/components/tabs/tabs.component.tsx:9 | qa_tabs |
| 63 | TabList | packages/react-md3e/src/components/tabs/tab-list/tab-list.component.tsx:7 | qa_tab_list |
| 64 | Tab | packages/react-md3e/src/components/tabs/tab/tab.component.tsx:12 | qa_tab |
| 65 | TabPanel | packages/react-md3e/src/components/tabs/tab-panel/tab-panel.component.tsx:7 | qa_tab_panel |
| 66 | NavigationBar | packages/react-md3e/src/components/navigation-bar/navigation-bar.component.tsx:5 | qa_navigation_bar |
| 67 | NavigationRail | packages/react-md3e/src/components/navigation-rail/navigation-rail.component.tsx:5 | qa_navigation_rail |
| 68 | NavigationDrawer | packages/react-md3e/src/components/navigation-drawer/navigation-drawer.component.tsx:5 | qa_navigation_drawer |
| 69 | NavigationItem | packages/react-md3e/src/components/navigation-item/navigation-item.component.tsx:24 | qa_navigation_item |
| 70 | Chip | packages/react-md3e/src/components/chip/chip.component.tsx:9 | qa_chip |
| 71 | ChipSet | packages/react-md3e/src/components/chip/chip-set/chip-set.component.tsx:11 | qa_chip_set |
| 72 | Toolbar | packages/react-md3e/src/components/toolbar/toolbar.component.tsx:6 | qa_toolbar |
| 73 | ToolbarOverflow | packages/react-md3e/src/components/toolbar/toolbar-overflow/toolbar-overflow.component.tsx:18 | qa_toolbar_overflow |
| 74 | DateField | packages/react-md3e/src/components/date-field/date-field.component.tsx:10 | qa_date_field |
| 75 | DateRangeField | packages/react-md3e/src/components/date-range-field/date-range-field.component.tsx:13 | qa_date_range_field |
| 76 | DatePicker | packages/react-md3e/src/components/date-picker/date-picker.component.tsx:8 | qa_date_picker |
| 77 | DateRangePicker | packages/react-md3e/src/components/date-range-picker/date-range-picker.component.tsx:12 | qa_date_range_picker |

## Component support source (captured before audits)

## Component support

Coverage follows Google's [Material 3 component catalog](https://m3.material.io/components), including
Material You and M3 Expressive. Component names link to the official guidance; public APIs link to
this library's documentation. Composition parts are listed with their owning component.

✅ Implemented · ⚠️ Partially implemented · ❌ Not implemented

Statuses describe the available public APIs and Material variants. Partial support includes missing
variants or interactions and functionality available only inside another component. Visual verification
and platform-specific adaptations are documented in the linked component notes.

| Material component                                                                           | Support | Implementation / missing support                                              |
| -------------------------------------------------------------------------------------------- | :-----: | ----------------------------------------------------------------------------- |
| [App bars](https://m3.material.io/components/app-bars/overview)                              |   ✅    | Supported                                                                     |
| [Badges](https://m3.material.io/components/badges/overview)                                  |   ✅    | Supported                                                                     |
| [Bottom sheets](https://m3.material.io/components/bottom-sheets/overview)                    |   ⚠️    | Partially supported. Snap points and swipe-to-open are absent.                |
| [Button groups](https://m3.material.io/components/button-groups/overview)                    |   ✅    | Supported                                                                     |
| [Buttons](https://m3.material.io/components/buttons/overview)                                |   ✅    | Supported                                                                     |
| [Cards](https://m3.material.io/components/cards/overview)                                    |   ✅    | Supported                                                                     |
| [Carousel](https://m3.material.io/components/carousel/overview)                              |   ❌    | Not supported                                                                 |
| [Checkbox](https://m3.material.io/components/checkbox/overview)                              |   ✅    | Supported                                                                     |
| [Chips](https://m3.material.io/components/chips/overview)                                    |   ✅    | Supported                                                                     |
| [Date pickers](https://m3.material.io/components/date-pickers/overview)                      |   ✅    | Supported                                                                     |
| [Dialogs](https://m3.material.io/components/dialogs/overview)                                |   ✅    | Supported                                                                     |
| [Divider](https://m3.material.io/components/divider/overview)                                |   ✅    | Supported                                                                     |
| [Extended FABs](https://m3.material.io/components/extended-fab/overview)                     |   ✅    | Supported                                                                     |
| [FAB menu](https://m3.material.io/components/fab-menu/overview)                              |   ✅    | Supported                                                                     |
| [Floating action buttons](https://m3.material.io/components/floating-action-button/overview) |   ✅    | Supported                                                                     |
| [Icon buttons](https://m3.material.io/components/icon-buttons/overview)                      |   ✅    | Supported                                                                     |
| [Lists](https://m3.material.io/components/lists/overview)                                    |   ✅    | Supported                                                                     |
| [Loading indicator](https://m3.material.io/components/loading-indicator/overview)            |   ✅    | Supported                                                                     |
| [Menus](https://m3.material.io/components/menus/overview)                                    |   ⚠️    | Partially supported. No context gestures, horizontal or baseline variant.     |
| [Navigation bar](https://m3.material.io/components/navigation-bar/overview)                  |   ✅    | Supported                                                                     |
| [Navigation drawer](https://m3.material.io/components/navigation-drawer/overview)            |   ✅    | Supported                                                                     |
| [Navigation rail](https://m3.material.io/components/navigation-rail/overview)                |   ✅    | Supported                                                                     |
| [Progress indicators](https://m3.material.io/components/progress-indicators/overview)        |   ✅    | Supported                                                                     |
| [Radio button](https://m3.material.io/components/radio-button/overview)                      |   ✅    | Supported                                                                     |
| [Scroll fields](https://m3.material.io/components/scroll-fields)                             |   ❌    | Not supported                                                                 |
| [Search](https://m3.material.io/components/search/overview)                                  |   ⚠️    | Partially supported. The divided search style is absent.                      |
| [Segmented buttons](https://m3.material.io/components/segmented-buttons/overview)            |   ✅    | Supported                                                                     |
| [Side sheets](https://m3.material.io/components/side-sheets/overview)                        |   ✅    | Supported                                                                     |
| [Sliders](https://m3.material.io/components/sliders/overview)                                |   ✅    | Supported                                                                     |
| [Snackbar](https://m3.material.io/components/snackbar/overview)                              |   ⚠️    | Partially supported. Swipe dismissal is absent.                               |
| [Split buttons](https://m3.material.io/components/split-button/overview)                     |   ✅    | Supported                                                                     |
| [Switch](https://m3.material.io/components/switch/overview)                                  |   ✅    | Supported                                                                     |
| [Tabs](https://m3.material.io/components/tabs/overview)                                      |   ✅    | Supported                                                                     |
| [Text fields](https://m3.material.io/components/text-fields/overview)                        |   ⚠️    | Partially supported. A built-in character counter and select mode are absent. |
| [Time pickers](https://m3.material.io/components/time-pickers/overview)                      |   ❌    | Not supported                                                                 |
| [Toolbars](https://m3.material.io/components/toolbars/overview)                              |   ✅    | Supported                                                                     |
| [Tooltips](https://m3.material.io/components/tooltips/overview)                              |   ✅    | Supported                                                                     |


## Subpath reconciliation

The TypeScript export union across all51 typed public package entry points contains the same77 React components as the root barrel; no additional subpath-only component was omitted. See subpath-export-inventory.json for per-entry membership and source files.
