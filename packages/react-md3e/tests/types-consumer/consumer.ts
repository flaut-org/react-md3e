import { DateField } from '@flaut-travel/react-md3e/date-field';
import { InitColorSchemeScript } from '@flaut-travel/react-md3e/init-color-scheme-script';
import type { InitColorSchemeScriptProps } from '@flaut-travel/react-md3e/init-color-scheme-script';
import type { ColorSchemePreference, ColorSchemeScope } from '@flaut-travel/react-md3e/theme-provider';
import { Link } from '@flaut-travel/react-md3e/link';
import { Breadcrumbs, breadcrumbsClasses, breadcrumbsTokens } from '@flaut-travel/react-md3e/breadcrumbs';
import type {
  BreadcrumbsProps,
  BreadcrumbsItemOwnerState,
  BreadcrumbsClassKey,
  BreadcrumbsTokenKey,
  LinkProps,
  LinkOwnerState,
  LinkSlotProps,
  LinkSlots,
  LinkUnderline,
  DatePickerProps,
  DateRangePickerProps,
  DateFieldProps,
  DateRangeFieldProps,
  SwitchProps,
  ChipProps,
  ChipSetProps,
  SliderProps,
  SliderRange,
  BadgeProps,
  CalendarProps,
  RangeCalendarProps,
  SkeletonProps,
  DividerProps,
  TooltipProps,
  CollapsibleProps,
  ButtonGroupProps,
  SplitButtonProps,
  SegmentedButtonProps,
  ButtonSegmentProps,
  BottomSheetProps,
  SideSheetProps,
  SnackbarProps,
  ButtonLinkProps,
  TypographyProps,
  TypographyTokenRole,
  SearchProps,
  SearchBarProps,
  SearchCloseReason,
  SurfaceProps,
  ShapeProps,
  CardProps,
  PopoverPlacement,
  PopoverProps,
  PopoverCloseReason,
  TextFieldProps,
  AutocompleteProps,
  CheckboxProps,
  RadioProps,
  RadioGroupProps,
  AvatarProps,
  AppBarProps,
  ButtonProps,
  IconButtonProps,
  Theme,
  ThemeProviderProps,
  MotionScheme,
  MotionSpring,
  MotionTokens,
  TabsProps,
  TabValue,
  NavigationBarProps,
  NavigationRailProps,
  NavigationDrawerProps,
  NavigationItemProps,
  NavigationItemLinkProps,
  NavigationValue,
} from '@flaut-travel/react-md3e';
import { DateRangeField } from '@flaut-travel/react-md3e/date-range-field';
import { DatePicker } from '@flaut-travel/react-md3e/date-picker';
import { DateRangePicker } from '@flaut-travel/react-md3e/date-range-picker';
import { Calendar, CalendarDay } from '@flaut-travel/react-md3e/calendar';
import { RangeCalendar } from '@flaut-travel/react-md3e/range-calendar';
import { Skeleton } from '@flaut-travel/react-md3e/skeleton';
import { Divider } from '@flaut-travel/react-md3e/divider';
import { Tooltip } from '@flaut-travel/react-md3e/tooltip';
import { Collapsible } from '@flaut-travel/react-md3e/collapsible';
import { ButtonGroup, ButtonGroupButton } from '@flaut-travel/react-md3e/button-group';
import { SplitButton } from '@flaut-travel/react-md3e/split-button';
import { SegmentedButton, ButtonSegment } from '@flaut-travel/react-md3e/segmented-button';
import { BottomSheet } from '@flaut-travel/react-md3e/bottom-sheet';
import { SideSheet } from '@flaut-travel/react-md3e/side-sheet';
import { Snackbar } from '@flaut-travel/react-md3e/snackbar';
import { Typography } from '@flaut-travel/react-md3e/typography';
import { Search, SearchBar } from '@flaut-travel/react-md3e/search';
import { Surface } from '@flaut-travel/react-md3e/surface';
import { Shape, shapeVariants } from '@flaut-travel/react-md3e/shape';
import { Card, CardActionArea, CardContent, CardActions, CardMedia } from '@flaut-travel/react-md3e/card';
import { Popover, PopoverClose } from '@flaut-travel/react-md3e/popover';
import { TextField } from '@flaut-travel/react-md3e/text-field';
import { Autocomplete } from '@flaut-travel/react-md3e/autocomplete';
import { Checkbox } from '@flaut-travel/react-md3e/checkbox';
import { Switch } from '@flaut-travel/react-md3e/switch';
import { Chip, ChipSet } from '@flaut-travel/react-md3e/chip';
import { Slider } from '@flaut-travel/react-md3e/slider';
import { Radio } from '@flaut-travel/react-md3e/radio';
import { RadioGroup } from '@flaut-travel/react-md3e/radio-group';
import { Avatar } from '@flaut-travel/react-md3e/avatar';
import { Badge } from '@flaut-travel/react-md3e/badge';
import { List, ListItem } from '@flaut-travel/react-md3e/list';
import type {
  ListProps,
  ListItemProps,
  ListItemActionProps,
  ListItemExpansionProps,
  ActionListItemProps,
  ExpandableListItemProps,
} from '@flaut-travel/react-md3e/list';
import { Dialog, DialogContent, DialogActions } from '@flaut-travel/react-md3e/dialog';
import type { DialogProps } from '@flaut-travel/react-md3e/dialog';
import { AppBar, Button, IconButton } from '@flaut-travel/react-md3e';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { Button as StandaloneButton } from '@flaut-travel/react-md3e/button';
import { AppBar as StandaloneAppBar } from '@flaut-travel/react-md3e/app-bar';
import { IconButton as StandaloneIconButton } from '@flaut-travel/react-md3e/icon-button';
import { createTheme, themeToCss } from '@flaut-travel/react-md3e/theme';
import { Tabs, TabList, Tab, TabPanel } from '@flaut-travel/react-md3e/tabs';
import { NavigationBar, NavigationItem } from '@flaut-travel/react-md3e/navigation-bar';
import { NavigationRail } from '@flaut-travel/react-md3e/navigation-rail';
import { NavigationDrawer } from '@flaut-travel/react-md3e/navigation-drawer';
import { Toolbar, ToolbarOverflow } from '@flaut-travel/react-md3e/toolbar';
import type { ToolbarProps, ToolbarOverflowAction } from '@flaut-travel/react-md3e/toolbar';

const theme: Theme = createTheme({ sourceColor: '#386a20' });
const buttonProps: ButtonProps = { variant: 'tonal', endIcon: '→', selected: true };
const providerProps: ThemeProviderProps = {
  theme,
  colorScheme: 'dark',
  slots: { root: 'section' },
  slotProps: { root: { 'id': 'consumer-theme', 'className': 'consumer', 'data-testid': 'theme' } },
};

export const consumer = {
  Chip,
  ChipSet,
  chipProps: { kind: 'filter', label: 'Nonstop', shape: 'expressive', defaultSelected: true } satisfies ChipProps,
  chipSetProps: {
    orientation: 'horizontal',
    slotProps: {
      root: {
        'aria-label': 'Fare filters',
      },
    },
  } satisfies ChipSetProps,
  Switch,
  Slider,
  sliderProps: { label: 'Volume', value: 40, size: 'small', marks: true } satisfies SliderProps,
  sliderRange: [20, 80] satisfies SliderRange,
  switchProps: { checked: true, onChange: (_event, checked) => checked, name: 'notifications' } satisfies SwitchProps,
  Badge,
  badgeProps: { badgeContent: 12, variant: 'large', max: 99 } satisfies BadgeProps,
  Calendar,
  CalendarDay,
  RangeCalendar,
  calendarProps: { defaultValue: '2024-02-29', onChange: (day) => day.day } satisfies CalendarProps,
  rangeCalendarProps: { defaultValue: ['2024-02-29', null], calendars: 2 } satisfies RangeCalendarProps,
  Skeleton,
  Divider,
  Tooltip,
  Collapsible,
  ButtonGroup,
  ButtonGroupButton,
  SplitButton,
  splitButtonProps: {
    children: 'Save',
    menu: null,
    menuButtonLabel: 'More save options',
    variant: 'filled',
    size: 'small',
    buttonProps: { type: 'submit', name: 'intent', value: 'save' },
    menuProps: { placement: 'bottom-end', layout: 'grouped' },
  } satisfies SplitButtonProps,
  SegmentedButton,
  ButtonSegment,
  segmentedProps: {
    defaultValue: 'week',
    name: 'view',
    slotProps: {
      root: {
        'aria-label': 'View',
      },
    },
  } satisfies SegmentedButtonProps,
  segmentProps: { value: 'week', icon: '▦' } satisfies ButtonSegmentProps,
  BottomSheet,
  SideSheet,
  Snackbar,
  skeletonProps: { variant: 'rounded', animation: 'wave', height: 120 } satisfies SkeletonProps,
  dividerProps: { orientation: 'vertical', flexItem: true } satisfies DividerProps,
  tooltipProps: {
    title: 'Help',
    children: null as unknown as TooltipProps['children'],
    placement: 'bottom-start',
  } satisfies TooltipProps,
  collapsibleProps: { defaultOpen: true, keepMounted: true } satisfies CollapsibleProps,
  groupProps: {
    selectionMode: 'multiple',
    value: ['one'],
    slotProps: {
      root: {
        'aria-label': 'Options',
      },
    },
  } satisfies ButtonGroupProps,
  bottomProps: {
    showDragHandle: true,
    variant: 'modal',
    slotProps: {
      paper: {
        'aria-label': 'Options',
      },
    },
  } satisfies BottomSheetProps,
  sideProps: {
    anchor: 'start',
    variant: 'standard',
    slotProps: {
      paper: {
        'aria-label': 'Options',
      },
    },
  } satisfies SideSheetProps,
  snackbarProps: { message: 'Saved', autoHideDuration: 6000 } satisfies SnackbarProps,
  linkProps: { href: '/articles', loading: true } satisfies ButtonLinkProps,
  Typography,
  typographyProps: {
    variant: 'bodyLarge',
    emphasized: true,
    component: 'a',
    slotProps: {
      root: {
        href: '/',
      },
    },
  } satisfies TypographyProps<'a'>,
  typographyTokenRole: 'bodyLargeEmphasized' satisfies TypographyTokenRole,
  Search,
  SearchBar,
  searchProps: { label: 'Search', layout: 'auto', defaultValue: 'Paris' } satisfies SearchProps,
  searchBarProps: { label: 'Search', name: 'q' } satisfies SearchBarProps,
  searchCloseReason: 'backButtonClick' satisfies SearchCloseReason,
  Surface,
  Shape,
  shapeVariants,
  Card,
  CardActionArea,
  CardContent,
  CardActions,
  CardMedia,
  surfaceProps: { shape: 'largeIncreased', elevation: 2, color: 'primaryContainer' } satisfies SurfaceProps,
  shapeProps: { variant: 'flower', color: 'tertiaryContainer' } satisfies ShapeProps,
  cardProps: { variant: 'elevated' } satisfies CardProps,
  Popover,
  PopoverClose,
  popoverPlacement: 'bottom-start' satisfies PopoverPlacement,
  popoverCollisionStrategy: 'shift' satisfies NonNullable<PopoverProps['collisionStrategy']>,
  popoverCloseReason: 'clickAway' satisfies PopoverCloseReason,
  TextField,
  Autocomplete,
  textFieldProps: { label: 'Name', variant: 'filled', inputProps: { maxLength: 30 } } satisfies TextFieldProps,
  autocompleteProps: {
    label: 'City',
    options: ['Paris', 'Rome'],
    defaultValue: 'Paris',
    clearOnEscape: true,
    selectOnFocus: true,
  } satisfies AutocompleteProps<string>,
  Checkbox,
  Radio,
  RadioGroup,
  Avatar,
  checkboxProps: {
    name: 'updates',
    indeterminate: true,
    onChange: (_event, checked) => checked,
  } satisfies CheckboxProps,
  radioProps: { value: 'economy' } satisfies RadioProps,
  radioGroupProps: { defaultValue: 'economy', name: 'cabin' } satisfies RadioGroupProps,
  avatarProps: { src: '/avatar.svg', alt: 'Alex', size: 'medium', variant: 'circular' } satisfies AvatarProps,
  List,
  ListItem,
  listProps: {
    selectionMode: 'single',
    defaultValue: 'en',
    slotProps: {
      root: {
        'aria-label': 'Language',
      },
    },
  } satisfies ListProps,
  listItemProps: { value: 'en', primary: 'English', leadingKind: 'icon' } satisfies ListItemProps,
  listAction: { href: '/journey', target: '_blank' } satisfies ListItemActionProps,
  listExpansion: { content: 'Nested content', defaultOpen: true } satisfies ListItemExpansionProps,
  actionListItem: { primary: 'Open', action: {} } satisfies ActionListItemProps,
  expandableListItem: { primary: 'Folder', expansion: { content: 'Details' } } satisfies ExpandableListItemProps,
  Dialog,
  DialogContent,
  DialogActions,
  dialogProps: { open: false, scroll: 'paper', role: 'alertdialog' } satisfies DialogProps,
  AppBar,
  IconButton,
  StandaloneAppBar,
  StandaloneIconButton,
  appBarProps: { variant: 'largeFlexible', position: 'sticky' } satisfies AppBarProps,
  iconButtonProps: {
    children: '★',
    width: 'wide',
    slotProps: {
      root: {
        'aria-label': 'Save',
      },
    },
  } satisfies IconButtonProps,
  Button,
  StandaloneButton,
  ThemeProvider,
  buttonProps,
  providerProps,
  css: themeToCss(theme, { selector: '.brand' }),
};
// @ts-expect-error Public types must remain precise through package declarations.
export const invalidVariant: ButtonProps = { variant: 'contained' };
export const motionScheme: MotionScheme = 'standard';
export const motionTheme = createTheme({ motionScheme });
export const spring: MotionSpring = motionTheme.motion.fast.spatial;
export const motionTokens: MotionTokens = motionTheme.motion;
export const motionProvider: ThemeProviderProps = { theme: motionTheme };
// @ts-expect-error Motion and color schemes have distinct names.
export const invalidMotionScheme: MotionScheme = 'tonalSpot';
// @ts-expect-error Motion schemes accept the two MD3 presets.
export const invalidMotionTheme = createTheme({ motionScheme: 'legacy' });
export const loadingModule = import('@flaut-travel/react-md3e/loading-indicator');
export const progressModule = import('@flaut-travel/react-md3e/progress-indicator');
export const menuModule = import('@flaut-travel/react-md3e/menu');
export type {
  MenuProps,
  MenuItemProps,
  MenuCheckboxItemProps,
  MenuRadioGroupProps,
  MenuSubmenuProps,
} from '@flaut-travel/react-md3e';
export type { MenuLayout } from '@flaut-travel/react-md3e/menu';
export const fabModule = import('@flaut-travel/react-md3e/fab');
export const extendedFabModule = import('@flaut-travel/react-md3e/extended-fab');
export const fabMenuModule = import('@flaut-travel/react-md3e/fab-menu');
export type {
  FabProps,
  FabLinkProps,
  FabSize,
  FabColor,
  ExtendedFabProps,
  ExtendedFabLinkProps,
  ExtendedFabSize,
  FabMenuProps,
  FabMenuItemProps,
  FabMenuColor,
  FabMenuButtonProps,
  FabMenuPopupProps,
} from '@flaut-travel/react-md3e';
export type { FabProps as StandaloneFabProps } from '@flaut-travel/react-md3e/fab';
export type { ExtendedFabProps as StandaloneExtendedFabProps } from '@flaut-travel/react-md3e/extended-fab';
export type { FabMenuProps as StandaloneFabMenuProps } from '@flaut-travel/react-md3e/fab-menu';
export const tabsProps: TabsProps = { variant: 'primary', defaultValue: 'one' };
export const tabValue: TabValue = 1;
export const tabsParts = [Tabs, TabList, Tab, TabPanel];
export const navigationBarProps: NavigationBarProps = {
  iconPosition: 'auto',
  defaultValue: 'home',
  slotProps: {
    root: {
      'aria-label': 'Primary',
    },
  },
};
export const navigationRailProps: NavigationRailProps = {
  expanded: true,
  indicator: 'fullWidth',
  slotProps: {
    root: {
      'aria-label': 'Primary',
    },
  },
};
export const navigationDrawerProps: NavigationDrawerProps = {
  variant: 'modal',
  defaultOpen: true,
  slotProps: {
    root: {
      'aria-label': 'Primary',
    },
  },
};
export const navigationItemProps: NavigationItemProps = { value: 'home', label: 'Home' };
export const navigationLinkProps: NavigationItemLinkProps = { href: '/', selected: true, label: 'Home' };
export const navigationValue: NavigationValue = 0;
export const navigationParts = [NavigationBar, NavigationRail, NavigationDrawer, NavigationItem];
export const toolbarProps: ToolbarProps = {
  variant: 'floating',
  color: 'vibrant',
  orientation: 'vertical',
  elevation: 0,
  slotProps: {
    root: {
      'aria-label': 'Document commands',
    },
  },
};
export const overflowActions: readonly ToolbarOverflowAction[] = [];
export const toolbarParts = [Toolbar, ToolbarOverflow];
export const dateFieldProps: DateFieldProps<'iso'> = { valueFormat: 'iso', format: 'yyyy-MM-dd' };
export const dateRangeFieldProps: DateRangeFieldProps = { fieldType: 'multi-input' };
export const datePickerProps: DatePickerProps = { variant: 'modal', defaultMode: 'input' };
export const dateRangePickerProps: DateRangePickerProps = { calendars: 3, variant: 'docked' };
export const datePickerParts = [DateField, DateRangeField, DatePicker, DateRangePicker];
export const linkComponent = Link;
export const breadcrumbsComponent = Breadcrumbs;
export const breadcrumbsProps: BreadcrumbsProps = {
  wrap: true,
  separator: '/',
  slotProps: {
    root: { 'aria-label': 'Hierarchy', 'style': { [breadcrumbsTokens.gap]: '12px' } },
    item: (state: BreadcrumbsItemOwnerState) => ({ 'data-index': state.index, 'data-last': state.last }),
  },
};
export const breadcrumbsClassKey: BreadcrumbsClassKey = 'lastItem';
export const breadcrumbsTokenKey: BreadcrumbsTokenKey = 'currentColor';
export const breadcrumbsClass = breadcrumbsClasses[breadcrumbsClassKey];
export const linkUnderline: LinkUnderline = 'hover';
export const linkSlots: LinkSlots = { root: 'a' };
export const linkSlotProps: LinkSlotProps = {
  root: (state) => {
    const owner: LinkOwnerState = state;

    return { href: '/trips', title: owner.underline };
  },
};
export const linkProps: LinkProps = { underline: linkUnderline, slots: linkSlots, slotProps: linkSlotProps };
export const bootstrapComponent = InitColorSchemeScript;
export const bootstrapProps: InitColorSchemeScriptProps = { storageKey: 'md3e-mode', defaultMode: 'system' };
export const savedPreference: ColorSchemePreference = 'light';
export const inheritedScheme: ColorSchemeScope = 'inherit';
