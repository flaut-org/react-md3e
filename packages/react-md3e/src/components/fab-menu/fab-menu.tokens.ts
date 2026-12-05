/** Readonly design controls; CSS consumes defaults without shadowing ancestor overrides. */
export const fabMenuTokens = {
  reservedSize: '--md-comp-fab-menu-reserved-size',
  openContainerSize: '--md-comp-fab-menu-open-container-size',
  openContainerShape: '--md-comp-fab-menu-open-container-shape',
  openIconSize: '--md-comp-fab-menu-open-icon-size',
  openContainerColor: '--md-comp-fab-menu-open-container-color',
  openColor: '--md-comp-fab-menu-open-color',
  openElevation: '--md-comp-fab-menu-open-elevation',
  openHoverElevation: '--md-comp-fab-menu-open-hover-elevation',
  openZIndex: '--md-comp-fab-menu-open-z-index',
  actionsGap: '--md-comp-fab-menu-actions-gap',
  actionsFilter: '--md-comp-fab-menu-actions-filter',
} as const;

export type FabMenuTokenKey = keyof typeof fabMenuTokens;
