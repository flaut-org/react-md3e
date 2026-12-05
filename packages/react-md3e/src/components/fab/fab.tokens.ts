/** Readonly design controls. Defaults are consumed in CSS, never declared on descendants. */
export const fabTokens = {
  containerSize: '--md-comp-fab-container-size',
  containerShape: '--md-comp-fab-container-shape',
  iconSize: '--md-comp-fab-icon-size',
  containerColor: '--md-comp-fab-container-color',
  color: '--md-comp-fab-color',
  elevation: '--md-comp-fab-elevation',
  hoverElevation: '--md-comp-fab-hover-elevation',
  loweredElevation: '--md-comp-fab-lowered-elevation',
  loweredHoverElevation: '--md-comp-fab-lowered-hover-elevation',
  disabledContainerColor: '--md-comp-fab-disabled-container-color',
  disabledColor: '--md-comp-fab-disabled-color',
  disabledElevation: '--md-comp-fab-disabled-elevation',
} as const;

export type FabTokenKey = keyof typeof fabTokens;
