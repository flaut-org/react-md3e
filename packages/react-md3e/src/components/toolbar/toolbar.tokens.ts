/** Public Toolbar design controls; values inherit from the root or a physical ancestor. */
export const toolbarTokens = {
  containerColor: '--md-comp-toolbar-container-color',
  contentColor: '--md-comp-toolbar-content-color',
  selectedContainerColor: '--md-comp-toolbar-selected-container-color',
  selectedContentColor: '--md-comp-toolbar-selected-content-color',
  fabContainerColor: '--md-comp-toolbar-fab-container-color',
  fabContentColor: '--md-comp-toolbar-fab-content-color',
  containerSize: '--md-comp-toolbar-container-size',
  dockedContainerPadding: '--md-comp-toolbar-docked-container-padding',
  floatingContainerPadding: '--md-comp-toolbar-floating-container-padding',
  itemSpacing: '--md-comp-toolbar-item-spacing',
  dockedItemSpacing: '--md-comp-toolbar-docked-item-spacing',
  externalMargin: '--md-comp-toolbar-external-margin',
  verticalExternalMargin: '--md-comp-toolbar-vertical-external-margin',
  floatingFabBetweenSpace: '--md-comp-toolbar-floating-fab-between-space',
  dockedContainerShape: '--md-comp-toolbar-docked-container-shape',
  floatingContainerShape: '--md-comp-toolbar-floating-container-shape',
  containerShadow: '--md-comp-toolbar-container-shadow',
} as const;

export type ToolbarTokenKey = keyof typeof toolbarTokens;
