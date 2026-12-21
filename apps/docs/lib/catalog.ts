export interface ComponentInfo {
  slug: string;
  name: string;
  category: string;
  description: string;
}

export const components: readonly ComponentInfo[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Actions',
    description: 'Buttons help people take action, such as sending an email, sharing a document, or saving changes.',
  },
  {
    slug: 'icon-button',
    name: 'IconButton',
    category: 'Actions',
    description: 'Compact actions represented by a single icon.',
  },
  {
    slug: 'button-group',
    name: 'ButtonGroup',
    category: 'Actions',
    description: 'Arrange related actions together or connect them into a single control.',
  },
  {
    slug: 'split-button',
    name: 'SplitButton',
    category: 'Actions',
    description: 'Pair a primary action with a menu of alternatives.',
  },
  {
    slug: 'segmented-button',
    name: 'SegmentedButton',
    category: 'Actions',
    description: 'Choose one or more options from a row of related buttons.',
  },
  {
    slug: 'fab',
    name: 'Fab',
    category: 'Actions',
    description: 'Highlight the primary action on a screen, with an optional label or menu.',
  },
  {
    slug: 'text-field',
    name: 'TextField',
    category: 'Inputs',
    description: 'Collect text with labels, helper text, and validation feedback.',
  },
  {
    slug: 'autocomplete',
    name: 'Autocomplete',
    category: 'Inputs',
    description: 'Filter and select suggested values as you type.',
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Inputs',
    description: 'Select independent options or indicate a mixed selection.',
  },
  {
    slug: 'radio',
    name: 'Radio',
    category: 'Inputs',
    description: 'Pick one option from a radio group.',
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Inputs',
    description: 'Turn a setting on or off immediately.',
  },
  {
    slug: 'slider',
    name: 'Slider',
    category: 'Inputs',
    description: 'Adjust a value or range along a track.',
  },
  {
    slug: 'date-pickers',
    name: 'DatePicker',
    category: 'Inputs',
    description: 'Enter a date or range with a field and a calendar popup.',
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    category: 'Inputs',
    description: 'Choose a date or range in an inline calendar.',
  },
  {
    slug: 'search',
    name: 'Search',
    category: 'Inputs',
    description: 'Expand a search bar into a view for suggestions and results.',
  },
  {
    slug: 'chip',
    name: 'Chip',
    category: 'Inputs',
    description: 'Represent filters, actions, suggestions, or selected values.',
  },
  {
    slug: 'app-bar',
    name: 'AppBar',
    category: 'Navigation',
    description: 'Keep screen titles, navigation, and actions together.',
  },
  {
    slug: 'navigation',
    name: 'NavigationBar',
    category: 'Navigation',
    description: 'Move between destinations with a navigation bar, rail, or drawer.',
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    description: 'Switch between related panels without leaving the page.',
  },
  {
    slug: 'breadcrumbs',
    name: 'Breadcrumbs',
    category: 'Navigation',
    description: 'Show the current location in a hierarchy.',
  },
  {
    slug: 'link',
    name: 'Link',
    category: 'Navigation',
    description: 'Navigate to a page or section with a styled anchor.',
  },
  {
    slug: 'menu',
    name: 'Menu',
    category: 'Navigation',
    description: 'Choose commands, settings, and nested options.',
  },
  {
    slug: 'toolbar',
    name: 'Toolbar',
    category: 'Navigation',
    description: 'Group commands in a docked or floating toolbar.',
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Containment',
    description: 'Group related content and actions in one surface.',
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'Containment',
    description: 'Focus attention on a decision or a short task.',
  },
  {
    slug: 'bottom-sheet',
    name: 'BottomSheet',
    category: 'Containment',
    description: 'Open an anchored panel from the bottom edge.',
  },
  {
    slug: 'side-sheet',
    name: 'SideSheet',
    category: 'Containment',
    description: 'Show supplementary content beside the main view.',
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Containment',
    description: 'Expand individual sections to reveal their details.',
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    category: 'Containment',
    description: 'Show or hide content with a disclosure control.',
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Containment',
    description: 'Anchor interactive content to a trigger.',
  },
  {
    slug: 'surface',
    name: 'Surface',
    category: 'Containment',
    description: 'Apply theme colors, corners, and elevation to a container.',
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Communication',
    description: 'Attach a count or status to another element.',
  },
  {
    slug: 'snackbar',
    name: 'Snackbar',
    category: 'Communication',
    description: 'Announce a temporary message with an optional action.',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Communication',
    description: 'Describe a control or provide contextual help.',
  },
  {
    slug: 'progress-indicator',
    name: 'ProgressIndicator',
    category: 'Communication',
    description: 'Show known or indeterminate progress along a line or circle.',
  },
  {
    slug: 'loading-indicator',
    name: 'LoadingIndicator',
    category: 'Communication',
    description: 'Indicate a short wait with expressive shapes.',
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Communication',
    description: 'Reserve layout space while content loads.',
  },
  {
    slug: 'typography',
    name: 'Typography',
    category: 'Display',
    description: 'Apply a Material type role independently of HTML semantics.',
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Display',
    description: 'Identify a person or entity with a photo or initials.',
  },
  {
    slug: 'divider',
    name: 'Divider',
    category: 'Display',
    description: 'Separate adjacent content with a horizontal or vertical line.',
  },
  {
    slug: 'list',
    name: 'List',
    category: 'Display',
    description: 'Present items, actions, and selectable rows.',
  },
  {
    slug: 'shape',
    name: 'Shape',
    category: 'Display',
    description: 'Clip artwork to expressive silhouettes and transition between them.',
  },
  {
    slug: 'timeline',
    name: 'Timeline',
    category: 'Display',
    description: 'Display events in chronological order.',
  },
];

export const categories = [...new Set(components.map(({ category }) => category))];

export const guides = [
  {
    slug: 'theming',
    name: 'Creating a theme',
    icon: 'palette',
    description: 'Generate color roles, typography, and motion. Restore the saved color scheme before paint.',
  },
  {
    slug: 'customization',
    name: 'CSS customization',
    icon: 'tune',
    description: 'Override a design token, target a state, or style a single slot.',
  },
  {
    slug: 'slots',
    name: 'Component slots',
    icon: 'dashboard_customize',
    description: 'Replace an element or pass native attributes to the right part.',
  },
  {
    slug: 'fonts',
    name: 'Fonts',
    icon: 'text_fields',
    description: 'Load local fonts and set up brand and plain type families.',
  },
  {
    slug: 'breakpoints',
    name: 'Breakpoints',
    icon: 'devices',
    description: 'Use shared widths for layouts and build-time media queries.',
  },
  {
    slug: 'motion',
    name: 'Motion',
    icon: 'motion_mode',
    description: 'Choose standard or expressive motion and customize transition timing.',
  },
  {
    slug: 'css-loading',
    name: 'CSS loading',
    icon: 'css',
    description: 'Configure CSS imports for Next.js, Vite, and server rendering.',
  },
  {
    slug: 'component-api',
    name: 'API conventions',
    icon: 'code',
    description: 'Understand Material 3 variants, native props, and controlled state.',
  },
  {
    slug: 'architecture',
    name: 'Architecture',
    icon: 'account_tree',
    description: 'Explore server and client boundaries and the package build.',
  },
];

export const repo = 'https://github.com/flaut-org/react-md3e';
export const npmPackage = 'https://www.npmjs.com/package/@flaut-travel/react-md3e';
