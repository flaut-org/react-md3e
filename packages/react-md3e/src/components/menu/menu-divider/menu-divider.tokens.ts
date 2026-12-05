/** Public separator design controls. Defaults are CSS fallbacks, not override declarations. */
export const menuDividerTokens = {
  color: '--md-comp-menu-divider-color',
  thickness: '--md-comp-menu-divider-thickness',
  marginBlock: '--md-comp-menu-divider-margin-block',
  marginInline: '--md-comp-menu-divider-margin-inline',
} as const;

export type MenuDividerTokenKey = keyof typeof menuDividerTokens;
