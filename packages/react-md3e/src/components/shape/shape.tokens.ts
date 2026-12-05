/** Public design controls. Defaults remain inherited var() fallbacks in extracted CSS. */
export const shapeTokens = {
  size: '--md-comp-shape-size',
  containerColor: '--md-comp-shape-container-color',
  color: '--md-comp-shape-color',
  imageObjectFit: '--md-comp-shape-image-object-fit',
  iconSize: '--md-comp-shape-icon-size',
  morphDuration: '--md-comp-shape-morph-duration',
  morphEasing: '--md-comp-shape-morph-easing',
} as const;

export type ShapeTokenKey = keyof typeof shapeTokens;
