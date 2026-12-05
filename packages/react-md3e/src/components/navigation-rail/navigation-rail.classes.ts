/** Stable semantic classes. See docs/slots/navigation-rail.md. */
export const navigationRailClasses = {
  root: 'md3e-NavigationRail-root',
  header: 'md3e-NavigationRail-header',
  items: 'md3e-NavigationRail-items',
  footer: 'md3e-NavigationRail-footer',
  portal: 'md3e-NavigationRail-portal',
  backdrop: 'md3e-NavigationRail-backdrop',
  viewport: 'md3e-NavigationRail-viewport',
  paper: 'md3e-NavigationRail-paper',
  content: 'md3e-NavigationRail-content',
  trigger: 'md3e-NavigationRail-trigger',
  standard: 'md3e-NavigationRail-standard',
  modal: 'md3e-NavigationRail-modal',
  expressive: 'md3e-NavigationRail-expressive',
  baseline: 'md3e-NavigationRail-baseline',
  expanded: 'md3e-NavigationRail-expanded',
  collapsed: 'md3e-NavigationRail-collapsed',
  hideWhenCollapsed: 'md3e-NavigationRail-hideWhenCollapsed',
  alignmentStart: 'md3e-NavigationRail-alignmentStart',
  alignmentCenter: 'md3e-NavigationRail-alignmentCenter',
  alignmentEnd: 'md3e-NavigationRail-alignmentEnd',
  indicatorContent: 'md3e-NavigationRail-indicatorContent',
  indicatorFullWidth: 'md3e-NavigationRail-indicatorFullWidth',
} as const;

export type NavigationRailClassKey = keyof typeof navigationRailClasses;
