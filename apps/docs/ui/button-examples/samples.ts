import type { ButtonSize, ButtonVariant } from '@flaut-travel/react-md3e';

export const variants = [
  ['filled', 'Filled'],
  ['tonal', 'Tonal'],
  ['elevated', 'Elevated'],
  ['outlined', 'Outlined'],
  ['text', 'Text'],
] as const satisfies readonly [ButtonVariant, string][];

export const sizes = [
  ['extraSmall', 'Extra small'],
  ['small', 'Small'],
  ['medium', 'Medium'],
  ['large', 'Large'],
  ['extraLarge', 'Extra large'],
] as const satisfies readonly [ButtonSize, string][];

export const paths = {
  send: 'M3 3.5 22 12 3 20.5V3.5ZM5 6.6V11l9 1-9 1v4.4L17.1 12 5 6.6Z',
  check: 'm9 16.2-4.2-4.1-1.4 1.4L9 19 21 7l-1.4-1.4z',
  add: 'M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z',
  forward: 'm12.8 4 8 8-8 8-1.4-1.4L17 13H3v-2h14l-5.6-5.6z',
  bookmark: 'M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v18l-7-5-7 5Z',
};

export function iconSource(icon: keyof typeof paths) {
  return `<svg viewBox="0 0 24 24"><path d="${paths[icon]}" /></svg>`;
}
