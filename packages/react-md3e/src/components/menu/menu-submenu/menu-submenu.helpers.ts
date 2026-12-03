import type { SlotProps } from '../../../internal/slots/slots.types';

/** Keep submenu registration, roving focus and live state owned by the Base UI trigger. */
export function nativeSubmenuTriggerProps(props: SlotProps<'div'> | undefined) {
  const attributes = { ...props };
  const protectedNames = [
    'role',
    'tabIndex',
    'aria-haspopup',
    'aria-controls',
    'aria-expanded',
    'aria-disabled',
    'data-disabled',
    'data-highlighted',
    'data-focus-visible',
    'data-popup-open',
  ] as const;

  for (const name of protectedNames) {
    delete attributes[name];
  }

  return attributes;
}
