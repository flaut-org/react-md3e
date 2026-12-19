'use client';

import { useContext } from 'react';
import type { ComponentPropsWithRef, ElementType, KeyboardEvent, MouseEvent, ReactElement } from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { useButtonRender } from '../../internal/hooks/use-button-render.hook';
import { useRipple } from '../../internal/hooks/use-ripple.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { NavigationSelectionContext } from '../navigation/contexts/navigation.context';
import { NavigationItemContent } from './navigation-item-content/navigation-item-content.component';
import { moveNavigationFocus, revealBarDestination } from './navigation-item-focus';
import { navigationItemClasses } from './navigation-item.classes';
import { navigationItem } from './navigation-item.styles';
import type { NavigationItemLinkProps, NavigationItemOwnerState, NavigationItemProps } from './navigation-item.types';

export function NavigationItem(props: NavigationItemLinkProps): ReactElement;
export function NavigationItem<C extends ElementType = 'button'>(props: NavigationItemProps<C>): ReactElement;

export function NavigationItem<C extends ElementType = 'button'>({
  component,
  href,
  value,
  selected,
  label,
  icon,
  selectedIcon,
  badge,
  children,
  disabled = false,
  disableRipple = false,
  slots,
  slotProps,
}: NavigationItemProps<C> | NavigationItemLinkProps) {
  const selection = useContext(NavigationSelectionContext);
  const active = Boolean(selected ?? (value !== undefined && selection?.value === value));
  const { ref: rippleRef, handlers: rippleHandlers } = useRipple(disabled || disableRipple);
  const handlers = { ...rippleHandlers, onFocus: revealBarDestination };
  const text = label ?? children;
  const link = typeof href === 'string' || component === 'a';
  const ownerState: NavigationItemOwnerState = {
    value,
    selected: active,
    disabled,
    disableRipple,
    label: text,
    icon,
    selectedIcon,
    badge,
    children,
    component,
    href,
    link,
  };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const Root = slots?.root ?? component;
  const buttonRender = useButtonRender(Root, rootProps?.ref);
  const names: readonly unknown[] = [rootProps?.['aria-label'], rootProps?.['aria-labelledby']];
  const named = names.some((name) => typeof name === 'string' && name.trim());

  if ((text == null || (typeof text === 'string' && !text.trim())) && !named) {
    throw new TypeError(
      'An icon-only NavigationItem requires a non-empty aria-label or aria-labelledby in slotProps.root.',
    );
  }

  const attributes = {
    'className': [
      navigationItem,
      navigationItemClasses.root,
      active && navigationItemClasses.selected,
      disabled && navigationItemClasses.disabled,
      (icon != null || selectedIcon != null) && navigationItemClasses.withIcon,
      text != null && navigationItemClasses.withLabel,
      link && navigationItemClasses.link,
      disableRipple && navigationItemClasses.rippleDisabled,
    ]
      .filter(Boolean)
      .join(' '),
    'data-md3-navigation-item': '',
    'data-selected': active,
    'data-with-icon': icon != null || selectedIcon != null,
    'data-with-label': text != null,
    'data-ripple': disableRipple ? 'disabled' : 'enabled',
    'aria-current': active ? 'page' : undefined,
    'aria-pressed': undefined,
    'aria-disabled': undefined,
  } as const;
  const content = (
    <NavigationItemContent ownerState={ownerState} slots={slots} slotProps={slotProps} rippleRef={rippleRef} />
  );

  function select(event: MouseEvent<HTMLElement>) {
    const modified = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const anchor = event.currentTarget;
    const external =
      link && ((anchor.getAttribute('target') ?? '_self') !== '_self' || anchor.hasAttribute('download'));

    if (
      !event.defaultPrevented &&
      !modified &&
      !external &&
      value !== undefined &&
      selection &&
      !selection.select(event.nativeEvent, value)
    ) {
      event.preventDefault();
    }
  }

  if (link) {
    const nativeProps = mergeSlotProps<'a'>(handlers, rootProps);
    const mergedProps = mergeSlotProps<'a'>(attributes, nativeProps);

    return createSlotElement(
      Root ?? 'a',
      {
        ...mergedProps,
        ...attributes,
        'className': mergedProps.className,
        'href': disabled ? undefined : (href ?? nativeProps.href),
        'type': undefined,
        'role': disabled ? 'link' : undefined,
        'aria-disabled': disabled || undefined,
        'tabIndex': disabled ? -1 : nativeProps.tabIndex,
        'onClick': (event: MouseEvent<HTMLAnchorElement>) => {
          if (disabled) {
            event.preventDefault();
          } else {
            nativeProps.onClick?.(event);
            select(event);
          }
        },
        'onAuxClick': (event: MouseEvent<HTMLAnchorElement>) => {
          if (disabled) {
            event.preventDefault();
          } else {
            nativeProps.onAuxClick?.(event);
          }
        },
        'onKeyDown': (event: KeyboardEvent<HTMLAnchorElement>) => {
          nativeProps.onKeyDown?.(event);

          if (!event.defaultPrevented) {
            moveNavigationFocus(event);
          }
        },
      },
      content,
    );
  }

  const nativeProps = mergeSlotProps<'button'>(handlers, rootProps as ComponentPropsWithRef<'button'>);
  const mergedProps = mergeSlotProps<'button'>(attributes, nativeProps);

  return (
    <BaseButton
      {...mergedProps}
      {...attributes}
      className={mergedProps.className}
      role={buttonRender.nativeButton ? undefined : 'button'}
      aria-disabled={(!buttonRender.nativeButton && disabled) || undefined}
      type="button"
      disabled={disabled}
      {...buttonRender}
      onClick={(event) => {
        nativeProps.onClick?.(event);
        select(event);
      }}
      onKeyDown={(event) => {
        nativeProps.onKeyDown?.(event);

        if (!event.defaultPrevented) {
          moveNavigationFocus(event);
        }
      }}
    >
      {content}
    </BaseButton>
  );
}

registerSlotComponent(NavigationItem);
