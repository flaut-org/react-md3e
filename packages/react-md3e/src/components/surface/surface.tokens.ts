/** Public design-token names. Existing defaults are fallbacks in extracted CSS only. */
export const surfaceTokens = {
  containerColor: '--md-comp-surface-container-color',
  color: '--md-comp-surface-color',
  outlinedContainerColor: '--md-comp-surface-outlined-container-color',
  outlinedColor: '--md-comp-surface-outlined-color',
  outlineColor: '--md-comp-surface-outline-color',
  outlineWidth: '--md-comp-surface-outline-width',
  borderRadius: '--md-comp-surface-border-radius',
  boxShadow: '--md-comp-surface-box-shadow',
  elevation0Shadow: '--md-comp-surface-elevation-0-shadow',
  elevation1Shadow: '--md-comp-surface-elevation-1-shadow',
  elevation2Shadow: '--md-comp-surface-elevation-2-shadow',
  elevation3Shadow: '--md-comp-surface-elevation-3-shadow',
  elevation4Shadow: '--md-comp-surface-elevation-4-shadow',
  elevation5Shadow: '--md-comp-surface-elevation-5-shadow',
} as const;

export type SurfaceTokenKey = keyof typeof surfaceTokens;
