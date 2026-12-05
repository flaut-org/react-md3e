/** Stable semantic classes. See docs/slots/avatar.md. */
export const avatarClasses = {
  root: 'md3e-Avatar-root',
  img: 'md3e-Avatar-img',
  fallback: 'md3e-Avatar-fallback',
  icon: 'md3e-Avatar-icon',
  sizeSmall: 'md3e-Avatar-sizeSmall',
  sizeMedium: 'md3e-Avatar-sizeMedium',
  sizeLarge: 'md3e-Avatar-sizeLarge',
  circular: 'md3e-Avatar-circular',
  rounded: 'md3e-Avatar-rounded',
  square: 'md3e-Avatar-square',
  hasImage: 'md3e-Avatar-hasImage',
} as const;

export type AvatarClassKey = keyof typeof avatarClasses;
