/** Inherited Menu design controls; values are read with fallbacks, never declared as defaults. */
export const menuTokens = {
  zIndex: '--md-comp-menu-z-index',
  minWidth: '--md-comp-menu-min-width',
  maxWidth: '--md-comp-menu-max-width',
  maxHeight: '--md-comp-menu-max-height',
  gap: '--md-comp-menu-gap',
  padding: '--md-comp-menu-padding',
  containerShape: '--md-comp-menu-container-shape',
  inactiveContainerShape: '--md-comp-menu-inactive-container-shape',
  containerColor: '--md-comp-menu-container-color',
  boxShadow: '--md-comp-menu-box-shadow',
  groupedGap: '--md-comp-menu-grouped-gap',
  groupedPadding: '--md-comp-menu-grouped-padding',
  groupedContainerShape: '--md-comp-menu-grouped-container-shape',
  groupedContainerColor: '--md-comp-menu-grouped-container-color',
  groupedBoxShadow: '--md-comp-menu-grouped-box-shadow',
  groupedFilter: '--md-comp-menu-grouped-filter',
  backdropColor: '--md-comp-menu-backdrop-color',
  triggerOpenShape: '--md-comp-menu-trigger-open-shape',
  triggerOpenStateLayer: '--md-comp-menu-trigger-open-state-layer',
} as const;

export type MenuTokenKey = keyof typeof menuTokens;
