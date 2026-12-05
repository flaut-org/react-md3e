/** Stable semantic classes. See docs/slots/link.md. */
export const linkClasses = {
  root: 'md3e-Link-root',
  underlineAlways: 'md3e-Link-underlineAlways',
  underlineHover: 'md3e-Link-underlineHover',
  underlineNone: 'md3e-Link-underlineNone',
} as const;

export type LinkClassKey = keyof typeof linkClasses;
