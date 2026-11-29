# Независимый QA-аудит react-md3e

**Промежуточный рабочий отчёт; аудит не завершён.**

Аудит начат 28 ноября 2026 года на коммите [7d51532e4ab8](https://github.com/flaut-org/react-md3e/commit/7d51532e4ab8785c9ccca063079a47de7272f435). Проверено **77/77 публичных React-компонентов**, задействовано **77 отдельных UI QA subagents** и основной агент-оркестратор. Повторные адресные проверки выполняли исходные владельцы аудита. Каталог сверен по исходникам, корневым и типизированным подмодульным экспортам, а также Component Support.

Найдено **228 первичных actionable-находок**; после консолидации **129 самостоятельных backlog-проблем**, создано **0 Issues**. Просмотрено **2329 уникальных изображений и contact sheets**. Наличие файла само по себе не считалось визуальной проверкой.

Каждый агент сохранял исходный UI Invariant Discovery до UI-наблюдений. Изменения критериев, неверные исходные оракулы и диагностические ошибки сохранены с объяснениями. FAIL означает подтверждённое нарушение, UNVERIFIED — нерешённую аномалию или недостаточное доказательство; PASS относится только к реально выполненному ограниченному сценарию. Полный Figma parity не заявлен.

## Результаты по компонентам

C — подтверждённые находки собственного отчёта, I — investigations, P — предложения. Один общий Issue может присутствовать у нескольких компонентов. Итог отдельного отчёта не заменяет его ограничений и таблицы инвариантов. Интеграционный FAIL может ссылаться на уже подтверждённую проблему другого владельца при отсутствии собственной находки; такие связи отмечены в реестре integration-issue-links.json.

| Компонент и полный отчёт | Независимый агент | Результат и находки | Диспозиции 15 пунктов workflow | Issues |
| --- | --- | --- | --- | --- |
| [Button](button/report.md) | qa_button | FAIL; C4/I0/P0 | FAIL: 9; UNVERIFIED: 3; PASS: 3 | QA-001 (не опубликован), QA-002 (не опубликован), QA-003 (не опубликован), QA-004 (не опубликован) |
| [Fab](fab/report.md) | qa_fab | FAIL; C4/I0/P0 | FAIL: 12; PASS: 3 | QA-004 (не опубликован), QA-005 (не опубликован), QA-006 (не опубликован), QA-007 (не опубликован) |
| [ExtendedFab](extended-fab/report.md) | qa_extended_fab | FAIL; C2/I0/P1 | FAIL: 8; UNVERIFIED: 3; PASS: 4 | QA-004 (не опубликован), QA-006 (не опубликован), QA-008 (не опубликован) |
| [FabMenu](fab-menu/report.md) | qa_fab_menu | FAIL; C2/I0/P1 | FAIL: 8; PASS: 5; UNVERIFIED: 2 | QA-008 (не опубликован), QA-009 (не опубликован), QA-010 (не опубликован) |
| [FabMenuItem](fab-menu-item/report.md) | qa_fab_menu_item | FAIL; C1/I0/P1 | PASS: 7; FAIL: 5; UNVERIFIED: 3 | QA-008 (не опубликован), QA-011 (не опубликован) |
| [SplitButton](split-button/report.md) | qa_split_button | FAIL; C2/I1/P0 | FAIL: 11; UNVERIFIED: 1; PASS: 3 | QA-002 (не опубликован), QA-004 (не опубликован), QA-012 (не опубликован) |
| [Calendar](calendar/report.md) | qa_calendar | FAIL; C3/I0/P2 | PASS: 4; FAIL: 8; UNVERIFIED: 3 | QA-013 (не опубликован), QA-014 (не опубликован), QA-015 (не опубликован), QA-016 (не опубликован), QA-017 (не опубликован), QA-004 (не опубликован), QA-018 (не опубликован) |
| [CalendarDay](calendar-day/report.md) | qa_calendar_day | FAIL; C3/I0/P0 | FAIL: 9; PASS: 4; UNVERIFIED: 2 | QA-004 (не опубликован), QA-018 (не опубликован), QA-019 (не опубликован) |
| [RangeCalendar](range-calendar/report.md) | qa_range_calendar | FAIL; C5/I0/P0 | FAIL: 11; PASS: 3; UNVERIFIED: 1 | QA-004 (не опубликован), QA-016 (не опубликован), QA-017 (не опубликован), QA-018 (не опубликован) |
| [ThemeProvider](theme-provider/report.md) | qa_theme_provider | PASS; C0/I0/P0 | PASS: 14; NOT APPLICABLE: 1 | Нет actionable-находок |
| [IconButton](icon-button/report.md) | qa_icon_button | FAIL; C1/I0/P2 | FAIL: 8; PASS: 6; UNVERIFIED: 1 | QA-004 (не опубликован), QA-020 (не опубликован), QA-021 (не опубликован) |
| [AppBar](app-bar/report.md) | qa_app_bar | FAIL; C2/I1/P0 | FAIL: 10; UNVERIFIED: 1; PASS: 4 | QA-004 (не опубликован), QA-022 (не опубликован), QA-023 (не опубликован) |
| [Dialog](dialog/report.md) | qa_dialog | FAIL; C3/I1/P0 | UNVERIFIED: 2; FAIL: 9; PASS: 4 | QA-024 (не опубликован), QA-025 (не опубликован), QA-026 (не опубликован), QA-027 (не опубликован), QA-004 (не опубликован), QA-010 (не опубликован), QA-028 (не опубликован) |
| [DialogTitle](dialog-title/report.md) | qa_dialog_title | FAIL; C2/I0/P0 | FAIL: 8; UNVERIFIED: 1; PASS: 6 | QA-004 (не опубликован), QA-025 (не опубликован) |
| [DialogContent](dialog-content/report.md) | qa_dialog_content | FAIL; C1/I0/P0 | PASS: 9; FAIL: 5; UNVERIFIED: 1 | QA-028 (не опубликован) |
| [DialogContentText](dialog-content-text/report.md) | qa_dialog_content_text | FAIL; C0/I0/P0 | UNVERIFIED: 5; PASS: 7; FAIL: 3 | QA-028 (не опубликован) |
| [DialogActions](dialog-actions/report.md) | qa_dialog_actions | FAIL; C1/I0/P0 | FAIL: 9; UNVERIFIED: 1; PASS: 5 | QA-004 (не опубликован) |
| [List](list/report.md) | qa_list | FAIL; C3/I0/P0 | FAIL: 8; PASS: 6; UNVERIFIED: 1 | QA-004 (не опубликован), QA-029 (не опубликован), QA-030 (не опубликован), QA-031 (не опубликован) |
| [ListItem](list-item/report.md) | qa_list_item | FAIL; C3/I0/P0 | FAIL: 9; UNVERIFIED: 5; PASS: 1 | QA-004 (не опубликован), QA-030 (не опубликован), QA-031 (не опубликован), QA-040 (не опубликован) |
| [Checkbox](checkbox/report.md) | qa_checkbox | FAIL; C4/I0/P0 | FAIL: 8; PASS: 6; UNVERIFIED: 1 | QA-004 (не опубликован), QA-032 (не опубликован), QA-033 (не опубликован), QA-034 (не опубликован) |
| [Switch](switch/report.md) | qa_switch | FAIL; C4/I0/P0 | FAIL: 8; PASS: 7 | QA-004 (не опубликован), QA-032 (не опубликован), QA-035 (не опубликован), QA-036 (не опубликован) |
| [Slider](slider/report.md) | qa_slider | FAIL; C1/I0/P3 | FAIL: 5; UNVERIFIED: 4; PASS: 6 | QA-032 (не опубликован), QA-036 (не опубликован), QA-037 (не опубликован), QA-038 (не опубликован) |
| [Radio](radio/report.md) | qa_radio | FAIL; C5/I0/P0 | FAIL: 8; PASS: 6; UNVERIFIED: 1 | QA-004 (не опубликован), QA-030 (не опубликован), QA-032 (не опубликован), QA-034 (не опубликован), QA-039 (не опубликован) |
| [RadioGroup](radio-group/report.md) | qa_radio_group | FAIL; C5/I0/P0 | FAIL: 8; UNVERIFIED: 1; PASS: 6 | QA-004 (не опубликован), QA-030 (не опубликован), QA-032 (не опубликован), QA-034 (не опубликован), QA-039 (не опубликован) |
| [Avatar](avatar/report.md) | qa_avatar | FAIL; C2/I0/P0 | FAIL: 8; PASS: 7 | QA-004 (не опубликован), QA-040 (не опубликован) |
| [Badge](badge/report.md) | qa_badge | FAIL; C1/I0/P0 | FAIL: 5; UNVERIFIED: 1; PASS: 9 | QA-004 (не опубликован) |
| [TextField](text-field/report.md) | qa_text_field | FAIL; C4/I0/P4 | FAIL: 11; UNVERIFIED: 3; PASS: 1 | QA-004 (не опубликован), QA-041 (не опубликован), QA-042 (не опубликован), QA-043 (не опубликован), QA-044 (не опубликован), QA-045 (не опубликован), QA-046 (не опубликован), QA-047 (не опубликован), QA-128 (не опубликован) |
| [Autocomplete](autocomplete/report.md) | qa_autocomplete | FAIL; C4/I0/P1 | FAIL: 9; UNVERIFIED: 1; PASS: 5 | QA-004 (не опубликован), QA-034 (не опубликован), QA-047 (не опубликован), QA-048 (не опубликован), QA-049 (не опубликован) |
| [Popover](popover/report.md) | qa_popover | UNVERIFIED; C0/I3/P1 | PASS: 8; UNVERIFIED: 7 | QA-010 (не опубликован), QA-026 (не опубликован), QA-050 (не опубликован), QA-051 (не опубликован) |
| [PopoverClose](popover-close/report.md) | qa_popover_close | FAIL; C3/I0/P0 | FAIL: 11; PASS: 4 | QA-002 (не опубликован), QA-004 (не опубликован), QA-052 (не опубликован) |
| [Surface](surface/report.md) | qa_surface | FAIL; C1/I0/P3 | FAIL: 7; NOT APPLICABLE: 1; PASS: 7 | QA-004 (не опубликован), QA-053 (не опубликован), QA-054 (не опубликован), QA-055 (не опубликован) |
| [Card](card/report.md) | qa_card | FAIL; C2/I0/P0 | FAIL: 9; PASS: 5; UNVERIFIED: 1 | QA-004 (не опубликован), QA-056 (не опубликован) |
| [CardContent](card-content/report.md) | qa_card_content | UNVERIFIED; C0/I0/P0 | PASS: 10; UNVERIFIED: 4; NOT APPLICABLE: 1 | Нет actionable-находок |
| [CardActions](card-actions/report.md) | qa_card_actions | FAIL; C1/I0/P0 | FAIL: 9; PASS: 4; UNVERIFIED: 2 | QA-004 (не опубликован) |
| [CardMedia](card-media/report.md) | qa_card_media | FAIL; C1/I0/P0 | FAIL: 6; NOT APPLICABLE: 1; PASS: 7; UNVERIFIED: 1 | QA-004 (не опубликован) |
| [CardActionArea](card-action-area/report.md) | qa_card_action_area | FAIL; C1/I0/P0 | FAIL: 7; UNVERIFIED: 3; PASS: 5 | QA-004 (не опубликован) |
| [Shape](shape/report.md) | qa_shape | FAIL; C1/I0/P1 | FAIL: 6; PASS: 8; UNVERIFIED: 1 | QA-004 (не опубликован), QA-057 (не опубликован) |
| [Search](search/report.md) | qa_search | FAIL; C3/I2/P2 | FAIL: 7; UNVERIFIED: 4; PASS: 4 | QA-010 (не опубликован), QA-032 (не опубликован), QA-058 (не опубликован), QA-059 (не опубликован), QA-060 (не опубликован), QA-061 (не опубликован), QA-062 (не опубликован), QA-063 (не опубликован) |
| [SearchBar](search-bar/report.md) | qa_search_bar | FAIL; C2/I0/P0 | FAIL: 7; UNVERIFIED: 3; PASS: 5 | QA-004 (не опубликован), QA-063 (не опубликован) |
| [Typography](typography/report.md) | qa_typography | UNVERIFIED; C0/I0/P0 | PASS: 10; UNVERIFIED: 4; NOT APPLICABLE: 1 | Нет actionable-находок |
| [Skeleton](skeleton/report.md) | qa_skeleton | FAIL; C2/I0/P0 | FAIL: 5; PASS: 10 | QA-004 (не опубликован), QA-064 (не опубликован) |
| [Divider](divider/report.md) | qa_divider | FAIL; C2/I0/P0 | FAIL: 6; PASS: 8; NOT APPLICABLE: 1 | QA-065 (не опубликован), QA-066 (не опубликован) |
| [Tooltip](tooltip/report.md) | qa_tooltip | FAIL; C1/I2/P1 | FAIL: 8; UNVERIFIED: 4; PASS: 3 | QA-026 (не опубликован), QA-067 (не опубликован), QA-068 (не опубликован), QA-069 (не опубликован) |
| [Collapsible](collapsible/report.md) | qa_collapsible | FAIL; C2/I0/P0 | FAIL: 6; UNVERIFIED: 2; PASS: 7 | QA-070 (не опубликован), QA-071 (не опубликован) |
| [ButtonGroup](button-group/report.md) | qa_button_group | FAIL; C9/I0/P0 | FAIL: 10; PASS: 3; UNVERIFIED: 2 | QA-002 (не опубликован), QA-004 (не опубликован), QA-072 (не опубликован), QA-073 (не опубликован), QA-074 (не опубликован), QA-075 (не опубликован), QA-076 (не опубликован), QA-077 (не опубликован) |
| [ButtonGroupButton](button-group-button/report.md) | qa_button_group_button | FAIL; C2/I0/P0 | FAIL: 7; UNVERIFIED: 5; PASS: 3 | QA-004 (не опубликован), QA-078 (не опубликован), QA-002 (не опубликован) |
| [SegmentedButton](segmented-button/report.md) | qa_segmented_button | FAIL; C1/I1/P1 | FAIL: 5; UNVERIFIED: 5; PASS: 5 | QA-004 (не опубликован), QA-079 (не опубликован), QA-080 (не опубликован) |
| [ButtonSegment](button-segment/report.md) | qa_button_segment | FAIL; C1/I0/P0 | FAIL: 8; UNVERIFIED: 3; PASS: 4 | QA-004 (не опубликован), QA-079 (не опубликован) |
| [BottomSheet](bottom-sheet/report.md) | qa_bottom_sheet | FAIL; C7/I0/P2 | FAIL: 11; UNVERIFIED: 2; PASS: 2 | QA-010 (не опубликован), QA-025 (не опубликован), QA-081 (не опубликован), QA-082 (не опубликован), QA-083 (не опубликован), QA-084 (не опубликован), QA-085 (не опубликован), QA-086 (не опубликован), QA-087 (не опубликован) |
| [SideSheet](side-sheet/report.md) | qa_side_sheet | FAIL; C4/I0/P0 | FAIL: 10; UNVERIFIED: 3; PASS: 2 | QA-010 (не опубликован), QA-082 (не опубликован), QA-083 (не опубликован), QA-088 (не опубликован) |
| [Snackbar](snackbar/report.md) | qa_snackbar | FAIL; C5/I0/P1 | FAIL: 10; PASS: 4; UNVERIFIED: 1 | QA-004 (не опубликован), QA-089 (не опубликован), QA-090 (не опубликован), QA-091 (не опубликован), QA-092 (не опубликован), QA-093 (не опубликован) |
| [LoadingIndicator](loading-indicator/report.md) | qa_loading_indicator | FAIL; C3/I0/P0 | FAIL: 8; PASS: 6; UNVERIFIED: 1 | QA-004 (не опубликован), QA-094 (не опубликован), QA-095 (не опубликован) |
| [ProgressIndicator](progress-indicator/report.md) | qa_progress_indicator | FAIL; C4/I0/P0 | FAIL: 8; PASS: 6; UNVERIFIED: 1 | QA-004 (не опубликован), QA-094 (не опубликован), QA-096 (не опубликован), QA-097 (не опубликован) |
| [Menu](menu/report.md) | qa_menu | FAIL; C3/I2/P3 | FAIL: 7; UNVERIFIED: 5; PASS: 3 | QA-010 (не опубликован), QA-098 (не опубликован), QA-099 (не опубликован), QA-100 (не опубликован), QA-101 (не опубликован), QA-102 (не опубликован), QA-103 (не опубликован), QA-104 (не опубликован), QA-012 (не опубликован), QA-026 (не опубликован), QA-111 (не опубликован), QA-125 (не опубликован), QA-106 (не опубликован) |
| [MenuItem](menu-item/report.md) | qa_menu_item | FAIL; C1/I1/P0 | PASS: 8; FAIL: 5; UNVERIFIED: 2 | QA-105 (не опубликован), QA-106 (не опубликован) |
| [MenuCheckboxItem](menu-checkbox-item/report.md) | qa_menu_checkbox_item | FAIL; C1/I0/P1 | PASS: 6; UNVERIFIED: 4; FAIL: 5 | QA-105 (не опубликован), QA-107 (не опубликован) |
| [MenuRadioItem](menu-radio-item/report.md) | qa_menu_radio_item | FAIL; C2/I0/P1 | PASS: 4; FAIL: 8; UNVERIFIED: 3 | QA-012 (не опубликован), QA-105 (не опубликован), QA-108 (не опубликован) |
| [MenuRadioGroup](menu-radio-group/report.md) | qa_menu_radio_group | FAIL; C1/I1/P0 | FAIL: 9; UNVERIFIED: 2; PASS: 4 | QA-004 (не опубликован), QA-109 (не опубликован), QA-108 (не опубликован) |
| [MenuGroup](menu-group/report.md) | qa_menu_group | FAIL; C2/I0/P0 | FAIL: 10; PASS: 4; UNVERIFIED: 1 | QA-004 (не опубликован), QA-110 (не опубликован) |
| [MenuDivider](menu-divider/report.md) | qa_menu_divider | UNVERIFIED; C0/I0/P0 | PASS: 11; UNVERIFIED: 4 | Нет actionable-находок |
| [MenuSubmenu](menu-submenu/report.md) | qa_menu_submenu | FAIL; C3/I0/P1 | FAIL: 8; PASS: 7 | QA-010 (не опубликован), QA-111 (не опубликован), QA-112 (не опубликован), QA-113 (не опубликован), QA-026 (не опубликован) |
| [Tabs](tabs/report.md) | qa_tabs | FAIL; C2/I0/P1 | PASS: 4; FAIL: 9; UNVERIFIED: 2 | QA-088 (не опубликован), QA-114 (не опубликован), QA-115 (не опубликован), QA-117 (не опубликован) |
| [TabList](tab-list/report.md) | qa_tab_list | FAIL; C1/I0/P0 | FAIL: 10; UNVERIFIED: 2; PASS: 3 | QA-004 (не опубликован), QA-088 (не опубликован), QA-114 (не опубликован), QA-117 (не опубликован) |
| [Tab](tab/report.md) | qa_tab | FAIL; C2/I0/P0 | FAIL: 9; UNVERIFIED: 3; PASS: 3 | QA-004 (не опубликован), QA-116 (не опубликован), QA-117 (не опубликован) |
| [TabPanel](tab-panel/report.md) | qa_tab_panel | FAIL; C1/I0/P0 | FAIL: 4; PASS: 10; UNVERIFIED: 1 | QA-117 (не опубликован) |
| [NavigationBar](navigation-bar/report.md) | qa_navigation_bar | FAIL; C1/I0/P0 | FAIL: 11; UNVERIFIED: 2; PASS: 2 | QA-118 (не опубликован) |
| [NavigationRail](navigation-rail/report.md) | qa_navigation_rail | FAIL; C1/I0/P1 | FAIL: 6; PASS: 5; UNVERIFIED: 4 | QA-008 (не опубликован), QA-119 (не опубликован) |
| [NavigationDrawer](navigation-drawer/report.md) | qa_navigation_drawer | FAIL; C2/I1/P0 | FAIL: 7; PASS: 6; UNVERIFIED: 2 | QA-010 (не опубликован), QA-026 (не опубликован), QA-120 (не опубликован) |
| [NavigationItem](navigation-item/report.md) | qa_navigation_item | FAIL; C2/I0/P0 | FAIL: 10; PASS: 3; UNVERIFIED: 2 | QA-001 (не опубликован), QA-119 (не опубликован) |
| [Chip](chip/report.md) | qa_chip | FAIL; C2/I0/P1 | FAIL: 9; UNVERIFIED: 2; PASS: 4 | QA-004 (не опубликован), QA-121 (не опубликован), QA-122 (не опубликован) |
| [ChipSet](chip-set/report.md) | qa_chip_set | UNVERIFIED; C2/I0/P0 | FAIL: 8; UNVERIFIED: 2; PASS: 5 | QA-004 (не опубликован), QA-088 (не опубликован) |
| [Toolbar](toolbar/report.md) | qa_toolbar | FAIL; C2/I0/P0 | FAIL: 11; PASS: 3; UNVERIFIED: 1 | QA-123 (не опубликован), QA-124 (не опубликован), QA-002 (не опубликован) |
| [ToolbarOverflow](toolbar-overflow/report.md) | qa_toolbar_overflow | FAIL; C2/I0/P0 | FAIL: 8; UNVERIFIED: 3; PASS: 4 | QA-004 (не опубликован), QA-125 (не опубликован), QA-026 (не опубликован) |
| [DateField](date-field/report.md) | qa_date_field | FAIL; C1/I0/P1 | FAIL: 11; UNVERIFIED: 1; PASS: 3 | QA-126 (не опубликован), QA-127 (не опубликован), QA-004 (не опубликован), QA-041 (не опубликован), QA-047 (не опубликован) |
| [DateRangeField](date-range-field/report.md) | qa_date_range_field | FAIL; C2/I1/P1 | FAIL: 6; UNVERIFIED: 4; PASS: 5 | QA-047 (не опубликован), QA-126 (не опубликован), QA-127 (не опубликован), QA-128 (не опубликован) |
| [DatePicker](date-picker/report.md) | qa_date_picker | FAIL; C3/I0/P0 | FAIL: 10; UNVERIFIED: 2; PASS: 3 | QA-010 (не опубликован), QA-126 (не опубликован), QA-129 (не опубликован) |
| [DateRangePicker](date-range-picker/report.md) | qa_date_range_picker | FAIL; C3/I0/P1 | FAIL: 9; UNVERIFIED: 5; PASS: 1 | QA-010 (не опубликован), QA-126 (не опубликован), QA-127 (не опубликован), QA-129 (не опубликован), QA-026 (не опубликован) |

## Категории и severity

| Категория | Первичные находки | После консолидации |
| --- | ---: | ---: |
| bug | 82 | 25 |
| visual defect | 28 | 20 |
| specification deviation | 18 | 13 |
| accessibility | 24 | 16 |
| API inconsistency | 19 | 9 |
| performance | 0 | 0 |
| improvement | 26 | 21 |
| missing feature | 11 | 9 |
| nice-to-have | 3 | 3 |
| investigation | 17 | 13 |

| Severity | Первичные находки | После консолидации |
| --- | ---: | ---: |
| critical | 0 | 0 |
| high | 13 | 9 |
| medium | 135 | 57 |
| low | 80 | 63 |

| Доказательность | Первичные находки | После консолидации |
| --- | ---: | ---: |
| confirmed | 172 | 83 |
| investigation | 17 | 13 |
| proposal | 39 | 33 |

Первичные оценки сохраняются в отчётах; severity объединённой проблемы следует доказанному совокупному воздействию, с обоснованием в [реестре консолидации](catalog/consolidated-findings.json). Предложения и investigations не представлены как установленные дефекты. [Диспозиции всех первичных находок](catalog/finding-dispositions.json) позволяют проверить устранение дублей.

## Черновики backlog; Issues ещё не созданы

GitHub Issues пока не создавались. Ниже перечислены локальные черновики backlog; окончательная дедупликация, публикация доказательств и создание Issues выполняются после завершения всего каталога. Заголовки и тела подготовлены на английском по созданному шаблону; будущим Issues предназначены существующие labels и milestone 1.

| Issue | Заголовок | Категория и confidence | Severity/Priority | Metadata и изображения |
| --- | --- | --- | --- | --- |
| QA-001 (не опубликован) | [Button, NavigationItem] Preserve button semantics for custom non-native components | accessibility; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-002 (не опубликован) | [Buttons] Keep constrained action labels readable in compact layouts and enlarged text | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-003 (не опубликован) | [Button] Reconcile documentation that denies implemented loading and link APIs | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-004 (не опубликован) | [Styling] Preserve ordinary native hidden semantics in styled DOM elements | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-005 (не опубликован) | [Fab] Text icons are clipped when the root text size is enlarged | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-006 (не опубликован) | [Fab, ExtendedFab] Restore resting elevation during a held pointer press | specification deviation; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-007 (не опубликован) | Fab disabled by a native fieldset still paints expanding press ripple | bug; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-008 (не опубликован) | [Motion] Provide intrinsic-size transition fallbacks for unsupported paths | improvement; proposal | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-009 (не опубликован) | [FabMenu] Keep the FAB menu popup attached to its trailing edge during width reveal | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-010 (не опубликован) | [Portals] Resolve late container callbacks when overlays open | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-011 (не опубликован) | FabMenuItem clips long enlarged labels at rounded pill corners | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-012 (не опубликован) | [Menu] Keep keyboard focus distinguishable after pointer use in Firefox | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-013 (не опубликован) | Final month or year selection drops keyboard focus out of Calendar | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-014 (не опубликован) | [Calendar] Define safe rendering or length guidance for custom weekday captions | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-015 (не опубликован) | Clarify Calendar header height and navigation target dimensions | nice-to-have; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-016 (не опубликован) | [Calendar, RangeCalendar] Discard completed reduced-motion transition state | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-017 (не опубликован) | [Calendars] Preserve 48 px effective date targets when displaying week numbers | specification deviation; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-018 (не опубликован) | [Calendars] Keep date text legible while selected fills change | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-019 (не опубликован) | CalendarDay accepts native submit/reset types but silently renders every type as button | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-020 (не опубликован) | Document non-color state feedback for standard IconButton toggles | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-021 (не опубликован) | Document Tooltip composition for web IconButton actions | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-022 (не опубликован) | Enlarged wrapped titles move compact AppBar controls outside the scroll panel | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-023 (не опубликован) | Investigate quick-return settling at the AppBar painted top edge | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-024 (не опубликован) | Keep focus inside a controlled Dialog when backdrop dismissal is vetoed | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-025 (не опубликован) | [Overlays] Keep enlarged titles and footer actions reachable | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-026 (не опубликован) | [Accessibility] Investigate unnamed WebKit focus guards in overlays | investigation; investigation | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-027 (не опубликован) | Make Dialog maxWidth documentation consistent with the supported public API | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-028 (не опубликован) | Default overflowing DialogContent cannot be scrolled with the keyboard | accessibility; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-029 (не опубликован) | Mouse-first selection leaves a stale List tab stop and prevents immediate Tab exit | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-030 (не опубликован) | [Selection controls] Apply the documented reduced-motion policy to radio-dot pseudos | specification deviation; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-031 (не опубликован) | [ListItem, List] Supplementary text inputs become unreachable from the keyboard | accessibility; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-032 (не опубликован) | [Forms] Make interaction honor native disabled fieldsets | bug; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-033 (не опубликован) | Checkbox error states bypass the forced-colors system palette | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-034 (не опубликован) | [Forms] Restore native reset defaults in uncontrolled selection controls | bug; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-035 (не опубликован) | A drag canceled by blur still toggles Switch on mouse release | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-036 (не опубликован) | [Forms] Add native reset support for uncontrolled Switch and Slider | missing feature; proposal | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-037 (не опубликован) | Keep the built-in Slider caption readable near minimum-value indicators | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-038 (не опубликован) | [Slider] Avoid duplicate onChange work for the same emulated touch value | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-039 (не опубликован) | [RadioGroup] Restore checked-option entry after focusing an unselected read-only radio | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-040 (не опубликован) | Avatar initials wrap out of view inside ListItem when the root font is enlarged | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-041 (не опубликован) | TextField labels overlap text start adornments wider than the fixed icon offset | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-042 (не опубликован) | [TextField] Add optional character-count supporting text for length-limited fields | missing feature; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-043 (не опубликован) | Provide a documented select-field composition or TextField select mode | missing feature; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-044 (не опубликован) | [TextField] Consider bounded textarea autosizing with minRows and maxRows | nice-to-have; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-045 (не опубликован) | Reconcile documented TextField icon spacing with official MD3 measurements | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-046 (не опубликован) | Dynamic TextField error helper lacks alert or live-region semantics | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-047 (не опубликован) | [Text fields] Preserve error colors while invalid fields are focused | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-048 (не опубликован) | Autocomplete documentation promises skipped disabled options but arrows highlight them | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-049 (не опубликован) | [Autocomplete] Consider phasing option text fade to reduce overlap during early popup unfolding | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-050 (не опубликован) | Investigate a WebKit ResizeObserver loop during ordinary Popover content growth | investigation; investigation | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-051 (не опубликован) | Investigate Firefox native-frame paint bands during Popover entry | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-052 (не опубликован) | PopoverClose ignores its documented onClick.preventDefault cancellation | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-053 (не опубликован) | [Surface] Define rounded-corner hit testing for clip=true in WebKit | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-054 (не опубликован) | Document that Surface native tag selection retains block layout | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-055 (не опубликован) | Expose every supported Surface color in Storybook controls | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-056 (не опубликован) | Card keeps hover elevation while its primary action is pressed | visual defect; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-057 (не опубликован) | Document explicit hiding for decorative SVG children of a named Shape | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-058 (не опубликован) | WebKit loses typing and Enter while the Search query is still visibly closing | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-059 (не опубликован) | Investigate the early width jump in WebKit Search expansion | investigation; investigation | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-060 (не опубликован) | [Search] Investigate transient background focus under an uninterrupted rapid Tab burst | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-061 (не опубликован) | Define the docked Search height policy for short windows | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-062 (не опубликован) | Consider optional divided Search presentation for baseline Material compatibility | missing feature; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-063 (не опубликован) | Search query resets even when a trusted reset-button event is cancelled | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-064 (не опубликован) | Skeleton paints plain-text children and fails to reserve their intrinsic height | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-065 (не опубликован) | Vertical Divider exceeds a definite-height icon row when inherited text size is larger | bug; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-066 (не опубликован) | Vertical inset and middle Dividers overflow a definite-height non-flex container | bug; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-067 (не опубликован) | Rich Tooltip collapses its body and lets overflowing actions intercept the trigger in short viewports | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-068 (не опубликован) | Consider removing dangling aria-describedby references while plain Tooltip is unmounted | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-069 (не опубликован) | Investigate WebKit ResizeObserver loop errors when rich Tooltip content expands | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-070 (не опубликован) | Non-native Collapsible triggers lose button semantics and keyboard activation | accessibility; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-071 (не опубликован) | A consumer trigger ID breaks the default Collapsible panel accessible name | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-072 (не опубликован) | [ButtonGroup] Pressing a middle standard button resizes a nonadjacent button | visual defect; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-073 (не опубликован) | [ButtonGroup] Resolve standard spacing and connected inner corners from size | specification deviation; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-074 (не опубликован) | Action-only ButtonGroup contradicts the documented roving keyboard model | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-075 (не опубликован) | [ButtonGroup] Connected selection corners jump because the spring animates to9999px | visual defect; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-076 (не опубликован) | Connected ButtonGroup ignores the accepted square outer shape | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-077 (не опубликован) | Connected ButtonGroup suppresses the prescribed pressed corner shape | specification deviation; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-078 (не опубликован) | Named ButtonGroupButton submitters discard the supplied value | API inconsistency; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-079 (не опубликован) | [SegmentedButton, ButtonSegment] Investigate WebKit pointer-origin reverse Tab exit with native radio and checkbox roles | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-080 (не опубликован) | [SegmentedButton] Provide a readable overflow strategy for enlarged labels in constrained segmented groups | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-081 (не опубликован) | Cap the default wide BottomSheet at the MD3 maximum width | specification deviation; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-082 (не опубликован) | [Sheets] Prevent initial focus from scrolling the positioning viewport | bug; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-083 (не опубликован) | [Sheets] Preserve screen-edge coverage during expressive motion | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-084 (не опубликован) | Use the specified 28px top corners for standard BottomSheet | specification deviation; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-085 (не опубликован) | Preserve the BottomSheet drag-handle affordance in forced colors | visual defect; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-086 (не опубликован) | [BottomSheet] Support sheet snap heights with an accessible non-dragging handle action | missing feature; proposal | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-087 (не опубликован) | Offer an opt-in swipe-to-open region for BottomSheet | missing feature; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-088 (не опубликован) | [Direction] Refresh inherited interaction direction after HTML dir changes | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-089 (не опубликован) | Long snackbar actions collapse the message and push dismissal outside the viewport | bug; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-090 (не опубликован) | Snackbar supporting text inherits browser heading size, weight, and margins | specification deviation; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-091 (не опубликован) | [Snackbar] Changing autoHideDuration discards active hover and focus pauses | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-092 (не опубликован) | Short viewports clip enlarged Snackbar text above the screen without a recovery path | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-093 (не опубликован) | Document the keyboard shortcut for reaching Snackbar actions | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-094 (не опубликован) | [Indicators] Keep percentage circular sizes square in rectangular parents | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-095 (не опубликован) | LoadingIndicator color variables are ignored by secondary and tertiary variants | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-096 (не опубликован) | [ProgressIndicator] Low nonzero linear progress collapses below the MD3 startup dot | specification deviation; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-097 (не опубликован) | [ProgressIndicator] Wavy linear indicators paint solid rectangles in WebKit | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-098 (не опубликован) | Returning false to veto outside dismissal loses menu focus and repeats close callbacks | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-099 (не опубликован) | [Menu] Tab dismissal reports focusOut instead of the public tabKeyDown close reason | API inconsistency; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-100 (не опубликован) | [Menu] Investigate Firefox native-video frames with missing popup surface bands during unfolding | investigation; investigation | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-101 (не опубликован) | Consider a context-menu trigger API for pointer and keyboard contextual actions | missing feature; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-102 (не опубликован) | Consider a horizontal command-menu layout with an explicit web interaction contract | missing feature; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-103 (не опубликован) | Consider an explicit Material 3 baseline menu appearance for incremental migrations | missing feature; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-104 (не опубликован) | Clarify pointer-open initial focus against Material Menu accessibility guidance | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-105 (не опубликован) | [Menu items] Preserve readable labels when shortcuts and text grow | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-106 (не опубликован) | [MenuItem] Investigate visible-text and accessible-name mismatches for supporting and trailing slots | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-107 (не опубликован) | [MenuCheckboxItem] Preserve label contrast during vibrant checkbox selection color changes | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-108 (не опубликован) | [MenuRadioItem, MenuRadioGroup] Clarify value-change veto versus default menu radio dismissal | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-109 (не опубликован) | [MenuRadioGroup] Investigate stretched menu group captions in WebKit native motion recordings | investigation; investigation | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-110 (не опубликован) | [MenuGroup] Long localized group captions introduce two-dimensional scrolling in compact menus | visual defect; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-111 (не опубликован) | Shift+Tab exits only the active submenu and leaves the menu tree open | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-112 (не опубликован) | A repeated hover request bypasses MenuSubmenu preventDefault cancellation | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-113 (не опубликован) | [MenuSubmenu] Clarify controlled submenu coordination when its parent menu closes | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-114 (не опубликован) | [Tabs, TabList] Secondary tab indicator paints outside its owning row during expressive selection | visual defect; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-115 (не опубликован) | [Tabs] Consider opt-in touch swipe navigation between fixed tab panels | nice-to-have; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-116 (не опубликован) | Fieldset-disabled Tabs retain enabled colors and hover/press feedback | visual defect; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-117 (не опубликован) | Custom TabPanel IDs break tab-to-panel ARIA links | accessibility; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-118 (не опубликован) | [NavigationBar] Inline navigation can hide its leading destination outside the scrollable range | bug; confirmed | high/P1 | НЕ ПРОВЕРЕНЫ |
| QA-119 (не опубликован) | [NavigationRail] Restore full-row hit targets for expanded content indicators | specification deviation; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-120 (не опубликован) | [NavigationDrawer] Baseline drawer labels wrap instead of following the MD3 single-line label guidance | specification deviation; confirmed | low/P2 | НЕ ПРОВЕРЕНЫ |
| QA-121 (не опубликован) | Default compact Chip actions do not meet the official independent 48 by 48 target guidance | specification deviation; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-122 (не опубликован) | [Chip] Clarify and validate the full delete-slot interaction responsibility | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-123 (не опубликован) | [Toolbar] Expressive FAB collapse expands the reserved flow frame and shifts following content | visual defect; confirmed | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-124 (не опубликован) | Constrained vertical floating Toolbar clips focused actions instead of creating a local scrollport | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-125 (не опубликован) | Menu and ToolbarOverflow invoke ancestor click handlers twice for one menu-item click | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-126 (не опубликован) | [Date inputs] Honor cancellation of native form resets | bug; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |
| QA-127 (не опубликован) | [Date inputs] Offer optional unmasked and delimiter-tolerant entry | improvement; proposal | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-128 (не опубликован) | [TextField, DateRangeField] Investigate label and entry-hint overlap during focus motion | investigation; investigation | low/P3 | НЕ ПРОВЕРЕНЫ |
| QA-129 (не опубликован) | [Date pickers] Preserve full-size calendar targets in compact presentations | specification deviation; confirmed | medium/P2 | НЕ ПРОВЕРЕНЫ |

## Недостатки QA-методологии и инфраструктуры

- **QA-M01: Public requirement registry remains a small seed rather than a catalog inventory.** Existing colocated tests are separate from registry coverage; do not call registry ratio total test coverage. Следующий шаг: Reconcile every public component with stable requirement IDs and attach discovered regressions in owner tests.

- **QA-M02: Endpoint and paused-animation tests miss native intermediate paint and lifecycle.** The workflow already requires native motion QA; this is execution/regression coverage, not an absent workflow instruction. Aggregate intermediate-pose counts can hide instant entry followed by a smooth collapse or endpoint overshoot. NavigationRail strict per-direction interior-width and same-bound native controls separated the WebKit-only opening limitation from healthy Chromium/Firefox entry. Следующий шаг: Retain default-clock coupled geometry/paint and motion-policy-change controls alongside deterministic endpoint checks. Segment entry, exit and retargeting before counting meaningful interior poses; preserve legitimate endpoint overshoot instead of treating every non-endpoint sample as proof of the full trajectory.

- **QA-M03: Fixture freshness and effective CSS viewport need mechanically verified preconditions.** Vite ignores test-results watcher; mobile without viewport meta can use980px. Invalid attempts were retained and rerun before confirmation. A transient Vite error overlay intercepted a separate optional Panel control while a parallel diagnostic module had a JSX error; exact cross-client causality remains unverified. Built static Storybook supplied clean controls. Artifact-directory isolation alone is not a ready/overlay check. Следующий шаг: Provide reusable versioned fixture loader, runtime DOM/version/prop proof, viewport meta and measured viewport assertions. Gate diagnostic readiness/overlay absence before real input and native recording; preserve errors rather than disabling overlays globally.

- **QA-M04: Screenshot/video interference and recorder capacity can invalidate otherwise passing motion evidence.** Not a license to weaken cadence. Native screenshot-free controls, explicit page/video mapping and actual viewed frames distinguish failures. Component sampling contracts differ: TabList predeclared the documented100ms default. Parent mistakenly imposed50ms from other owners, then verified original inventory/workflow and withdrew that post-observation instruction. No original criteria or raw gaps were rewritten; stricter50ms contracts elsewhere remain unchanged. Supplementary unchanged Linux ND-001/ND-002 failed cadence253/251ms>100 with zero sampled spatial violations. Both gaps precede the first mounted offscreen pose; screenshot APIs are not their common cause. Installed Playwright setFixedTime installs a realtime-synchronized clock controller, so canonical timing must not be described as literal native callback identity. Cold mount, trace/load, clock or genuine runtime cost remain competing explanations; no rerun or relaxed threshold replaces the failure. Следующий шаг: Make capture adequacy/capacity and video-to-page/scenario provenance a reusable first-class diagnostic. For the retained canonical mount gap, a same-environment real-clock observation/profile is the discriminating causal follow-up; unchanged source/test/threshold evidence remains required.

- **QA-M05: DOM attributes, axe and outer rectangles alone do not prove native semantics, focus visibility or effective painted reachability.** Native/AT browser policies and legitimate transparent hit regions need controls and declared exceptions; no universal clipping or overshoot ban. ButtonGroup also corrected a rectangle-only CSS-clipping claim after viewing matched selected controls, and distinguished many computed9999px corner values from only two effective painted poses. Chromium forced-color Highlight/HighlightText failures reproduce in equivalent bare controls, so generic media/CSS.supports checks are insufficient for semantic-palette attribution. Locator auto-scroll can programmatically move overflow:hidden surfaces and mask content unreachable by ordinary wheel/touch; focus can also scroll a transformed positioning ancestor and cancel apparent CSS entry. Container typography may differ from actual UA heading typography. Toolbar later discriminated a different Chromium forced-color text-backplate case: Highlight was dark/translucent and HighlightText white, yet an equivalent bare native aria-pressed button/inner span with auto adjustment reproduced the white plate; none adjustment and SVG controls were readable. Equal system colors must not be assumed for every superficially similar plate. Следующий шаг: Use equivalent bare HTML, real pointer/keyboard callbacks, actual slot hit tests, composite-paint and named/manual semantics controls. Record actual ancestor scroll, real wheel/touch reachability and used typography of message/title nodes; do not let locator auto-scroll substitute for user recovery.

- **QA-M06: AT compatibility branches need real assistive-technology evidence.** The unnamed WebKit guards are an intentional upstream compatibility branch; DOM/axe findings do not establish actual VoiceOver harm. Следующий шаг: Keep one shared investigation and run actual Safari/VoiceOver navigation before a semantic workaround.

- **QA-M07: A JavaScript shell or web cache miss does not establish that an official source is inaccessible.** Actual Chromium rendered the official Material articles after the web text tool exposed only a JavaScript shell; direct HTTPS retrieved documented pinned sources. All17 earlier independent owners individually reconciled exact relevant sources, preserving initial records and running only newly affected bounded controls. Genuine per-page/media/source-revision gaps remain separately scoped. Следующий шаг: Use real-browser official-page access and direct pinned-source HTTPS controls before marking source unavailable; preserve discovery chronology and append any new source-supported criteria before affected reruns.

- **QA-M08: Map specification measurements to equivalent anatomy before declaring a visual deviation.** An18px checkbox icon token denotes the canvas/control rather than necessarily its inner SVG viewport; the candidate was withdrawn after normalized path/stroke review. Likewise a calendar header dimension is not automatically its button size, and target size requires actual hit-region evidence rather than visual BCR alone. Preserve original failed oracle and source-backed correction. Current expanded-rail tests intentionally assert content-only targets matching a documented local adaptation; green assertions therefore do not establish the separate official full-row-target conformance claim. Keep target versus visual-indicator anatomy and adaptation rationale explicit. Следующий шаг: Record border/content/paint/hit anatomy, viewBox/path/stroke transforms and target platform adaptations before numeric assertions. Retain real boundary-input controls and treat unsupported parity questions as limits, not manufactured defects.

- **QA-M09: Native input, visible model and successful form data must be asserted separately after reset.** Radio independently observed a native uncontrolled reset restoring submitted input values while the visible selected model stayed stale. An app reset/remount or a controlled-state assumption is not equivalent. Earlier owners with ambiguous coverage receive bounded original-owner controls; positive outcomes remain scope counterexamples. Checkbox original raw immediate reset already showed aria/native disagreement but the initial report did not investigate it. Bounded settled/default/FormData controls later confirmed the defect; the owner explicitly corrected affected claims and recorded the missed anomaly. This is an actual audit-execution weakness, not only a missing test. Следующий шаг: Add actual native reset-button/form.reset consumers with uncontrolled defaults, native-equivalent controls, visible/ARIA state, successful FormData and callback assertions. Preserve controlled state ownership and avoid applying reset requirements to unrelated non-form widgets.

- **QA-M10: Mechanical chronology and immutable filenames must cover inventories and diagnostic captures.** Tooltip preserved its original header and corrected discoverySavedAt from the pre-write clock label to actual filesystem birth/mtime, still before first component UI. The parent first-observation hash detects later inventory mutation but alone cannot prove pre-observation timing. This is an evidence-execution gap under an already explicit workflow requirement. DatePicker disclosed that a corrected early-host control reused an image filename, so its initial invalid-control screenshot was overwritten. Initial raw attempt/fixture records remain, and only the corrected valid image is used as evidence; the lost original image is not claimed preserved. Следующий шаг: Record mechanical write completion, immutable inventory hash and first-library-UI timestamp in the harness handoff, preserving approximate labels and any corrections rather than retroactively rewriting initial content. Use immutable per-attempt image/video filenames and an explicit scenario/version mapping; disclose overwritten or missing captures instead of implying a complete original-image archive.

- **QA-M11: SSR output and bare Node react-server linking are not interchangeable with real RSC execution.** Native Node does not transform client directives into references; eager mixed root/family imports can fail under the React server condition without proving a framework RSC defect. Pure server-only subpaths differ. Conversely client components also render SSR HTML, so HTML existence does not prove server-component purity. CardContent actual Next text/x-component expansion provides the relevant scoped control. Следующий шаг: Use real server-authored built-package imports and framework RSC/streaming evidence plus emitted module/directive/CSS boundaries, keeping native Node CSS-free and SSR tests separately scoped.

- **QA-M12: Programmatic form reset cannot substitute for trusted reset-button cancellation.** SearchBar reset cancellation passes when invoked by form.reset() or early capture but fails after an actual reset-button click with React/later native cancellation. Source/log controls infer a microtask checkpoint before later trusted-event listeners; bare and direct Base UI inputs pass. The shared Search hook is corroborated by one Chromium integration, not assumed across untested consumers. Следующий шаг: Cover actual trusted reset-button, programmatic, React/native and capture/bubble cancellation separately; record isTrusted, event order/defaultPrevented, visible/native/FormData values and callbacks. Preserve controlled ownership and do not assume queueMicrotask means end-of-dispatch.

Эти наблюдения различают недостающее регрессионное покрытие, уже предусмотренные workflow требования, ограничения инструментов и исправленные временные диагностические ошибки. Они не являются автоматическим списком дефектов библиотеки.

## Среда и общие проверки

Основные независимые прогоны: macOS27.2.1 arm64, Node26.13.1, Playwright1.64.1, Chromium156.0.8078.4, Firefox157.0 и WebKit27.2. Использованы собранный публичный пакет, отдельные диагностические consumers, built Storybook и production Next fixture. Firefox использовал задокументированный изолированный CFFIXED_USER_HOME; реальный пользовательский профиль не менялся. Эмуляция touch, forced colors и viewport обозначена как эмуляция.

Общие выполненные проверки: сборки пакета/Storybook/production Next; проверка1715 файлов упакованного пакета и границ модулей;14 HTTP/RSC tests;8 QA-contract tests. Дополнительно после возобновления выполнен существующий Node unit suite: 49/49 PASS, без skipped/cancelled; это не заменяет UI-проверки. Сохранены исходный отказ npm cache и успешный безопасный повтор с отдельным cache. Каноническое сравнение неизменённых Linux baselines: **30/32 tests PASS; 2 NavigationDrawer cadence assertions FAIL (253ms/251ms > unchanged100ms); affected Linux motion UNVERIFIED, cause unresolved. No sampled spatial violations; no new geometry defect established.**; [метаданные](catalog/canonical-checkout.json). Baselines не обновлялись и не одобрялись. Полный npm run check не заявлен как выполненный; отсутствие изменения реализации не заменяет фактического исполнения отдельной проверки.

## Непроверенные сценарии и ограничения

Реальные screen readers, физические touch/pen/клавиатуры, actual Safari/iOS/Android, другие версии ОС/браузеров, полный Cartesian product всех prop/theme/input/state вариантов и формальные performance/bundle budgets не объявлялись пройденными. Первоначальные JS-shell/cache-miss ограничения источников перепроверены реальным браузером и HTTPS: все17 ранних владельцев завершили сверку. Неразрешённые конкретные revision/media/платформенные пробелы и отсутствие Figma сравнения отмечены по месту. Доказательства движения с пропусками, усечением или нерешёнными paint-артефактами остаются UNVERIFIED для затронутой области. Индивидуальные ограничения:

- **[Button](button/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Fab](fab/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ExtendedFab](extended-fab/report.md)**: 8 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[FabMenu](fab-menu/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[FabMenuItem](fab-menu-item/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[SplitButton](split-button/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Calendar](calendar/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[CalendarDay](calendar-day/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[RangeCalendar](range-calendar/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ThemeProvider](theme-provider/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[IconButton](icon-button/report.md)**: 9 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[AppBar](app-bar/report.md)**: 10 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Dialog](dialog/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DialogTitle](dialog-title/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DialogContent](dialog-content/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DialogContentText](dialog-content-text/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DialogActions](dialog-actions/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[List](list/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ListItem](list-item/report.md)**: 8 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Checkbox](checkbox/report.md)**: 8 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Switch](switch/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Slider](slider/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Radio](radio/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[RadioGroup](radio-group/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Avatar](avatar/report.md)**: 10 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Badge](badge/report.md)**: 3 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[TextField](text-field/report.md)**: 8 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Autocomplete](autocomplete/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Popover](popover/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[PopoverClose](popover-close/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Surface](surface/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Card](card/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[CardContent](card-content/report.md)**: 4 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[CardActions](card-actions/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[CardMedia](card-media/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[CardActionArea](card-action-area/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Shape](shape/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Search](search/report.md)**: 11 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[SearchBar](search-bar/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Typography](typography/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Skeleton](skeleton/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Divider](divider/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Tooltip](tooltip/report.md)**: 8 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Collapsible](collapsible/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ButtonGroup](button-group/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ButtonGroupButton](button-group-button/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[SegmentedButton](segmented-button/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ButtonSegment](button-segment/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[BottomSheet](bottom-sheet/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[SideSheet](side-sheet/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Snackbar](snackbar/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[LoadingIndicator](loading-indicator/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ProgressIndicator](progress-indicator/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Menu](menu/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[MenuItem](menu-item/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[MenuCheckboxItem](menu-checkbox-item/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[MenuRadioItem](menu-radio-item/report.md)**: 9 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[MenuRadioGroup](menu-radio-group/report.md)**: 4 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[MenuGroup](menu-group/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[MenuDivider](menu-divider/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[MenuSubmenu](menu-submenu/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Tabs](tabs/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[TabList](tab-list/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Tab](tab/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[TabPanel](tab-panel/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[NavigationBar](navigation-bar/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[NavigationRail](navigation-rail/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[NavigationDrawer](navigation-drawer/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[NavigationItem](navigation-item/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Chip](chip/report.md)**: 5 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ChipSet](chip-set/report.md)**: 4 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[Toolbar](toolbar/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[ToolbarOverflow](toolbar-overflow/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DateField](date-field/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DateRangeField](date-range-field/report.md)**: 6 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DatePicker](date-picker/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.
- **[DateRangePicker](date-range-picker/report.md)**: 7 явно записанных ограничений; подробные сценарии и доказательства приведены в индивидуальном отчёте.

Дефекты не исправлялись; независимая повторная проверка будущих исправлений и human baseline signoff остаются последующей работой. Доказательства сохранены локально; сведения о публикации и GitHub Issues приведены выше. Текущая фаза: finalizing; незавершённых компонентов: 0. Сохранён отдельный исторический checkpoint первых 40 отчётов. Новые файлы рабочего дерева — Issue Template и документация точки продолжения.
