/** Transparent close behavior delegates all visual controls to Button and its owning Popover. */
export const popoverCloseTokens = {} as const;

export type PopoverCloseTokenKey = keyof typeof popoverCloseTokens;
