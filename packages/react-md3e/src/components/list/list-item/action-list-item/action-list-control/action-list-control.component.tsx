'use client';

import { createElement } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { Collapsible } from '@base-ui/react/collapsible';
import { useRipple } from '../../../../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../../../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../../../internal/slots/merge-slot-refs';
import { createSlotElement, slotRender } from '../../../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../../../internal/slots/resolve-slot-props';
import { listAction } from '../action-list-item.styles';
import { listItemClasses } from '../../list-item.classes';
import type { ListItemActionProps, ListItemOwnerState, ListItemSlotProps, ListItemSlots } from '../../list-item.types';

export function ActionListControl({
  action = {},
  expanding = false,
  controlsId,
  disabled,
  disableRipple,
  ownerState,
  slots,
  slotProps,
  children,
}: {
  readonly action?: ListItemActionProps | undefined;
  readonly expanding?: boolean;
  readonly controlsId?: string | undefined;
  readonly disabled: boolean;
  readonly disableRipple: boolean;
  readonly ownerState: ListItemOwnerState;
  readonly slots?: ListItemSlots | undefined;
  readonly slotProps?: ListItemSlotProps | undefined;
  readonly children: ReactNode;
}) {
  const { ref: rippleRef, handlers } = useRipple(disabled || disableRipple);
  const actionSlotProps = resolveSlotProps(slotProps?.action, ownerState);
  const rippleProps = resolveSlotProps(slotProps?.ripple, ownerState);
  const content = (
    <>
      {createSlotElement(slots?.ripple ?? 'span', {
        ...mergeSlotProps<'span'>({ className: `${rippleSurface} ${listItemClasses.ripple}` }, rippleProps),
        'ref': mergeSlotRefs(rippleRef, rippleProps?.ref),
        'aria-hidden': true,
      })}
      {children}
    </>
  );
  const attributes = {
    'data-md3-list-action': '',
    'data-ripple': disableRipple ? 'disabled' : 'enabled',
    'aria-pressed': undefined,
    'aria-selected': undefined,
    'aria-checked': undefined,
  } as const;

  if (action.href !== undefined) {
    const legacy = mergeSlotProps<'a'>({ ...handlers, className: `${listAction} ${listItemClasses.action}` }, action);
    const props = mergeSlotProps<'a'>(legacy, actionSlotProps as ComponentPropsWithRef<'a'> | undefined);
    const ref = mergeSlotRefs(action.ref, (actionSlotProps as ComponentPropsWithRef<'a'> | undefined)?.ref);

    return createSlotElement(
      slots?.action ?? 'a',
      {
        ...props,
        ...attributes,
        'ref': ref,
        'href': disabled ? undefined : props.href,
        'role': disabled ? 'link' : undefined,
        'aria-disabled': disabled || undefined,
        'aria-expanded': undefined,
        'aria-controls': undefined,
        'tabIndex': disabled ? -1 : props.tabIndex,
        'onClick': (event) => {
          if (disabled) {
            event.preventDefault();
          } else {
            props.onClick?.(event);
          }
        },
        'onAuxClick': (event) => {
          if (disabled) {
            event.preventDefault();
          } else {
            props.onAuxClick?.(event);
          }
        },
        'onKeyDown': (event) => {
          props.onKeyDown?.(event);

          if (!disabled && !event.defaultPrevented && event.key === ' ') {
            event.preventDefault();
          }
        },
        'onKeyUp': (event) => {
          props.onKeyUp?.(event);

          if (!disabled && !event.defaultPrevented && event.key === ' ') {
            event.preventDefault();
            event.currentTarget.click();
          }
        },
      } satisfies ComponentPropsWithRef<'a'>,
      content,
    );
  }

  const legacy = mergeSlotProps<'button'>(
    { ...handlers, className: `${listAction} ${listItemClasses.action}` },
    action,
  );
  const props = mergeSlotProps<'button'>(legacy, actionSlotProps as ComponentPropsWithRef<'button'> | undefined);
  const ref = mergeSlotRefs(action.ref, (actionSlotProps as ComponentPropsWithRef<'button'> | undefined)?.ref);
  const render = slotRender(slots?.action ? createElement(slots.action) : undefined);

  if (expanding) {
    return (
      <Collapsible.Trigger
        {...props}
        {...attributes}
        ref={ref}
        render={render}
        aria-controls={controlsId}
        type="button"
        disabled={disabled}
      >
        {content}
      </Collapsible.Trigger>
    );
  }

  return (
    <BaseButton
      {...props}
      {...attributes}
      ref={ref}
      render={render}
      aria-controls={undefined}
      aria-expanded={undefined}
      type={props.type ?? 'button'}
      disabled={disabled}
    >
      {content}
    </BaseButton>
  );
}
