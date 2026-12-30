import type { MouseEvent } from 'react';
import type { Menu as BaseMenu } from '@base-ui/react/menu';
import type { MenuCloseReason, MenuItemBaseProps, MenuProps } from './menu.types';

function closeReason(reason: string, event: Event): MenuCloseReason {
  if ('key' in event && event.key === 'Tab') {
    return 'tabKeyDown';
  }

  switch (reason) {
    case 'escape-key':
      return 'escapeKeyDown';
    case 'outside-press':
      return 'clickAway';
    case 'trigger-press':
      return 'triggerClick';
    case 'focus-out':
      return 'focusOut';
    case 'item-press':
      return 'itemClick';
    default:
      return 'programmatic';
  }
}

export interface MenuOpenHandlers {
  readonly disabled: boolean;
  readonly onClose: MenuProps['onClose'];
  readonly onOpenChange: MenuProps['onOpenChange'];
}

export function allowMenuChange(
  next: boolean,
  event: Event,
  reason: string,
  { disabled, onClose, onOpenChange }: MenuOpenHandlers,
) {
  const prevented = event.defaultPrevented;

  if (
    (next && disabled) ||
    (!next && onClose?.(event, closeReason(reason, event)) === false) ||
    (!prevented && event.defaultPrevented)
  ) {
    return false;
  }

  return onOpenChange?.(next, event) !== false && (prevented || !event.defaultPrevented);
}

export function requestMenuOpenChange(
  next: boolean,
  details: BaseMenu.Root.ChangeEventDetails,
  handlers: MenuOpenHandlers,
  exitEvent: KeyboardEvent | FocusEvent | null,
) {
  const event = exitEvent ?? details.event;
  const reason = exitEvent?.type === 'focusout' ? 'focus-out' : details.reason;

  if (!allowMenuChange(next, event, reason, handlers)) {
    details.cancel();
  }

  if (
    details.isCanceled &&
    details.reason === 'outside-press' &&
    (details.event.type === 'pointerdown' || details.event.type === 'mousedown')
  ) {
    details.event.preventDefault();
  }
}

/** Keep Base UI event helpers private while accepting ordinary React click callbacks. */
export function clickMenuItem(
  event: MouseEvent<HTMLElement> & { preventBaseUIHandler?: () => void },
  onClick: MenuItemBaseProps['onClick'],
) {
  if (onClick?.(event) === false) {
    event.preventDefault();
  }

  if (event.defaultPrevented) {
    event.preventBaseUIHandler?.();
  }
}

export function menuTextValue(children: unknown, textValue?: string) {
  return textValue ?? (typeof children === 'string' || typeof children === 'number' ? String(children) : undefined);
}
