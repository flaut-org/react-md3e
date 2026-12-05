/** Stable semantic classes. See docs/slots/toolbar-overflow.md. */
export const toolbarOverflowClasses = {
  root: 'md3e-ToolbarOverflow-root',
  action: 'md3e-ToolbarOverflow-action',
  triggerContainer: 'md3e-ToolbarOverflow-triggerContainer',
  trigger: 'md3e-ToolbarOverflow-trigger',
  icon: 'md3e-ToolbarOverflow-icon',
  menuItemContainer: 'md3e-ToolbarOverflow-menuItemContainer',
  portal: 'md3e-ToolbarOverflow-portal',
  backdrop: 'md3e-ToolbarOverflow-backdrop',
  positioner: 'md3e-ToolbarOverflow-positioner',
  paper: 'md3e-ToolbarOverflow-paper',
  list: 'md3e-ToolbarOverflow-list',
  horizontal: 'md3e-ToolbarOverflow-horizontal',
  vertical: 'md3e-ToolbarOverflow-vertical',
  overflowed: 'md3e-ToolbarOverflow-overflowed',
  empty: 'md3e-ToolbarOverflow-empty',
} as const;

export type ToolbarOverflowClassKey = keyof typeof toolbarOverflowClasses;
